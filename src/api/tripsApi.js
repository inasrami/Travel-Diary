import { API_URL } from './config';

async function checkResponse(response) {
  if (!response.ok) {
    throw new Error('Server error (' + response.status + '). Please try again.');
  }
  return response.json();
}

export async function getTrips(userId) {
  const response = await fetch(`${API_URL}/trips?userId=${userId}`);

  // MockAPI gives 404 if the user has no trips yet
  if (response.status === 404) {
    return [];
  }

  const trips = await checkResponse(response);
  // filter again because MockAPI search is not exact ("1" also matches "12")
  return trips.filter((t) => String(t.userId) === String(userId));
}

export async function getTripById(id) {
  const response = await fetch(`${API_URL}/trips/${id}`);
  if (response.status === 404) {
    throw new Error('This trip was not found. Maybe it was deleted.');
  }
  return checkResponse(response);
}
