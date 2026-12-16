import { View, Text } from 'react-native';

// TODO: edit trip form (next commit)
export default function EditTripScreen({ route }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Edit trip {route.params.tripId} - coming soon</Text>
    </View>
  );
}
