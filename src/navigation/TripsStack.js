import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TripsListScreen from '../screens/TripsListScreen';
import TripDetailsScreen from '../screens/TripDetailsScreen';
import AddTripScreen from '../screens/AddTripScreen';
import EditTripScreen from '../screens/EditTripScreen';

const Stack = createNativeStackNavigator();

export default function TripsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="TripsList" component={TripsListScreen} options={{ title: 'My Trips' }} />
      <Stack.Screen
        name="TripDetails"
        component={TripDetailsScreen}
        options={({ route }) => ({ title: route.params.title })}
      />
      <Stack.Screen name="AddTrip" component={AddTripScreen} options={{ title: 'Add Trip' }} />
      <Stack.Screen name="EditTrip" component={EditTripScreen} options={{ title: 'Edit Trip' }} />
    </Stack.Navigator>
  );
}
