import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { AppState } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Biblioteca de ícones
import Inicial from './telas/Inicial';
import DetalhesInicial from './telas/DetalhesInicial';
import Conversor from './telas/Conversor';
import HistoricoConversao from './telas/HistoricoConversao';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack para a aba "Inicial"
const InicialStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Inicial" component={Inicial} options={{ headerShown: false }} />
      <Stack.Screen name="DetalhesInicial" component={DetalhesInicial} options={{ title: 'Detalhes' }} />
    </Stack.Navigator>
  );
};

// Stack para a aba "Conversor"
const ConversorStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Conversor" component={Conversor} options={{ headerShown: false }} />
      <Stack.Screen name="HistoricoConversao" component={HistoricoConversao} options={{ title: 'Histórico de Conversões' }} />
    </Stack.Navigator>
  );
};

const App = () => {
  React.useEffect(() => {
    const handleAppStateChange = (nextAppState) => {
      console.log('Estado do APP usando API (AppState):', nextAppState);
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Inicial') {
              iconName = 'home';
            } else if (route.name === 'Conversor') {
              iconName = 'swap-horizontal';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#007BFF',
          tabBarInactiveTintColor: 'gray',
          tabBarLabelStyle: { fontSize: 16, fontWeight: 'bold' },
          tabBarStyle: { backgroundColor: '#f5f5f5', borderTopWidth: 0, elevation: 5 },
        })}
      >
        <Tab.Screen name="Inicial" component={InicialStack} options={{ headerShown: false }} />
        <Tab.Screen name="Conversor" component={ConversorStack} options={{ headerShown: false }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default App;