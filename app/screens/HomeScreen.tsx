import { useAuth } from '@/app/hooks/useAuth'
import { theme } from '@/app/libs/theme'
import { useInfiniteQuery } from '@tanstack/react-query'
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import ErrorView from '../components/ErrorView'
import ListItem from '../components/HomeScreens/ListItem'
import NoDataFound from '../components/NoDataFound'
import { RootStackScreenProps } from '../navigations/types'
import { getProducts } from '../services/productApi'

export default function HomeScreen({
  navigation,
}: RootStackScreenProps<'Home'>) {
  const { user } = useAuth()

  const {
    data,
    error,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useInfiniteQuery({
    queryKey: ['products'],
    queryFn: ({ pageParam = 0 }) => getProducts(pageParam),
    getNextPageParam: (lastPage, allPages) => {
      const hasMore = lastPage.products.length > 0
      return hasMore ? allPages.length : undefined
    },
    initialPageParam: 0,
  })

  const products = data?.pages.flatMap((page) => page.products) ?? []

  const renderItem = ({ item }: any) => (
    <ListItem
      item={item}
      onPress={() => navigation.push('Detail', { itemId: item.id })}
    />
  )

  const renderFooter = () => {
    if (!isFetchingNextPage) return null
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color={theme.colors.primary} />
      </View>
    )
  }

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.welcome}>
            Welcome{user?.email ? `, ${user.email}` : ''}
          </Text>
        </View>

        {isLoading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
          </View>
        ) : error ? (
          <ErrorView text="Gagal mengambil data product" />
        ) : products.length === 0 ? (
          <NoDataFound text=" No products found" />
        ) : (
          <FlatList
            data={products}
            keyExtractor={(i) => String(i.id)}
            contentContainerStyle={{ padding: theme.spacing.md }}
            renderItem={renderItem}
            onEndReached={() => {
              if (hasNextPage) fetchNextPage()
            }}
            onEndReachedThreshold={0.5}
            ListFooterComponent={renderFooter}
            refreshControl={
              <RefreshControl
                refreshing={false}
                onRefresh={refetch}
                tintColor={theme.colors.primary}
              />
            }
          />
        )}
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  container: { flex: 1 },
  header: {
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.surfaceVariant,
  },
  welcome: {
    fontSize: theme.type.h2,
    fontWeight: '700',
    color: theme.colors.onSurface,
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  footer: { paddingVertical: theme.spacing.sm, alignItems: 'center' },
})
