// src/screens/ClientsScreen.tsx
import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Button } from 'react-native';
import { useTheme } from '../providers/ThemeProvider';

type Props = { navigation?: any };

const DUMMY_CLIENTS = [
  { id: 'c_01', name: 'Acme Ltd', contact: 'acme@example.com' },
  { id: 'c_02', name: 'Beta Co', contact: 'hello@beta.co' },
  { id: 'c_03', name: 'Gamma LLC', contact: 'contact@gamma.com' },
];

export default function ClientsScreen({ navigation }: Props) {
  const { palette } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: palette.bg }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: palette.text }]}>Clients</Text>
        <Button
          title="New"
          onPress={() => {
            // placeholder: later navigate to a "New Client" screen if you add it
            navigation?.navigate?.('NewClient' as any);
          }}
        />
      </View>

      <FlatList
        data={DUMMY_CLIENTS}
        keyExtractor={(it) => it.id}
        contentContainerStyle={{ paddingBottom: 40 }}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, { backgroundColor: palette.card }]}
            onPress={() => {
              // placeholder: open client's page
              // navigation?.navigate('ClientDetail', { id: item.id });
            }}
          >
            <Text style={[styles.clientName, { color: palette.text }]}>{item.name}</Text>
            <Text style={[styles.clientContact, { color: palette.subtext }]}>{item.contact}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 20, fontWeight: '700' },
  card: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e6e6e6',
  },
  clientName: { fontWeight: '700', fontSize: 16 },
  clientContact: { marginTop: 6, fontSize: 13 },
});
