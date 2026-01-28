/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */


import { StatusBar, StyleSheet, useColorScheme, View, TouchableOpacity, Text } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useNavigation, NavigationContainer } from '@react-navigation/native';
import { useState } from 'react';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import styles from '../Style/Style';

function AppContent() {
  return (
    
      <View style={styles.container}>
        <TouchableOpacity onPress={{}}> 
          <Text>Dashboard</Text>
        </TouchableOpacity> 
     
      </View>
  
  );
}
function Profile() {
  return (
    
      <View style={styles.container}>
        <TouchableOpacity onPress={{}}> 
          <Text>Profile</Text>
        </TouchableOpacity> 
     
      </View>
  );
}
const Stack = createNativeStackNavigator();
function MyTabs() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={AppContent} />
      <Stack.Screen name="Profile" component={Profile} />
    </Stack.Navigator>
  )
}
const Tab = createBottomTabNavigator();
function CreateBottomTab(){
   const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator >
      <Tab.Screen name="MainScreen" component={AppContent} options={{headerShown:true}}  />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  )
}
function LandingPage() {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer >
      <CreateBottomTab />
    </NavigationContainer>
    </>
  );
}


export default LandingPage;
