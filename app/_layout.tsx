// app/_layout.tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          headerShown: false,
          title: 'My Tickets' 
        }} 
      />
      <Stack.Screen 
        name="ticket-details" 
        options={{ 
          headerShown: false,
          title: 'Ticket Details' 
        }} 
      />
      <Stack.Screen 
        name="report-issue" 
        options={{ 
          headerShown: false,
          title: 'Report Issue' 
        }} 
      />
    </Stack>
  );
}