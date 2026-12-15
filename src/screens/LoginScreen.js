import { View, Text, Button, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Travel Diary</Text>
      <View style={styles.buttons}>
        <Button title="Login (test)" onPress={login} />
      </View>
      <Text style={styles.link} onPress={() => navigation.navigate('Register')}>
        Don't have an account? Register
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1e6fd9',
    marginBottom: 30,
  },
  buttons: {
    marginBottom: 15,
  },
  link: {
    color: '#1e6fd9',
    textAlign: 'center',
  },
});
