# Travel Diary

A simple React Native (Expo) app where you can keep a diary of the places you have visited.

## How to run

1. Install the packages:
   ```bash
   npm install
   ```
2. Set up MockAPI (see below) and put your API URL in `src/api/config.js`.
3. Start the project:
   ```bash
   npx expo start
   ```
4. Scan the QR code with the Expo Go app.

## MockAPI setup

1. Create a free account and a new project on [mockapi.io](https://mockapi.io).
2. Create a resource **`users`** with fields: `name`, `email`, `password`, `createdAt` (all String).
3. Create a resource **`trips`** with fields: `userId`, `title`, `place`, `description`, `date` (String),
   `rating` (Number), `favorite` (Boolean), `latitude` (Number), `longitude` (Number).
4. Copy the API endpoint and paste it in `src/api/config.js`.
