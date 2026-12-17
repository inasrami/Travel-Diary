import { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { getTripById, updateTrip } from '../api/tripsApi';
import TripForm from '../components/TripForm';
import ErrorView from '../components/ErrorView';

export default function EditTripScreen({ route, navigation }) {
  const { tripId } = route.params;
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getTripById(tripId)
      .then((data) => setTrip(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [tripId]);

  async function handleUpdate(values) {
    await updateTrip(tripId, { ...values, userId: trip.userId });
    navigation.goBack();
  }

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#1e6fd9" />
      </View>
    );
  }

  if (error) {
    return <ErrorView message={error} />;
  }

  return <TripForm trip={trip} onSubmit={handleUpdate} submitText="Save changes" />;
}
