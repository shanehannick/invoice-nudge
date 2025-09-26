// src/screens/HomeScreen.tsx
import React from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';

/**
 * Minimal Home overview screen.
 * You can expand this with real data (invoices summary, quick actions, charts) next.
 */

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.h1}>Welcome back 👋</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Overview</Text>
        <Text style={styles.cardText}>Total invoices: <Text style={styles.bold}>12</Text></Text>
        <Text style={styles.cardText}>Open: <Text style={styles.orange}>3</Text> • Overdue: <Text style={styles.red}>1</Text></Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quick actions</Text>
        <Pressable style={styles.button} onPress={() => { /* navigation will be wired from your navigator */ }}>
          <Text style={styles.buttonText}>Create invoice</Text>
        </Pressable>
        <Pressable style={[styles.button, styles.outline]}>
          <Text style={[styles.buttonText, styles.outlineText]}>View invoices</Text>
        </Pressable>
      </View>

      <View style={styles.smallFooter}>
        <Text style={styles.smallText}>Tip: Tap the cog icon in the top-right to toggle theme.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
    backgroundColor: 'white',
    minHeight: '100%',
  },
  h1: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#FFF',
    padding: 14,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    marginBottom: 12,
  },
  cardTitle: {
    fontWeight: '700',
    marginBottom: 8,
  },
  cardText: {
    color: '#333',
    marginBottom: 6,
  },
  bold: { fontWeight: '700' },
  orange: { color: '#ff8a00', fontWeight: '700' },
  red: { color: '#d9534f', fontWeight: '700' },

  button: {
    marginTop: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: '#2a9d8f', // tasteful color, not too loud
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: '700',
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#2a9d8f',
    marginTop: 8,
  },
  outlineText: {
    color: '#2a9d8f',
  },
  smallFooter: {
    marginTop: 20,
    alignItems: 'center',
  },
  smallText: {
    color: '#666',
    fontSize: 13,
  },
});
