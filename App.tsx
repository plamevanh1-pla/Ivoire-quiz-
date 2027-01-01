 import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';
import QuizScreen from './src/screens/QuizScreen';
import ResultScreen from './src/screens/ResultScreen';
import LeaderboardScreen from './src/screens/LeaderboardScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import { ThemeProvider } from './src/theme/ThemeContext';
import { COLORS } from './src/theme/colors';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ThemeProvider>
      <NavigationContainer>
        <StatusBar style="light" backgroundColor={COLORS.orange} />
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: COLORS.orange },
            headerTintColor: COLORS.blanc,
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={({ navigation }) => ({
              title: 'Ivoire-quiz 🇨🇮',
              headerRight: () => (
                <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={{ paddingHorizontal: 8 }}>
                  <Text style={{ fontSize: 22 }}>⚙️</Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen name="Quiz" component={QuizScreen} options={{ title: 'Partie en cours' }} />
          <Stack.Screen name="Result" component={ResultScreen} options={{ title: 'Résultat' }} />
          <Stack.Screen name="Leaderboard" component={LeaderboardScreen} options={{ title: 'Classement' }} />
          <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Mon Profil' }} />
          <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Paramètres' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
}
