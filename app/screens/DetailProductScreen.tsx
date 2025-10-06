import { useQuery } from '@tanstack/react-query'
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import ErrorView from '../components/ErrorView'
import NoDataFound from '../components/NoDataFound'
import { theme } from '../libs/theme'
import { RootStackScreenProps } from '../navigations/types'
import { getProductById } from '../services/productApi'

export default function DetailProductScreen({
  route,
}: RootStackScreenProps<'Detail'>) {
  const { itemId } = route.params
  const { data, isLoading, error } = useQuery({
    queryKey: ['key'],
    queryFn: () => getProductById(itemId),
  })

  console.log(data, '<<<<')

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.container}>
        {data ? (
          <ScrollView contentContainerStyle={{ padding: theme.spacing.md }}>
            <Image source={{ uri: data.thumbnail }} style={styles.image} />
            <Text style={styles.title}>{data.title}</Text>
            <Text style={styles.price}>${data.price}</Text>
            <Text style={styles.desc}>{data.description}</Text>
            <Text style={styles.section}>Brand: {data.brand}</Text>
            <Text style={styles.section}>Category: {data.category}</Text>
          </ScrollView>
        ) : isLoading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
          </View>
        ) : error ? (
          <ErrorView text="Gagal mengambil detail product" />
        ) : (
          <NoDataFound text="No details available" />
        )}
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  container: { flex: 1 },
  image: {
    width: '100%',
    height: 220,
    borderRadius: theme.radius.md,
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.type.h2,
    fontWeight: '800',
    color: theme.colors.onSurface,
  },
  price: {
    color: theme.colors.primary,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 12,
  },
  desc: { color: theme.colors.onSurfaceVariant },
  section: { marginTop: 12, color: theme.colors.onSurface },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
})
