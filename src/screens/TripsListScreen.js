import { View, Text, Button } from 'react-native';
import { useAuth } from '../context/AuthContext';

// TODO: load the trips from the API (next commit)
export default function TripsListScreen({ navigation }) {
  const { user } = useAuth();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>Hello, {user.name}!</Text>
      <Text style={{ marginBottom: 20 }}>Your trips will be shown here.</Text>
      <Button
        title="Open test trip"
        onPress={() => navigation.navigate('TripDetails', { tripId: '1', title: 'Test trip' })}
      />
    </View>
  );
}
