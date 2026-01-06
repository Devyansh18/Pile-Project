import {
  View,
  Text,
  ScrollView,
  TextInput,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  ActivityIndicator,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
// import styles from './styles';
import { useNavigation } from '@react-navigation/native';
import styles from './styles';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { useLoginMutation } from '../../redux/api/apiSlice';
import { useDispatch } from 'react-redux';
// import { setToken } from '../../redux/slices/authSlice';
import { useLoginMutation } from '../../redux/api/authApi';
import { setLoginSuccess } from '../../redux/slices/authSlice';

const { width, height } = Dimensions.get('window');

const Login = ({}) => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [login, { isLoading }] = useLoginMutation();

const handleLogin = async () => {
  if (!email.trim() || !password.trim()) {
    Alert.alert('Please enter email and password');
    return;
  }

  try {
    const res = await login({ email, password }).unwrap();
    if (!res?.data?.token) {
      Alert.alert('Invalid email or password');
      return;
    }
    dispatch(setLoginSuccess(res.data?.token));
    navigation.replace('MainTabs');
  } catch (error) {
    Alert.alert('Login failed');
    console.log('Login error:', error);
  }
};



  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.topSection}>
          <Text style={{ fontSize: 50 }}>Plie</Text>
          <Image
            source={require('../../assets/PlieIcon.png')}
            style={{ width: 40, height: 40, marginBottom: 20 }}
          />
        </View>
        <View style={styles.bottomSection}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="email@email.com"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter password"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              autoCapitalize="none"
            />
          </View>
          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              alignSelf: 'flex-end',
              backgroundColor: '#21D393',
              paddingVertical: 10,
              paddingHorizontal: 20,
              borderRadius: 4,
              marginVertical: 20,
            }}
            onPress={handleLogin}
             disabled={!email || !password || isLoading}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Text
                style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '500' }}
              >
                Sign In
              </Text>
            )}
          </TouchableOpacity>
          <Text style={{ alignSelf: 'flex-end' }}>
            Not a member?{' '}
            <Text style={{ textDecorationLine: 'underline' }}>
              Sign Up Here
            </Text>
          </Text>

          <View
            style={{
              marginTop: 40,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View
              style={{
                borderBottomWidth: 1,
                borderColor: '#4F4F4F',
                width: '35%',
              }}
            />
            <Text style={{ fontSize: 12, fontWeight: '400', color: '#4F4F4F' }}>
              or Sign In with:
            </Text>
            <View
              style={{
                borderBottomWidth: 1,
                borderColor: '#4F4F4F',
                width: '35%',
              }}
            />
          </View>
        </View>
        {/* <Text>Email</Text> */}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Login;
