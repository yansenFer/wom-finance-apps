import { BottomTabScreenProps } from '@react-navigation/bottom-tabs'
import { NativeStackScreenProps } from '@react-navigation/native-stack'

export type RootStackParamList = {
  Root: undefined
  Home: undefined
  Login: undefined
  Detail: { itemId: number }
}

export type RootTabParamList = {
  Home: undefined
  Profile: undefined
}

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>

export type RootTabScreenProps<T extends keyof RootTabParamList> =
  BottomTabScreenProps<RootTabParamList, T>
