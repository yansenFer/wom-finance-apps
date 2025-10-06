import { StyleSheet, Text, View } from 'react-native'
import { theme } from '../libs/theme'

type ErrorViewProps = {
  text: string
}
export default function ErrorView({ text }: ErrorViewProps) {
  return (
    <View style={styles.center}>
      <Text style={{ color: theme.colors.error }}>{text}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
})
