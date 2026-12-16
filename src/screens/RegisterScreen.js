import { useState } from 'react';
import { Text, ScrollView, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import FormInput from '../components/FormInput';
import MyButton from '../components/MyButton';
import { validateRegister } from '../utils/validation';

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rePassword, setRePassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    const validationErrors = validateRegister({ name, email, password, rePassword });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);
    setServerError('');
    try {
      await register(name, email, password);
    } catch (err) {
      setServerError(err.message);
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <FormInput
          label="Name"
          value={name}
          onChangeText={setName}
          placeholder="Your name"
          error={errors.name}
        />
        <FormInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          error={errors.email}
        />
        <FormInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="At least 6 characters and 1 number"
          secureTextEntry
          error={errors.password}
        />
        <FormInput
          label="Repeat password"
          value={rePassword}
          onChangeText={setRePassword}
          placeholder="Repeat password"
          secureTextEntry
          error={errors.rePassword}
        />

        {serverError ? <Text style={styles.serverError}>{serverError}</Text> : null}

        <MyButton
          title={loading ? 'Creating account...' : 'Register'}
          onPress={handleRegister}
          disabled={loading}
        />

        <Text style={styles.link} onPress={() => navigation.goBack()}>
          Already have an account? Login
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f4f7',
  },
  container: {
    padding: 20,
  },
  serverError: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 8,
  },
  link: {
    color: '#1e6fd9',
    textAlign: 'center',
    marginTop: 15,
  },
});
