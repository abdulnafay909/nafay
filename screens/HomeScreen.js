import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Button, ActivityIndicator, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/store';
import useNetworkStatus from '../hooks/useNetworkStatus';

export default function HomeScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const isOnline = useNetworkStatus();
  const dispatch = useDispatch();
  const userEmail = useSelector(state => state.auth.user?.email);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => setError('Failed to fetch users'))
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigation.replace('Login');
  };

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1, justifyContent: 'center' }} />;
  if (error) return <Text style={{ color: 'red', padding: 20, fontSize: 24 }}>{error}</Text>;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ marginBottom: 20, fontSize: 28, fontWeight: 'bold', color: isOnline ? 'green' : 'red' }}>
        {isOnline ? 'Online' : 'Offline'}
      </Text>
      <Text style={{ marginBottom: 20, fontSize: 24 }}>Logged in as: {userEmail}</Text>
      <Button title="Logout" onPress={handleLogout} />

      <FlatList
        data={users}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.userItem}
            onPress={() => navigation.navigate('Details', { user: item })}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.email}>{item.email}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  userItem: { padding: 20, borderBottomWidth: 1, borderColor: '#ccc' },
  name: { fontSize: 24, fontWeight: 'bold' },
  email: { fontSize: 20, color: 'gray' },
});
