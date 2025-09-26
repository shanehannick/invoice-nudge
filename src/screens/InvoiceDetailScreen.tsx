// src/screens/InvoiceDetailScreen.tsx
import React from 'react';
import { View, Text, Button, StyleSheet, ScrollView } from 'react-native';

type Props = { route?: any; navigation?: any };

export default function InvoiceDetailScreen({ route, navigation }: Props) {
  const id = route?.params?.id ?? '—';

  // Placeholder content — replace with real fetch from Supabase later
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Button title="Back" onPress={() => navigation?.goBack()} />
      <Text style={styles.title}>Invoice detail</Text>
      <Text style={styles.label}>ID</Text>
      <Text style={styles.value}>{id}</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Status</Text>
        <Text style={styles.value}>sent</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Items</Text>
        <Text style={styles.value}>1 × Development — €120.00</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Notes</Text>
        <Text style={styles.value}>Thanks for your business.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, minHeight: '100%' },
  title: { fontSize: 22, fontWeight: '800', marginTop: 12, marginBottom: 12 },
  label: { fontSize: 13, color: '#666', marginTop: 8 },
  value: { fontSize: 16, color: '#111', marginTop: 2 },
  section: { marginTop: 12, backgroundColor: '#fff', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#eee' },
});
