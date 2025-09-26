// app/(tabs)/index.tsx
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import App from '../../src/App'; // renders your existing app entry (adjust path if your App is elsewhere)

/**
 * This file exists so the Expo router welcome screen points to a place you can edit.
 * It simply renders your current src/App (which contains your navigators).
 * If you later migrate to expo-router, replace this file with router pages.
 */

export default function TabsPage() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <App />
    </GestureHandlerRootView>
  );
}
