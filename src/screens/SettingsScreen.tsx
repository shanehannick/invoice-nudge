// src/screens/SettingsScreen.tsx
import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { useTheme } from '../providers/ThemeProvider';

type Props = { navigation?: any };

export default function SettingsScreen({ navigation }: Props) {
  const { mode, setMode, palette } = useTheme();

  function toggle() {
    if (mode === 'dark') setMode('light');
    else if (mode === 'light') setMode('system');
    else setMode('dark');
  }

  return (
    <View style={[styles.container, { backgroundColor: palette.bg }]}>
      <Text style={[styles.title, { color: palette.text }]}>Settings</Text>

      <View style={styles.row}>
        <Text style={[styles.label, { color: palette.text }]}>Theme (cycle: system → dark → light)</Text>
        <Switch value={mode === 'dark'} onValueChange={toggle} />
      </View>

      <Text style={[styles.hint, { color: palette.subtext }]}>Mode: {mode}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '800', marginBottom: 14 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 8 },
  label: { fontSize: 16 },
  hint: { marginTop: 10, fontSize: 13 },
});
