import { useState } from 'react';
import {
  View,
  Text,
  Switch,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Slider from '@react-native-community/slider';
import FormInput from './FormInput';
import MyButton from './MyButton';
import { validateTrip } from '../utils/validation';
import { formatDate } from '../utils/format';

export default function TripForm({ trip, onSubmit, submitText }) {
  // if we get a trip it means we are editing
  const [title, setTitle] = useState(trip ? trip.title : '');
  const [place, setPlace] = useState(trip ? trip.place : '');
  const [description, setDescription] = useState(trip ? trip.description || '' : '');
  const [date, setDate] = useState(trip && trip.date ? new Date(trip.date) : new Date());
  const [rating, setRating] = useState(trip ? Number(trip.rating) || 3 : 3);
  const [favorite, setFavorite] = useState(trip ? Boolean(trip.favorite) : false);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit() {
    const values = { title, place, description, date, rating };
    const validationErrors = validateTrip(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSaving(true);
    setServerError('');
    try {
      await onSubmit({
        title: title.trim(),
        place: place.trim(),
        description: description.trim(),
        date: date.toISOString(),
        rating: rating,
        favorite: favorite,
      });
    } catch (err) {
      setServerError(err.message);
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <FormInput
          label="Title *"
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. Weekend in Rome"
          error={errors.title}
        />

        <FormInput
          label="Place *"
          value={place}
          onChangeText={setPlace}
          placeholder="City, Country"
          error={errors.place}
        />

        <FormInput
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="What did you do there?"
          multiline
          numberOfLines={4}
          style={styles.textArea}
          error={errors.description}
        />

        <Text style={styles.label}>Date of the trip</Text>
        <Pressable style={styles.dateButton} onPress={() => setShowDatePicker(true)}>
          <Text style={styles.dateText}>{formatDate(date)}</Text>
        </Pressable>
        {errors.date ? <Text style={styles.error}>{errors.date}</Text> : null}
        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            maximumDate={new Date()}
            onValueChange={(event, selectedDate) => {
              setShowDatePicker(false);
              if (selectedDate) {
                setDate(selectedDate);
              }
            }}
            onDismiss={() => setShowDatePicker(false)}
          />
        )}

        <Text style={styles.label}>Rating: {rating} / 5</Text>
        <Slider
          minimumValue={1}
          maximumValue={5}
          step={1}
          value={rating}
          onValueChange={(value) => setRating(Math.round(value))}
          minimumTrackTintColor="#1e6fd9"
        />
        {errors.rating ? <Text style={styles.error}>{errors.rating}</Text> : null}

        <View style={styles.switchRow}>
          <Text style={styles.label}>Favorite trip</Text>
          <Switch value={favorite} onValueChange={setFavorite} />
        </View>

        {serverError ? <Text style={styles.serverError}>{serverError}</Text> : null}

        <MyButton title={saving ? 'Saving...' : submitText} onPress={handleSubmit} disabled={saving} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  label: {
    fontSize: 14,
    marginBottom: 4,
    marginTop: 6,
    color: '#333',
  },
  textArea: {
    height: 90,
    textAlignVertical: 'top',
  },
  dateButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 12,
    backgroundColor: 'white',
    marginBottom: 6,
  },
  dateText: {
    fontSize: 16,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  error: {
    color: 'red',
    fontSize: 13,
  },
  serverError: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 8,
  },
});
