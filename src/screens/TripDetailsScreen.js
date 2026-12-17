import { useCallback, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, Alert, Linking, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getTripById, deleteTrip } from '../api/tripsApi';
import MyButton from '../components/MyButton';
import ErrorView from '../components/ErrorView';
import { formatDate, stars } from '../utils/format';

export default function TripDetailsScreen({ route, navigation }) {
  // the id comes from the list screen
  const { tripId } = route.params;
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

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

  function confirmDelete() {
    Alert.alert('Delete trip', 'Are you sure you want to delete "' + trip.title + '"?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: handleDelete },
    ]);
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      await deleteTrip(tripId);
      navigation.goBack();
    } catch (err) {
      setDeleting(false);
      Alert.alert('Error', err.message);
    }
  }

  function openMap() {
    const url = `https://www.google.com/maps/search/?api=1&query=${trip.latitude},${trip.longitude}`;
    Linking.openURL(url);
  }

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

  const hasLocation = trip.latitude != null && trip.longitude != null;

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

      <Text style={styles.label}>Location</Text>
      {hasLocation ? (
        <View>
          <Text style={styles.value}>
            {Number(trip.latitude).toFixed(4)}, {Number(trip.longitude).toFixed(4)}
          </Text>
          <MyButton title="Open in Maps" onPress={openMap} color="#27ae60" />
        </View>
      ) : (
        <Text style={styles.value}>No location saved.</Text>
      )}

      <View style={styles.buttons}>
        <MyButton title="Edit" onPress={() => navigation.navigate('EditTrip', { tripId: trip.id })} />
        <MyButton
          title={deleting ? 'Deleting...' : 'Delete'}
          onPress={confirmDelete}
          color="#d9534f"
          disabled={deleting}
        />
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
