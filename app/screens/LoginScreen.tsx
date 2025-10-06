import PrimaryButton from '@/app/components/LoginScreens/PrimaryButton'
import TextInputField from '@/app/components/LoginScreens/TextInputField'
import { useAuth } from '@/app/hooks/useAuth'
import { theme } from '@/app/libs/theme'
import * as Google from 'expo-auth-session/providers/google'
import * as WebBrowser from 'expo-web-browser'
import { useFormik } from 'formik'
import React, { useEffect } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Ionicons from 'react-native-vector-icons/Ionicons'
import * as Yup from 'yup'
import { getGoogleAccount } from '../services/googleAuth'

WebBrowser.maybeCompleteAuthSession()

export default function LoginScreen() {
  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId:
      '676515101878-9m7mepo85k8ncnfv7ot50vhpus35sor0.apps.googleusercontent.com',
    scopes: ['profile', 'email'],
  })
  const { login } = useAuth()

  const SignInSchemma = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Email required'),
    password: Yup.string()
      .min(6, 'Password minimal 6 character')
      .required('Password required'),
  })

  const validationLoginGoogle = async () => {
    if (response?.type === 'success') {
      const { authentication } = response
      console.log('Token Google:', authentication?.accessToken)

      if (authentication?.accessToken) {
        const res = await getGoogleAccount(authentication?.accessToken)
        await login(res.data.email, 'xxx')
      } else {
        alert('terjadi kendala')
      }
    }
  }

  useEffect(() => {
    validationLoginGoogle()
  }, [response])

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: SignInSchemma,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await login(values.email.trim(), values.password)
      } catch (e: any) {
      } finally {
        setSubmitting(false)
      }
    },
  })

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.brand}>Hello, Welcome!</Text>
        <Text style={styles.hint}>Sign in to continue</Text>

        <View style={styles.form}>
          <Text style={styles.textLoginWith}>Login With</Text>
          <TouchableOpacity
            style={[styles.googleButton]}
            onPress={() => promptAsync()}
            disabled={false}
            activeOpacity={0.8}
          >
            <Ionicons name="logo-google" size={20} color={'white'} />
            <Text style={styles.googleText}>Sign in with Google</Text>
          </TouchableOpacity>

          <Text style={styles.textLoginWith}>OR</Text>

          <TextInputField
            label="Email"
            value={formik.values.email}
            onChangeText={formik.handleChange('email')}
            placeholder="you@example.com"
          />
          <TextInputField
            label="Password"
            value={formik.values.password}
            onChangeText={formik.handleChange('password')}
            placeholder="••••••••"
            secureTextEntry
          />
          {formik.errors.email && formik.touched.email ? (
            <Text style={styles.error}>{formik.errors.email}</Text>
          ) : null}
          {formik.errors.password && formik.touched.email ? (
            <Text style={styles.error}>{formik.errors.password}</Text>
          ) : null}

          <PrimaryButton
            onPress={formik.handleSubmit}
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? 'Signing in…' : 'Sign in'}
          </PrimaryButton>
        </View>

        <View style={styles.footer}>
          <Text style={styles.small}>
            Just use any random email or password
          </Text>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  container: { flex: 1, padding: theme.spacing.md },
  brand: {
    fontSize: theme.type.h1,
    fontWeight: '800',
    color: theme.colors.primary,
  },
  hint: {
    color: theme.colors.onSurfaceVariant,
    marginTop: 6,
    marginBottom: theme.spacing.lg,
  },
  form: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
  },
  googleButton: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DB4437',
    paddingVertical: 12,
    borderRadius: theme.radius.md,
    marginBottom: theme.spacing.sm,
  },
  googleText: { color: '#fff', fontWeight: '600' },
  footer: { alignItems: 'center', marginTop: theme.spacing.md },
  small: { color: theme.colors.onSurfaceVariant },
  error: { color: theme.colors.error, marginBottom: theme.spacing.sm },
  textLoginWith: {
    width: '100%',
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 10,
  },
})
