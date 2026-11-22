import { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Card, FieldError, InfoRow, SelectField, SkeletonCard } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { useCanvasData } from '@/hooks/use-canvas-data';
import { authorized, errorMessage } from '@/utils/canvas-api';

const PATH = '/supplier/store/hours';
const DAYS = [
  {key: 'mon', label: 'Monday'}, {key: 'tue', label: 'Tuesday'},
  {key: 'wed', label: 'Wednesday'}, {key: 'thu', label: 'Thursday'},
  {key: 'fri', label: 'Friday'}, {key: 'sat', label: 'Saturday'}, {key: 'sun', label: 'Sunday'},
] as const;
type Hours = {day_of_week: string; is_closed: boolean; opening_time: string | null; closing_time: string | null};
const TIMES = Array.from({length: 96}, (_, index) => `${String(Math.floor(index / 4)).padStart(2, '0')}:${String((index % 4) * 15).padStart(2, '0')}`);
function display(time: string | null) {
  if (!time) return '';
  const [hour, minute] = time.split(':');
  return `${Number(hour) % 12 || 12}:${minute} ${Number(hour) < 12 ? 'AM' : 'PM'}`;
}

export function OperatingHours({disabled, readOnly = false, onDirty}: {disabled: boolean; readOnly?: boolean; onDirty: (dirty: boolean) => void}) {
  const result = useCanvasData<{hours: Hours[]}>(PATH);
  return <Card title="Operating hours">
    {result.loading ? <SkeletonCard /> : result.error ? <>
      <Text accessibilityRole="alert">{result.error}</Text><Button label="Retry operating hours" type="secondary" onPress={result.reload} />
    </> : result.data ? <HoursEditor rows={result.data.hours} disabled={disabled} readOnly={readOnly} onDirty={onDirty} /> : null}
  </Card>;
}

function HoursEditor({rows, disabled, readOnly, onDirty}: {rows: Hours[]; disabled: boolean; readOnly: boolean; onDirty: (dirty: boolean) => void}) {
  const [saved, setSaved] = useState(rows);
  const [day, setDay] = useState('Monday');
  const initial = rows.find(row => row.day_of_week === 'mon');
  const [opens, setOpens] = useState(initial?.opening_time?.slice(0, 5) ?? '');
  const [closes, setCloses] = useState(initial?.closing_time?.slice(0, 5) ?? '');
  const [closed, setClosed] = useState(initial?.is_closed ?? false);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string>();
  const running = useRef(false);
  const locked = disabled || busy;
  const valid = closed || (/^([01]\d|2[0-3]):[0-5]\d$/.test(opens) && /^([01]\d|2[0-3]):[0-5]\d$/.test(closes) && closes > opens);
  function changed() { setDirty(true); onDirty(true); setFeedback(undefined); }
  function selectDay(label: string) {
    const row = saved.find(value => value.day_of_week === DAYS.find(value => value.label === label)?.key);
    setDay(label); setOpens(row?.opening_time?.slice(0, 5) ?? ''); setCloses(row?.closing_time?.slice(0, 5) ?? '');
    setClosed(row?.is_closed ?? false); setFeedback(undefined);
  }
  async function save() {
    if (running.current || !valid || !dirty) return;
    running.current = true; setBusy(true); setFeedback(undefined);
    const key = DAYS.find(value => value.label === day)!.key;
    try {
      await authorized(PATH, 'PUT', {hours: [{day: key, closed, ...(!closed ? {opening: opens, closing: closes} : {})}]});
      setSaved(previous => [...previous.filter(row => row.day_of_week !== key), {day_of_week: key, is_closed: closed, opening_time: closed ? null : opens, closing_time: closed ? null : closes}]);
      setDirty(false); onDirty(false); setFeedback('Operating hours saved.');
    } catch (failure) { setFeedback(errorMessage(failure)); }
    finally { running.current = false; setBusy(false); }
  }
  return <>
    {!saved.length ? <Text style={styles.helper}>No operating hours saved yet.</Text> : DAYS.map(value => {
      const row = saved.find(row => row.day_of_week === value.key);
      return <InfoRow key={value.key} label={value.label} value={!row ? 'Not set' : row.is_closed ? 'Closed' : `${display(row.opening_time)} – ${display(row.closing_time)}`} />;
    })}
    {!readOnly ? <>
      <SelectField label="Days" options={DAYS.map(value => value.label)} value={day} disabled={locked || dirty} onChange={selectDay} />
      <View style={styles.row}>
        <View style={styles.flex}><SelectField label="Opens" placeholder="Select time" options={Array.from(new Set([...TIMES, opens].filter(Boolean))).sort().map(display)} value={opens ? display(opens) : null} disabled={locked || closed}
          onChange={value => { const time = [...TIMES, opens].find(time => display(time) === value); if (time) { setOpens(time); changed(); } }} /></View>
        <View style={styles.flex}><SelectField label="Closes" placeholder="Select time" options={Array.from(new Set([...TIMES, closes].filter(Boolean))).sort().map(display)} value={closes ? display(closes) : null} disabled={locked || closed}
          onChange={value => { const time = [...TIMES, closes].find(time => display(time) === value); if (time) { setCloses(time); changed(); } }} /></View>
      </View>
      <Button label={closed ? 'Set opening hours' : 'Mark this day closed'} type="tertiary" disabled={locked} onPress={() => { setClosed(!closed); changed(); }} />
      <FieldError message={dirty && !valid ? 'Choose an opening time and a later closing time, or mark this day closed.' : undefined} />
      <Button label={busy ? 'Saving…' : 'Save operating hours'} type="secondary" disabled={locked || !dirty || !valid} onPress={() => void save()} />
      {dirty ? <Button label="Discard hours changes" type="tertiary" disabled={locked} onPress={() => { selectDay(day); setDirty(false); onDirty(false); }} /> : null}
      <Text style={styles.helper}>Save each day before choosing another. Times are in Philippine local time.</Text>
    </> : null}
    {feedback ? <Text accessibilityRole="alert" style={styles.helper}>{feedback}</Text> : null}
  </>;
}
const styles = StyleSheet.create({row: {flexDirection: 'row', gap: 12}, flex: {flex: 1}, helper: {...CanvasType.helper, color: CanvasColors.textSecondary}});
