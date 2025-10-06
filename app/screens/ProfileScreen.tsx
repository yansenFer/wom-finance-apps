import { useAuth } from '@/app/hooks/useAuth'
import { theme } from '@/app/libs/theme'
import { StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import PrimaryButton from '../components/LoginScreens/PrimaryButton'

export default function ProfileScreen() {
  const { user, logout } = useAuth()

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.email}>{user?.email}</Text>

        <View style={{ marginTop: theme.spacing.md }}>
          <PrimaryButton onPress={logout}>Sign out</PrimaryButton>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  container: { padding: theme.spacing.md },
  title: {
    fontSize: theme.type.h2,
    fontWeight: '800',
    color: theme.colors.onSurface,
  },
  email: { color: theme.colors.onSurfaceVariant, marginTop: 8 },
})
