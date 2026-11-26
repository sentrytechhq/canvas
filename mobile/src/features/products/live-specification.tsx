import { StyleSheet, Text } from 'react-native';
import { Card, SelectField, TextField } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { ChoiceValueField } from './choice-value-field';
import type { Rule } from './product-editor';

/** Choice fields use suggestions; fixed enums and numeric units keep their validation. */
export function LiveSpecification({category, itemType, specKey, rule, value, onChange, onConfirm, confirmed, disabled, error}: {
  category: string; itemType: string; specKey: string; rule: Rule; value: string;
  onChange: (value: string) => void; onConfirm: (value: string) => void; confirmed: boolean; disabled: boolean; error?: string;
}) {
  const endpoint = '/supplier/specification-values/suggestions?' + new URLSearchParams({category, itemType, key: specKey});
  return <Card title={'Specification: ' + specKey} style={styles.card}>
    {rule.type === 'choice' ? <ChoiceValueField label={specKey} value={value} onChange={onChange} onConfirm={onConfirm}
      confirmed={confirmed} disabled={disabled} error={error} options={rule.values ?? []} endpoint={endpoint} /> :
      rule.type === 'enum' ? <SelectField label={specKey} options={rule.values ?? []} value={value || null} disabled={disabled} onChange={onChange} error={error} /> : <>
        <Text style={styles.helper}>Enter a number. The unit is fixed.</Text>
        <TextField label={specKey + (rule.unit ? ' (' + rule.unit + ')' : '')} value={value} disabled={disabled} onChangeText={onChange} keyboardType="decimal-pad" error={error} />
      </>}
  </Card>;
}
const styles = StyleSheet.create({card: {gap: 16}, helper: {...CanvasType.helper, color: CanvasColors.textSecondary}});
