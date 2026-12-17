import { useAuth } from '../context/AuthContext';
import { createTrip } from '../api/tripsApi';
import TripForm from '../components/TripForm';

export default function AddTripScreen({ navigation }) {
  const { user } = useAuth();

  async function handleCreate(values) {
    await createTrip({ ...values, userId: user.id });
    navigation.goBack();
  }

  return <TripForm onSubmit={handleCreate} submitText="Add Trip" />;
}
