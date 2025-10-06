import { theme } from '@/app/libs/theme'
import React from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function ListItem({ item, onPress }: any) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
      <View style={styles.body}>
        <Text numberOfLines={1} style={styles.title}>
          {item.title}
        </Text>
        <Text numberOfLines={2} style={styles.subtitle}>
          {item.description}
        </Text>
      </View>
      <View style={styles.priceWrap}>
        <Text style={styles.price}>${item.price}</Text>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.sm,
    borderRadius: theme.radius.sm,
    marginBottom: theme.spacing.sm,
    alignItems: 'center',
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: 8,
    marginRight: theme.spacing.sm,
  },
  body: { flex: 1 },
  title: { fontWeight: '700', color: theme.colors.onSurface },
  subtitle: { color: theme.colors.onSurfaceVariant, marginTop: 4 },
  priceWrap: { marginLeft: 12 },
  price: { fontWeight: '700', color: theme.colors.primary },
})
