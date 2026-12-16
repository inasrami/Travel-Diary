import { Pressable, View, Text, StyleSheet } from 'react-native';
import { formatDate, stars } from '../utils/format';

export default function TripCard({ trip, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.row}>
        <Text style={styles.title}>{trip.title}</Text>
        {trip.favorite ? <Text style={styles.heart}>♥</Text> : null}
      </View>
      <Text style={styles.place}>{trip.place}</Text>
      <View style={styles.row}>
        <Text style={styles.date}>{formatDate(trip.date)}</Text>
        <Text style={styles.stars}>{stars(trip.rating)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 14,
    marginHorizontal: 12,
    marginTop: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e2e2',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    flexShrink: 1,
  },
  heart: {
    color: 'red',
    fontSize: 18,
  },
  place: {
    color: '#555',
    marginVertical: 4,
  },
  date: {
    color: '#888',
  },
  stars: {
    color: '#f5a623',
    fontSize: 16,
  },
});
