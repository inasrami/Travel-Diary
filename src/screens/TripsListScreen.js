import { useCallback, useLayoutEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Pressable, RefreshControl, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { getTrips } from '../api/tripsApi';
import TripCard from '../components/TripCard';
import ErrorView from '../components/ErrorView';

export default function TripsListScreen({ navigation }) {
  const { user } = useAuth();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  // "+ Add" button in the header
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable onPress={() => navigation.navigate('AddTrip')}>
          <Text style={styles.addButton}>+ Add</Text>
        </Pressable>
      ),
    });
  }, [navigation]);

  async function loadTrips() {
    try {
      setError('');
      const data = await getTrips(user.id);
      // newest trips first
      data.sort((a, b) => new Date(b.date) - new Date(a.date));
      setTrips(data);
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  // load the trips every time the screen is opened (so we see new/edited trips)
  useFocusEffect(
    useCallback(() => {
      loadTrips();
    }, [])
  );

  function onRefresh() {
    setRefreshing(true);
    loadTrips();
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1e6fd9" />
        <Text>Loading trips...</Text>
      </View>
    );
  }

  if (error && trips.length === 0) {
    return (
      <ErrorView
        message={error}
        onRetry={() => {
          setLoading(true);
          loadTrips();
        }}
      />
    );
  }

  return (
    <View style={styles.screen}>
      {error ? <Text style={styles.errorBar}>{error}</Text> : null}
      <FlatList
        data={trips}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TripCard
            trip={item}
            onPress={() => navigation.navigate('TripDetails', { tripId: item.id, title: item.title })}
          />
        )}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>You don't have any trips yet.</Text>
            <Text style={styles.emptyText}>Press "+ Add" to add your first trip!</Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f4f7',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButton: {
    color: '#1e6fd9',
    fontSize: 17,
    fontWeight: 'bold',
  },
  errorBar: {
    backgroundColor: '#ffdddd',
    color: 'red',
    padding: 8,
    textAlign: 'center',
  },
  empty: {
    marginTop: 60,
    alignItems: 'center',
  },
  emptyText: {
    color: '#777',
    fontSize: 16,
    marginBottom: 4,
  },
});
