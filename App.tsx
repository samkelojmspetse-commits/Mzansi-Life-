import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import GameScreen from './src/screens/GameScreen';
import StatsScreen from './src/screens/StatsScreen';
import CareersScreen from './src/screens/CareersScreen';
import SettingsScreen from './src/screens/SettingsScreen';

import { useGameStore } from './src/store/gameStore';
import { initializeGame } from './src/utils/gameEngine';

const Tab = createBottomTabNavigator();

export default function App() {
  const initGame = useGameStore(state => state.initGame);

  useEffect(() => {
    initializeGame();
    initGame();
  }, []);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap = 'home';
            if (route.name === 'Game') iconName = 'play';
            else if (route.name === 'Stats') iconName = 'stats-chart';
            else if (route.name === 'Careers') iconName = 'briefcase';
            else if (route.name === 'Settings') iconName = 'settings';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#FFD700',
          tabBarInactiveTintColor: '#888',
          headerShown: true,
        })}
      >
        <Tab.Screen name="Game" component={GameScreen} />
        <Tab.Screen name="Stats" component={StatsScreen} />
        <Tab.Screen name="Careers" component={CareersScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
