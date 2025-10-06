import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Ionicons from 'react-native-vector-icons/Ionicons'
import HomeScreen from '../screens/HomeScreen'
import ProfileScreen from '../screens/ProfileScreen'
import { TabIcons } from './tabConfig'
import { RootTabParamList } from './types'

const Tab = createBottomTabNavigator<RootTabParamList>()

export function RootTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, size }) => {
          const icon = TabIcons[route.name]
          const iconName = focused ? icon.focused : icon.unfocused
          return (
            <Ionicons
              name={iconName}
              size={size}
              color={focused ? 'blue' : 'gray'}
            />
          )
        },
        tabBarActiveTintColor: 'blue',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  )
}
