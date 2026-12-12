import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';

import { SavedProvider } from './context/SavedContext';
import RootNavigator from './navigation/RootNavigator';

export default function App() {
  return (
    // SavedProvider wraps everything, so every screen can use useSaved()
    <SavedProvider>
      <NavigationContainer>
        <RootNavigator />
        <StatusBar style="auto" />
      </NavigationContainer>
    </SavedProvider>
  );
}
