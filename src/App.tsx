// src/App.tsx
import React from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens (must match filenames in src/screens/)
import HomeScreen from './screens/HomeScreen';
import InvoicesScreen from './screens/InvoiceScreen';
import InvoiceDetailScreen from './screens/InvoiceDetailScreen';
import NewInvoiceScreen from './screens/NewInvoiceScreen';
import ClientScreen from './screens/ClientScreen';
import SettingsScreen from './screens/SettingsScreen';

// Theme provider (must exist at src/providers/ThemeProvider.tsx)
import { ThemeProvider, useTheme } from './providers/ThemeProvider';

/**
 * RootStackParamList (exported so screens can import the type)
 */
export type RootStackParamList = {
  Home: undefined;
  Invoices: undefined;
  InvoiceDetail: { id?: string } | undefined;
  NewInvoice: undefined;
  Clients: undefined; // route name stays "Clients" — component is ClientScreen
  Settings: undefined;
};

// Use `any` here to avoid strict navigator overload issues for now.
const Stack = createNativeStackNavigator<any>();

function InnerApp(): JSX.Element {
  const { palette } = useTheme();

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: palette.card },
          headerTintColor: palette.text,
          contentStyle: { backgroundColor: palette.bg },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Overview' }} />
        <Stack.Screen name="Invoices" component={InvoicesScreen} options={{ title: 'Invoices' }} />
        <Stack.Screen name="InvoiceDetail" component={InvoiceDetailScreen} options={{ title: 'Invoice' }} />
        <Stack.Screen name="NewInvoice" component={NewInvoiceScreen} options={{ title: 'New Invoice' }} />
        {/* route name "Clients" stays the same so navigation.navigate('Clients') keeps working */}
        <Stack.Screen name="Clients" component={ClientScreen} options={{ title: 'Clients' }} />
        <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App(): JSX.Element {
  return (
    <ThemeProvider>
      <InnerApp />
    </ThemeProvider>
  );
}
