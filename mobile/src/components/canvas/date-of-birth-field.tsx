import { forwardRef, useState, type ComponentProps } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, View, type TextInputInstance } from 'react-native';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { BottomSheet } from './bottom-sheet';
import { Button } from './button';
import { FieldShell } from './text-field';
import { Icon } from './icon';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
type Props = Omit<ComponentProps<typeof FieldShell>, 'trailing'> & { datePurpose?: 'birth' | 'expiry' };

/** Editable date with an optional calendar; both paths use the form's existing validation. */
export const DateOfBirthField = forwardRef<TextInputInstance, Props>(function DateOfBirthField({datePurpose = 'birth', ...props}, ref) {
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(2000);
  const [month, setMonth] = useState(0);
  const [choosingYear, setChoosingYear] = useState(false);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = datePurpose === 'expiry';
  function show() {
    Keyboard.dismiss();
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(props.value ?? '');
    const parsed = match ? new Date(+match[3], +match[1] - 1, +match[2]) : undefined;
    const valid = parsed && parsed.getFullYear() === +match![3] && parsed.getMonth() === +match![1] - 1 && parsed.getDate() === +match![2] && (expiry ? parsed >= today : parsed <= today);
    setYear(valid ? parsed.getFullYear() : today.getFullYear() - (expiry ? 0 : 18));
    setMonth(valid ? parsed.getMonth() : today.getMonth());
    setChoosingYear(false);
    setOpen(true);
  }
  function move(delta: number) {
    const next = new Date(year, month + delta, 1);
    setYear(next.getFullYear()); setMonth(next.getMonth());
  }
  const firstDay = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  return <>
    <FieldShell {...props} ref={ref} trailing={
      <Pressable onPress={show} disabled={props.disabled} accessibilityRole="button" accessibilityLabel={expiry ? 'Open expiry date calendar' : 'Open date of birth calendar'} style={styles.control}>
        <Icon name="calendar_month" color={CanvasColors.textLink} />
      </Pressable>
    } />
    <BottomSheet visible={open} title={expiry ? 'Choose expiry date' : 'Choose date of birth'} onClose={() => setOpen(false)} footer={<Button label="Cancel" type="secondary" fullWidth onPress={() => setOpen(false)} />}>
      <View style={styles.navigation}>
        <Pressable accessibilityRole="button" accessibilityLabel={choosingYear ? 'Previous 12 years' : 'Previous month'} style={styles.control} onPress={() => choosingYear ? setYear(year - 12) : move(-1)}><Text style={styles.text}>‹</Text></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Choose year" style={styles.heading} onPress={() => setChoosingYear(!choosingYear)}><Text style={[CanvasType.label, styles.text]}>{choosingYear ? `${year - 11}–${year}` : `${MONTHS[month]} ${year}`} ▾</Text></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={choosingYear ? 'Next 12 years' : 'Next month'} style={styles.control} onPress={() => choosingYear ? setYear(expiry ? year + 12 : Math.min(today.getFullYear(), year + 12)) : move(1)}><Text style={styles.text}>›</Text></Pressable>
      </View>
      {choosingYear ? <View style={styles.grid}>{Array.from({length: 12}, (_, i) => year - 11 + i).map(value => <Pressable key={value} style={styles.year} accessibilityRole="button" accessibilityLabel={String(value)} onPress={() => { setYear(value); setChoosingYear(false); }}><Text style={styles.text}>{value}</Text></Pressable>)}</View> : <>
        <View style={styles.grid}>{['Su','Mo','Tu','We','Th','Fr','Sa'].map(day => <View key={day} style={styles.day}><Text style={styles.muted}>{day}</Text></View>)}</View>
        <View style={styles.grid}>{Array.from({length: firstDay + days}, (_, index) => {
          const day = index - firstDay + 1;
          if (day < 1) return <View key={index} style={styles.day} />;
          const value = `${String(month + 1).padStart(2,'0')}/${String(day).padStart(2,'0')}/${year}`;
          const disabled = expiry ? new Date(year, month, day) < today : new Date(year, month, day) > today;
          const selected = value === props.value;
          return <Pressable key={index} accessibilityRole="button" accessibilityLabel={`${MONTHS[month]} ${day}, ${year}`} accessibilityState={{selected, disabled}} disabled={disabled} style={[styles.day, selected && styles.selected]} onPress={() => { props.onChangeText?.(value); setOpen(false); }}><Text style={[styles.text, disabled && styles.muted, selected && styles.selectedText]}>{day}</Text></Pressable>;
        })}</View>
      </>}
    </BottomSheet>
  </>;
});

const styles = StyleSheet.create({
  control: {minWidth: 44, minHeight: 48, alignItems: 'center', justifyContent: 'center'},
  navigation: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  heading: {minHeight: 48, justifyContent: 'center'},
  grid: {flexDirection: 'row', flexWrap: 'wrap'},
  day: {width: '14.285714%', minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 8},
  year: {width: '33.333333%', minHeight: 48, alignItems: 'center', justifyContent: 'center'},
  text: {...CanvasType.body, color: CanvasColors.textPrimary},
  muted: {...CanvasType.bodySmall, color: CanvasColors.textSecondary},
  selected: {backgroundColor: CanvasColors.buttonPrimary},
  selectedText: {color: CanvasColors.actionOnPrimary},
});
