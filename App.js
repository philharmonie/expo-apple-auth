import * as AppleAuthentication from 'expo-apple-authentication';
import { View, StyleSheet, Text, Alert } from 'react-native';
import { useEffect, useState } from 'react';

export default function App() {
  const [isAvailable, setIsAvailable] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    checkAvailability();
  }, []);

  const checkAvailability = async () => {
    try {
      const available = await AppleAuthentication.isAvailableAsync();
      console.log('Apple Authentication available:', available);
      setIsAvailable(available);
    } catch (error) {
      console.log('Error checking availability:', error);
    }
  };

  const handleSignIn = async () => {
    console.log('Sign in button pressed');
    setIsLoading(true);
    
    try {
      console.log('About to call signInAsync...');
      
      // Add a timeout to demonstrate that signInAsync doesn't resolve
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => {
          reject(new Error('Timeout: signInAsync did not resolve within 30 seconds'));
        }, 30000);
      });

      const signInPromise = AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      console.log('Waiting for signInAsync to resolve...');
      
      const credential = await Promise.race([signInPromise, timeoutPromise]);
      
      console.log('signInAsync resolved with credential:', credential);
      Alert.alert('Success', 'Signed in successfully!');
      
    } catch (e) {
      console.log('Error in signInAsync:', e);
      
      if (e.code === 'ERR_REQUEST_CANCELED') {
        console.log('User canceled the sign-in flow');
        Alert.alert('Canceled', 'User canceled the sign-in flow');
      } else if (e.message && e.message.includes('Timeout')) {
        console.log('signInAsync timed out - this demonstrates the issue');
        Alert.alert('Timeout', 'signInAsync did not resolve within 30 seconds');
      } else {
        console.log('Other error:', e);
        Alert.alert('Error', `Sign in failed: ${e.message || e.code || 'Unknown error'}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAvailable) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Apple Authentication is not available on this device</Text>
        <Text style={styles.subtext}>This component only works on iOS devices</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Apple Authentication Test</Text>
      <Text style={styles.subtitle}>Minimal reproduction case for GitHub issue</Text>
      
      {isLoading && (
        <Text style={styles.loadingText}>
          Waiting for signInAsync to resolve... (check console for logs)
        </Text>
      )}
      
      <AppleAuthentication.AppleAuthenticationButton
        buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
        buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
        cornerRadius={5}
        style={styles.button}
        onPress={handleSignIn}
      />
      
      <Text style={styles.instructions}>
        Press the button above to test Apple Sign In.{'\n'}
        Check the console for debug logs.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  text: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#007AFF',
    marginBottom: 20,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  button: {
    width: 200,
    height: 44,
    marginBottom: 20,
  },
  instructions: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    maxWidth: 280,
  },
});
