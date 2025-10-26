import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DetailsScreen({ route }) {
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.item}>Name: {user.name}</Text>
      <Text style={styles.item}>Email: {user.email}</Text>
      <Text style={styles.item}>Username: {user.username}</Text>
      <Text style={styles.item}>Phone: {user.phone}</Text>
      <Text style={styles.item}>Website: {user.website}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30 },
  item: { fontSize: 24, marginBottom: 15 },
});
