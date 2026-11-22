import type { LegalDocument } from './legal-text';
export const SUPPLIER_AGREEMENT_VERSION = 'sup-dev-20261118';
export const SUPPLIER_AGREEMENT: LegalDocument = {
  heading: 'Supplier agreement', subtitle: 'CANVAS controlled development draft', version: SUPPLIER_AGREEMENT_VERSION,
  meta: [{label: 'Status', value: 'Development draft. Public-use and adviser review pending.'}],
  revisionNote: 'Derived from BR-003. General Terms and Privacy acceptance are recorded separately.',
  blocks: ["Canvas does not verify certifications or clearances. Uploaded permits are stored as unverified in Release 1.","The Supplier is responsible for the accuracy of its listings, the quality and conformity of its products, and its permits and clearances, to the extent attributable to the Supplier and subject to applicable law. This agreement does not remove Canvas's own legal duties.","The Supplier confirms that it owns, or has permission to use, all listing text and images. Images must accurately represent the listed product. A manufacturer image is allowed when authorized and accurate. Misleading images are prohibited.","Acceptance of this development agreement is recorded with its version and time. General Terms and Privacy Notice acceptance are recorded separately."].map(text => ({type: 'paragraph' as const, text})),
};
