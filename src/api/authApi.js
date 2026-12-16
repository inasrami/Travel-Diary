import { API_URL } from './config';

// MockAPI returns 404 when a search finds nothing, so we treat it as empty list
async function findUsersByEmail(email) {
  const response = await fetch(`${API_URL}/users?email=${encodeURIComponent(email)}`);

  if (response.status === 404) {
    return [];
  }
  if (!response.ok) {
    throw new Error('Could not connect to the server. Please try again.');
  }

  const users = await response.json();
  // MockAPI search is "contains", so we check for exact match here
  return users.filter((u) => u.email.toLowerCase() === email.toLowerCase());
}

// remove the password before we keep the user in the app
function cleanUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  };
}

function makeToken(userId) {
  return 'token-' + userId + '-' + Date.now();
}

export async function login(email, password) {
  const users = await findUsersByEmail(email.trim());

  if (users.length === 0 || users[0].password !== password) {
    throw new Error('Wrong email or password');
  }

  return {
    token: makeToken(users[0].id),
    user: cleanUser(users[0]),
  };
}

export async function register(name, email, password) {
  const existing = await findUsersByEmail(email.trim());
  if (existing.length > 0) {
    throw new Error('This email is already registered');
  }

  const response = await fetch(`${API_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password,
      createdAt: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    throw new Error('Registration failed. Please try again.');
  }

  const newUser = await response.json();
  return {
    token: makeToken(newUser.id),
    user: cleanUser(newUser),
  };
}
