import { View, Text } from 'react-native';

// TODO: load trip details from the API (next commit)
export default function TripDetailsScreen({ route }) {
  const { tripId } = route.params;

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Details for trip with id: {tripId}</Text>
    </View>
  );
}
