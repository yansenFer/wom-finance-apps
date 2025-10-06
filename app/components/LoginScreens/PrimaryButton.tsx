import { theme } from '@/app/libs/theme'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'

export default function PrimaryButton({
  children,
  onPress,
  disabled = false,
}: any) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[styles.button, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.text}>{children}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: theme.radius.md,
    alignItems: 'center',
  },
  disabled: { opacity: 0.6 },
  text: { color: theme.colors.onPrimary, fontWeight: '600' },
})
