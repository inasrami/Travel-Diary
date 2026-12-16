import { useCallback, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { getTrips } from '../api/tripsApi';
import MyButton from '../components/MyButton';
import { formatDate } from '../utils/format';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      getTrips(user.id)
        .then((trips) => {
          const favorites = trips.filter((t) => t.favorite).length;
          let average = 0;
          if (trips.length > 0) {
            const sum = trips.reduce((total, t) => total + Number(t.rating), 0);
            average = sum / trips.length;
          }
          setStats({ total: trips.length, favorites: favorites, average: average.toFixed(1) });
          setError('');
        })
        .catch((err) => setError(err.message));
    }, [user.id])
  );

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
      </View>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.email}>{user.email}</Text>
      {user.createdAt ? <Text style={styles.small}>Member since {formatDate(user.createdAt)}</Text> : null}

      <View style={styles.statsBox}>
        <Text style={styles.statsTitle}>My statistics</Text>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {!stats && !error ? <ActivityIndicator color="#1e6fd9" /> : null}
        {stats ? (
          <View>
            <Text style={styles.stat}>Trips: {stats.total}</Text>
            <Text style={styles.stat}>Favorite trips: {stats.favorites}</Text>
            <Text style={styles.stat}>Average rating: {stats.average}</Text>
          </View>
        ) : null}
      </View>

      <MyButton title="Logout" onPress={logout} color="#d9534f" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f2f4f7',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1e6fd9',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  avatarText: {
    color: 'white',
    fontSize: 36,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  email: {
    textAlign: 'center',
    color: '#555',
  },
  small: {
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
    marginTop: 4,
  },
  statsBox: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginVertical: 25,
    borderWidth: 1,
    borderColor: '#e2e2e2',
  },
  statsTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },
  stat: {
    fontSize: 15,
    marginBottom: 4,
  },
  error: {
    color: 'red',
  },
});
