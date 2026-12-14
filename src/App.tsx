import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';

import { SavedProvider } from './context/SavedContext';
import { SettingsProvider } from './context/SettingsContext';
import RootNavigator from './navigation/RootNavigator';

export default function App() {
  return (
    // The providers wrap everything, so every screen can use useSaved() and useSettings()
    <SettingsProvider>
      <SavedProvider>
        <NavigationContainer>
          <RootNavigator />
          <StatusBar style="auto" />
        </NavigationContainer>
      </SavedProvider>
    </SettingsProvider>
  );
}
