import { useCallback, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getTripById } from '../api/tripsApi';
import MyButton from '../components/MyButton';
import ErrorView from '../components/ErrorView';
import { formatDate, stars } from '../utils/format';

export default function TripDetailsScreen({ route, navigation }) {
  // the id comes from the list screen
  const { tripId } = route.params;
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadTrip() {
    try {
      setError('');
      const data = await getTripById(tripId);
      setTrip(data);
      navigation.setOptions({ title: data.title });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // reload when we come back from the edit screen
  useFocusEffect(
    useCallback(() => {
      loadTrip();
    }, [tripId])
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1e6fd9" />
      </View>
    );
  }

  if (error) {
    return (
      <ErrorView
        message={error}
        onRetry={() => {
          setLoading(true);
          loadTrip();
        }}
      />
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Text style={styles.title}>{trip.title}</Text>
      {trip.favorite ? <Text style={styles.favorite}>♥ Favorite trip</Text> : null}

      <Text style={styles.label}>Place</Text>
      <Text style={styles.value}>{trip.place}</Text>

      <Text style={styles.label}>Date</Text>
      <Text style={styles.value}>{formatDate(trip.date)}</Text>

      <Text style={styles.label}>Rating</Text>
      <Text style={styles.stars}>{stars(trip.rating)}</Text>

      <Text style={styles.label}>Description</Text>
      <Text style={styles.value}>{trip.description ? trip.description : 'No description.'}</Text>

      <View style={styles.buttons}>
        <MyButton title="Edit" onPress={() => navigation.navigate('EditTrip', { tripId: trip.id })} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: 'white',
  },
  container: {
    padding: 20,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  favorite: {
    color: 'red',
    marginTop: 4,
  },
  label: {
    marginTop: 16,
    color: '#888',
    fontSize: 13,
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 16,
    marginTop: 2,
  },
  stars: {
    fontSize: 20,
    color: '#f5a623',
  },
  buttons: {
    marginTop: 30,
  },
});
