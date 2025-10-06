import { StyleSheet, Text, View } from 'react-native'
import { theme } from '../libs/theme'

type NoDataFoundProps = {
  text: string
}
export default function NoDataFound({ text }: NoDataFoundProps) {
  return (
    <View style={styles.center}>
      <Text style={{ color: theme.colors.onSurfaceVariant }}>{text}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
})
