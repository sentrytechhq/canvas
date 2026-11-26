import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, TextField } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { authorized } from '@/utils/canvas-api';

export function normalizeChoiceText(value: string) { return value.normalize('NFKC').trim().replace(/\s+/gu, ' '); }
export function choiceTextKey(value: string) { return normalizeChoiceText(value).toLowerCase(); }

/** Both existing suggestions and new values require the seller's explicit selection. */
export function ChoiceValueField({label, value, onChange, onConfirm, confirmed, endpoint, options = [], disabled, error}: {
  label: string; value: string; onChange: (value: string) => void; onConfirm: (value: string) => void;
  confirmed: boolean; endpoint: string; options?: string[]; disabled: boolean; error?: string;
}) {
  const [focused, setFocused] = useState(false);
  const [retry, setRetry] = useState(0);
  const query = endpoint + (endpoint.includes('?') ? '&' : '?') + new URLSearchParams({q: value});
  const [response, setResponse] = useState<{query: string; items: string[]; failed?: boolean}>();
  useEffect(() => {
    if (disabled) return;
    let active = true;
    const timer = setTimeout(() => {
      void authorized<{items: string[]}>(query).then(result => {
        if (active) setResponse({query, items: result.items});
      }).catch(() => {if (active) setResponse({query, items: [], failed: true});});
    }, 250);
    return () => {active = false; clearTimeout(timer);};
  }, [query, disabled, retry]);
  const current = response?.query === query ? response : undefined;
  const unique = new Map<string, string>();
  for (const option of [...options.filter(option => choiceTextKey(option).startsWith(choiceTextKey(value))), ...(current?.items ?? [])]) {
    if (!unique.has(choiceTextKey(option))) unique.set(choiceTextKey(option), option);
  }
  const matches = [...unique.values()].slice(0, 10);
  const normalized = normalizeChoiceText(value);
  const exact = [...options, ...matches].find(option => choiceTextKey(option) === choiceTextKey(value));
  function choose(next: string) { onChange(next); onConfirm(next); setFocused(false); }
  return <View style={styles.field}>
    <TextField label={label} value={value} maxLength={50} disabled={disabled} error={error}
      autoCorrect={false} onFocus={() => setFocused(true)} onChangeText={next => {onChange(next); setFocused(true);}} />
    {focused && !disabled ? <View style={styles.field}>
      {matches.length ? <Text style={styles.helper}>Choose an existing value. Close spellings are included.</Text> : null}
      {matches.map(option => <Button key={choiceTextKey(option)} compact type="secondary" label={option} onPress={() => choose(option)} />)}
      {!current ? <Text style={styles.helper}>Checking existing values…</Text> : null}
      {current?.failed ? <><Text style={styles.helper}>Suggestions unavailable. Your entry is kept. Retry before confirming a new value.</Text><Button compact type="secondary" label="Retry suggestions" onPress={() => {setResponse(undefined); setRetry(previous => previous + 1);}} /></> : null}
      {normalized && !exact && current && !current.failed ? <Button compact type="secondary" label={`Use “${normalized}” as a new value`} onPress={() => choose(normalized)} /> : null}
      {normalized && !exact && current && !current.failed ? <Text style={styles.helper}>Confirm only if none of the existing suggestions fits. It will be saved with the product.</Text> : null}
    </View> : null}
    {confirmed && normalized ? <Text style={styles.helper}>Selected: {value}</Text> : null}
  </View>;
}
const styles = StyleSheet.create({field: {gap: 8}, helper: {...CanvasType.helper, color: CanvasColors.textSecondary}});
