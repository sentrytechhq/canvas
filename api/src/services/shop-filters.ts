import { z } from 'zod';
import { uuid, money } from '../core/validation';

const labels = z.string().max(4000).transform((value, ctx) => {
  try { return z.array(z.string().trim().min(1).max(100)).max(40).parse(JSON.parse(value)); }
  catch { ctx.addIssue({code: 'custom', message: 'Use a JSON array of filter values.'}); return z.NEVER; }
});
export const shopFilterFields = {
  categories: labels.optional(), brands: labels.optional(), cities: labels.optional(),
  minPrice: money.optional(), maxPrice: money.optional(),
  shipping: z.enum(['any', 'pickup', 'delivery', 'both']).default('any'),
  addressId: uuid.optional(), coverageOnly: z.enum(['true', 'false']).default('false'),
};
export function validPriceRange(min?: string, max?: string) { return min === undefined || max === undefined || Number(min) <= Number(max); }

/** Uses an explicitly requested, owned address and the same city zones as checkout. */
export const shopJoins = `left join public.delivery_settings d on d.store_id=p.store_id
 left join lateral (select a.city_municipality from public.delivery_address a where a.address_id=$18::uuid and a.buyer_id=$19::uuid and a.archived_at is null) delivery_address on true
 left join lateral (select min(z.delivery_fee) as delivery_fee,count(*)::int as zone_count from public.delivery_zone z where z.settings_id=d.settings_id and z.is_active and delivery_address.city_municipality=any(z.service_areas)) zone on true`;
export const shopColumns = `s.city_municipality,s.province,d.lead_time_days,d.offers_delivery,d.offers_pickup,delivery_address.city_municipality as delivery_city,
 case when d.offers_delivery and p.max_deliverable_qty>0 and zone.zone_count=1 then zone.delivery_fee else null end as delivery_fee,
 case when not coalesce(d.offers_delivery,false) or p.max_deliverable_qty=0 then 'pickup' when delivery_address.city_municipality is null then null when zone.zone_count=1 then 'delivers' else 'out' end as coverage`;
