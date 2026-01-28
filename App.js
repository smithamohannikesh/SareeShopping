/**
 * Sample React Native App
 *
 * developer smithamohan
 */
import { LayoutAnimation, StatusBar, StyleSheet, useColorScheme, } from 'react-native';
import { SafeAreaProvider, } from 'react-native-safe-area-context';
import LandingPage from './Main/LandingPage';
import Signup from './Login/Signup';
function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const LoginFlag = 0;
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {LoginFlag == 0 ? <Signup /> : <LandingPage />}
    </SafeAreaProvider>
  );
}
export default App;
