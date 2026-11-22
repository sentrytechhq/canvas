import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Card, SelectField, TextField } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { authorized, errorMessage } from '@/utils/canvas-api';
import type { Rule } from './product-editor';

/** Live catalog values for the specification cards in SCR-S-06. */
export function LiveSpecification({category, itemType, specKey, rule, value, onChange, disabled, error}: {
  category: string; itemType: string; specKey: string; rule: Rule; value: string;
  onChange: (value: string) => void; disabled: boolean; error?: string;
}) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [failure, setFailure] = useState<string>();
  const [adding, setAdding] = useState(false);
  const [selected, setSelected] = useState(value);
  const [focused, setFocused] = useState(false);
  useEffect(() => {
    if (rule.type !== 'choice') return;
    let active = true;
    const timer = setTimeout(() => {
      const query = new URLSearchParams({category, itemType, key: specKey, q: value.slice(0, 100)});
      void authorized<{items: string[]}>('/supplier/specification-values/suggestions?' + query).then(result => {
        if (active) {setSuggestions(result.items); setFailure(undefined);}
      }).catch(() => {if (active) setFailure('Could not load existing values. Try typing again.');});
    }, 250);
    return () => {active = false; clearTimeout(timer);};
  }, [category, itemType, specKey, rule.type, value]);
  const options = [...new Set([...(rule.values ?? []), ...suggestions])];
  const matches = options.filter(option => option.toLowerCase().startsWith(value.toLowerCase()));
  const isNew = Boolean(value.trim() && !options.includes(value.trim()) && selected !== value);
  async function add() {
    if (adding) return;
    setAdding(true); setFailure(undefined);
    try {
      const result = await authorized<{value: string}>('/supplier/specification-values', 'POST', {category, itemType, key: specKey, value: value.trim()});
      setSelected(result.value); setSuggestions(previous => [...previous, result.value]); onChange(result.value); setFocused(false);
    } catch (reason) {setFailure(errorMessage(reason));}
    finally {setAdding(false);}
  }
  return <Card title={`Specification: ${specKey}`} style={styles.card}>
    <Text style={styles.helper}>{rule.type === 'number' ? 'Enter a number. The unit is fixed.' : 'Type a value. Existing values that match are shown first; pick one if it fits.'}</Text>
    {rule.type === 'enum' ? <SelectField label={specKey} options={rule.values ?? []} value={value || null} disabled={disabled} onChange={onChange} error={error} /> :
      <TextField label={rule.type === 'number' ? `${specKey} (${rule.unit})` : specKey} value={value} disabled={disabled || adding} onChangeText={onChange}
        onFocus={() => setFocused(true)} keyboardType={rule.type === 'number' ? 'decimal-pad' : 'default'}
        error={value.length > 50 ? 'Use 50 characters or fewer.' : error} />}
    {rule.type === 'choice' && focused ? <View style={styles.options}>
      {matches.length ? <Text style={styles.helper}>Existing values that match “{value}”</Text> : null}
      {matches.map(option => <Button key={option} type="secondary" label={option} disabled={disabled || adding} onPress={() => {setSelected(option); onChange(option); setFocused(false);}} />)}
      {isNew && value.trim().length <= 50 ? <>
        <Button type="secondary" label={adding ? 'Adding…' : 'None of these fits, add new value'} disabled={disabled || adding} onPress={() => void add()} />
        <Text style={styles.helper}>A new value is shared with other suppliers and cannot be renamed or deleted later.</Text>
      </> : null}
    </View> : null}
    {failure ? <Text style={styles.error} accessibilityRole="alert">{failure}</Text> : null}
  </Card>;
}

const styles = StyleSheet.create({card: {gap: 16}, options: {gap: 8}, helper: {...CanvasType.helper, color: CanvasColors.textSecondary}, error: {...CanvasType.helper, color: CanvasColors.statusErrorText}});
