import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DetailScreen from '../screens/DetailScreen';
import ListScreen from '../screens/ListScreen';
import SavedScreen from '../screens/SavedScreen';
import SettingsScreen from '../screens/SettingsScreen';
import type { RootStackParamList, TabParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

// Bottom tabs: Liste, Kaydedilenler and Ayarlar
function TabNavigator() {
  return (
    <Tab.Navigator
      // Tab presses use a borderless ripple, a circle that would spread below the tab bar
      // into the Android navigation buttons. Hiding overflow keeps it inside each tab.
      screenOptions={{ tabBarItemStyle: { overflow: 'hidden' } }}
    >
      <Tab.Screen
        name="Liste"
        component={ListScreen}
        options={{
          title: 'Podcast Listesi',
          tabBarLabel: 'Liste',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
        options={{
          title: 'Kaydedilenler',
          tabBarLabel: 'Kaydedilenler',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bookmark" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Ayarlar"
        component={SettingsScreen}
        options={{
          title: 'Ayarlar',
          tabBarLabel: 'Ayarlar',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// Root stack: the tabs, with Detay opening on top of them
export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Tabs"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Detay"
        component={DetailScreen}
        // A function of route, so the header shows the selected podcast's name
        options={({ route }) => ({ title: route.params.podcast.collectionName })}
      />
    </Stack.Navigator>
  );
}
