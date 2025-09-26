// src/screens/InvoiceScreen.tsx
import React from 'react';
import { View, Text, Button, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

type Props = { navigation?: any };

const DUMMY = [
  { id: 'inv_001', number: 'INV-001', total: '€120.00', status: 'sent' },
  { id: 'inv_002', number: 'INV-002', total: '€75.00', status: 'draft' },
];

export default function InvoicesScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Invoices</Text>
        <Button title="New" onPress={() => navigation?.navigate('NewInvoice')} />
      </View>

      <FlatList
        data={DUMMY}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => navigation?.navigate('InvoiceDetail', { id: item.id })}>
            <Text style={styles.invNumber}>{item.number}</Text>
            <Text style={styles.invTotal}>{item.total}</Text>
            <Text style={styles.invStatus}>{item.status}</Text>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        contentContainerStyle={{ paddingBottom: 40 }}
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
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ececec',
  },
  invNumber: { fontWeight: '700' },
  invTotal: { marginTop: 6, color: '#333' },
  invStatus: { marginTop: 6, color: '#888', fontSize: 12 },
});
