import 'react-native-reanimated'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StatusBar } from 'expo-status-bar'
import { AuthProvider } from './hooks/useAuth'
import { RootStackNavigator } from './navigations/RootStackNavigator'

export default function RootLayout() {
  const queryClient = new QueryClient()

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <RootStackNavigator />
      </QueryClientProvider>
      <StatusBar style="dark" />
    </AuthProvider>
  )
}
