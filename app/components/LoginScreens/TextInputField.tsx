import { theme } from '@/app/libs/theme'
import React from 'react'
import { StyleSheet, Text, TextInput, View } from 'react-native'

type TextInputFieldProps = {
  label: string
  value: string
  onChangeText: (e: string) => void
  placeholder: string
  secureTextEntry?: boolean
  error?: string
}

export default function TextInputField({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  error,
}: TextInputFieldProps) {
  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        style={[styles.input, error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.onSurfaceVariant}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none"
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { marginBottom: theme.spacing.md },
  label: { color: theme.colors.onSurface, marginBottom: 6, fontWeight: '600' },
  input: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.outline,
    padding: 12,
    borderRadius: theme.radius.sm,
    color: theme.colors.onSurface,
  },
  inputError: { borderColor: theme.colors.error },
  error: { color: theme.colors.error, marginTop: 6 },
})
