import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TripsStack from './TripsStack';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

// simple text icons, no icon library needed
function TabIcon({ symbol, color }) {
  return <Text style={{ fontSize: 20, color: color }}>{symbol}</Text>;
}

export default function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#1e6fd9' }}>
      <Tab.Screen
        name="Trips"
        component={TripsStack}
        options={{
          headerShown: false,
          tabBarIcon: ({ color }) => <TabIcon symbol="✈" color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color }) => <TabIcon symbol="☺" color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}
