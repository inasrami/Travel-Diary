# Travel Diary

A simple React Native (Expo) app where you can keep a diary of the places you have visited.

## 📱 Download APK

**APK link:** [Download Travel Diary APK](https://expo.dev/accounts/inasrami/projects/travel-diary/builds/fd3a57c1-0c57-4c31-bba2-b3248b91ac7a)

---

## How to install and run the project

### Requirements
- Node.js (LTS version)
- The **Expo Go** app on your phone (Android or iOS), or an Android emulator

### Steps
1. Clone the repository:
   ```bash
   git clone https://github.com/inasrami/Travel-Diary.git
   cd travel-diary
   ```
2. Install the packages:
   ```bash
   npm install
   ```
3. Set up the backend (MockAPI), see the section below, and put your API URL in `src/api/config.js`.
4. Start the project:
   ```bash
   npx expo start
   ```
5. Scan the QR code with Expo Go (Android) or with the Camera app (iOS).
   You can also press `a` to open it in an Android emulator.

### MockAPI setup
The app uses [mockapi.io](https://mockapi.io) as a simulated backend.

1. Create a free account and a new project on mockapi.io.
2. Create a resource called **`users`** with these fields:
   `name` (String), `email` (String), `password` (String), `createdAt` (String)
3. Create a resource called **`trips`** with these fields:
   `userId` (String), `title` (String), `place` (String), `description` (String), `date` (String),
   `rating` (Number), `favorite` (Boolean), `latitude` (Number), `longitude` (Number)
4. Copy your project API endpoint (it looks like `https://xxxxxxxx.mockapi.io/api/v1`)
   and paste it in `src/api/config.js`:
   ```js
   export const API_URL = 'https://xxxxxxxx.mockapi.io/api/v1';
   ```

### Build the APK
```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```
When the build is ready, EAS gives a link to the `.apk` file.

### Tech stack
- Expo / React Native
- React Navigation (Native Stack + Bottom Tabs)
- MockAPI (REST API) with `fetch`
- expo-secure-store (saving the session)
- expo-location (current location of the trip)
- @react-native-community/datetimepicker, @react-native-community/slider

---

# Functional Guide

## 1. Project Overview

**Application Name:** Travel Diary

**Application Category / Topic:** Travel

**Main Purpose:**
Travel Diary helps the user remember the places they have visited. The user can write down every trip
with a title, place, date, rating and a short description, and can save the exact location of the trip
using the phone GPS. All trips are kept on the server, so the user can see them every time they log in.

## 2. User Access & Permissions

### Guest (Not Authenticated)
- Available screens: **Login** and **Register**.
- A guest can only create an account or log in. All other screens are hidden.

### Authenticated User
- **Main sections / tabs:** "Trips" tab and "Profile" tab.
- **Details screens:** Trip Details (opened from the list).
- **Create / Edit / Delete actions:**
  - Create a new trip ("+ Add" button on the My Trips screen)
  - Edit a trip ("Edit" button on Trip Details)
  - Delete a trip ("Delete" button on Trip Details, with a confirmation)
  - Logout from the Profile tab

## 3. Authentication & Session Handling

### Authentication Flow
1. When the app starts, `AuthProvider` shows a loading spinner and reads the saved session from SecureStore.
2. If a saved session (token + user) is found, the user is set in the context and the main app is shown.
   If not, the Login screen is shown.
3. On **login**, the app gets the user by email from MockAPI and checks the password. On **register**, the
   app checks that the email is not used and creates a new user with a POST request. In both cases a
   token is generated, the session is saved in SecureStore and the app switches to the main screens.
4. On **logout**, the session is deleted from SecureStore, the user in the context becomes `null` and the
   app goes back to the Login screen.

### Session Persistence
- The session (token and user data, without the password) is stored with **expo-secure-store**
  (encrypted storage, not AsyncStorage).
- On app restart, the saved session is read in `useEffect` inside `AuthContext`. If it exists, the user
  is logged in automatically (auto-login).

## 4. Navigation Structure

### Root Navigation Logic
`AppNavigator` checks if there is a logged in user:
- no user → `AuthStack` (Login, Register)
- user → `MainTabs` (the main app)

Because the screens are rendered conditionally, a user without a session cannot open the internal screens.

### Main Navigation
Bottom Tab Navigator with 2 tabs:
- **Trips** – the trips stack
- **Profile** – user info, statistics and logout

### Nested Navigation
Yes. The "Trips" tab contains a **Native Stack Navigator** with these screens:
- My Trips (list)
- Trip Details (dynamic, gets `tripId` and `title`)
- Add Trip (form)
- Edit Trip (dynamic, gets `tripId`)

The Login/Register screens are in a separate Native Stack (`AuthStack`).
Total screens: 7 (Login, Register, My Trips, Trip Details, Add Trip, Edit Trip, Profile).

## 5. List → Details Flow

### List / Overview Screen
- Shows all trips of the logged in user (title, place, date, stars, ♥ for favorite), newest first.
- The user can tap a trip to open it, pull down to refresh the list, or press "+ Add" to create a trip.

### Details Screen
- Navigation is triggered by tapping a trip card:
  `navigation.navigate('TripDetails', { tripId: item.id, title: item.title })`
- Route params: `tripId` (used to load the trip from the API) and `title` (used for the header).

## 6. Data Source & Backend

### Backend Type
- Simulated backend – **MockAPI** (mockapi.io). The data is saved there, so it stays after restarting the app.

## 7. Data Operations (CRUD)

### Read (GET)
- `GET /trips?userId=...` – My Trips screen and Profile statistics
- `GET /trips/:id` – Trip Details and Edit Trip screens
- `GET /users?email=...` – login / register check

### Create (POST)
- The user fills the "Add Trip" form and presses "Add Trip" → `POST /trips`.
- Register creates a user → `POST /users`.

### Update / Delete (Mutation)
- **Update:** "Edit Trip" form → `PUT /trips/:id`
- **Delete:** "Delete" button on Trip Details (with confirm alert) → `DELETE /trips/:id`
- After the change the app goes back and the screens reload the data when they get focus
  (`useFocusEffect`), so the user always sees the updated list.

Every screen that loads data shows a **loading** spinner and an **error** message with a "Try again" button.

## 8. Forms & Validation

### Forms Used
- Login form
- Register form
- Trip form (used for Add Trip and Edit Trip)

### Validation Rules
Validation is done with custom functions in `src/utils/validation.js`.
- **Email:** required + must be a valid email format
- **Name:** required + at least 2 characters
- **Password (register):** required + at least 6 characters + must contain a number *(multiple rules)*
- **Repeat password:** required + must match the password
- **Trip title:** required + at least 3 characters + max 40 characters *(multiple rules)*
- **Place:** required
- **Description:** max 300 characters
- **Date:** cannot be in the future
- **Rating:** must be between 1 and 5

### Input types (other than text)
- **Slider** – rating from 1 to 5
- **DateTimePicker** – date of the trip
- **Switch** – mark trip as favorite

Forms use `KeyboardAvoidingView` + `ScrollView`, so the keyboard does not cover the inputs.
The app uses `SafeAreaProvider`/`SafeAreaView` and `expo-status-bar`.

## 9. Native Device Features

### Used Native Feature(s)
- **Location** (expo-location)

### Usage Description
- Used in the Add Trip / Edit Trip form – button "📍 Use my current location".
- The app asks for location permission, gets the current GPS coordinates and finds the city and country
  (reverse geocoding). The place field is filled automatically and the coordinates are saved with the trip.
- On the Trip Details screen the coordinates are shown and the "Open in Maps" button opens the exact
  place in Google Maps.

## 10. Typical User Flow
1. The user opens the app and registers a new account (or logs in).
2. The user sees the "My Trips" list (empty at the start) and presses "+ Add".
3. The user fills the form, uses the current location, picks a date, sets the rating and saves the trip.
4. The trip appears in the list. The user taps it to see the details and opens it in Maps.
5. The user edits the trip or deletes it.
6. The user checks the statistics in the Profile tab and logs out.

## 11. Error & Edge Case Handling
- **Authentication errors:** wrong email/password, already used email and network errors are shown in red
  above the button. Fields with invalid values show an error under the input.
- **Network or data errors:** if a request fails, the screen shows an error message and a "Try again"
  button. If saving fails, the error is shown in the form and the user can try again.
- **Empty or missing data:** if the user has no trips, the list shows a message how to add the first trip.
  If a trip was deleted, the details screen shows "This trip was not found". If there is no description
  or location, the details screen shows "No description." / "No location saved.".
- **Location:** if the permission is denied, the form shows "Location permission was denied".
