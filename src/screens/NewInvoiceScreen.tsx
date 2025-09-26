// src/screens/NewInvoiceScreen.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet, ScrollView } from 'react-native';

type Props = { navigation?: any };

export default function NewInvoiceScreen({ navigation }: Props) {
  const [client, setClient] = useState('');
  const [amount, setAmount] = useState('');

  function save() {
    // placeholder — later wire to Supabase create
    if (!client || !amount) {
      Alert.alert('Please enter client and amount');
      return;
    }
    Alert.alert('Saved (placeholder)', `Client: ${client}\nAmount: ${amount}`);
    navigation?.goBack();
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>New Invoice</Text>

      <Text style={styles.label}>Client</Text>
      <TextInput value={client} onChangeText={setClient} style={styles.input} placeholder="Client name or id" />

      <Text style={styles.label}>Amount</Text>
      <TextInput value={amount} onChangeText={setAmount} style={styles.input} keyboardType="numeric" placeholder="e.g. 120.00" />

      <View style={{ height: 20 }} />
      <Button title="Save invoice" onPress={save} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, minHeight: '100%' },
  title: { fontSize: 20, fontWeight: '800', marginBottom: 12 },
  label: { color: '#666', marginTop: 8 },
  input: { padding: 10, borderWidth: 1, borderColor: '#e6e6e6', borderRadius: 8, marginTop: 6 },
});
