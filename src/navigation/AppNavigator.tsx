import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {HomeScreen} from '../screens/HomeScreen';
import {CaptureScreen} from '../screens/CaptureScreen';
import {ResultsScreen} from '../screens/ResultsScreen';

export type RootStackParamList = {
  Home: undefined;
  Capture: undefined;
  Results: {imagePath: string};
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: '600',
          },
        }}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Capture"
          component={CaptureScreen}
          options={{
            title: 'Scan Document',
            headerTransparent: true,
          }}
        />
        <Stack.Screen
          name="Results"
          component={ResultsScreen}
          options={{title: 'Results'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
