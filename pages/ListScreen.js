import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

const BASE_URL = 'http://10.1.15.171:8080/api/phonebooks';

export default function ListScreen({ navigation }) {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}`);
      const data = await res.json();
      setContacts(data);
    } catch (e) {
      Alert.alert('Error', 'Gagal mengambil data dari server');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchContacts();
    }, [])
  );

  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('Detail', { contact: item })}
    >
      <Text style={styles.number}>{index + 1}.</Text>
      <View style={styles.info}>
        <Text style={styles.name}>{item.firstName}</Text>
        <Text style={styles.phone}>{item.phoneNumber}</Text>
        <Text style={styles.phone}>{item.address}</Text>
      </View>
      <View style={[styles.badge, item.status === '1' ? styles.married : styles.single]}>
        <Text style={styles.badgeText}>{item.status === '1' ? 'M' : 'S'}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Phonebooks App</Text>
        <TouchableOpacity
          style={styles.tambah}
          onPress={() => navigation.navigate('Detail', { contact: null })}
        >
          <Text style={styles.tambahText}> + New</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#007bff" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={contacts}
          keyExtractor={(item) => item.idContact.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  tambah: {
    backgroundColor: '#007bff',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tambahText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginTop: 6,
    marginHorizontal: 10,
    borderRadius: 8,
    elevation: 2,
    marginBottom: 30,
  },
  number: {
    fontWeight: 'bold',
    fontSize: 16,
    width: 30,
    color: '#333',
  },
  info: {
    flex: 1,
    marginLeft: 8,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#222',
  },
  phone: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 30,
    paddingVertical: 10,
    // justifyContent: 'center',
    alignItems: 'center',
  },

  married: {
    backgroundColor: '#ff9500',
  },
  single: {
    backgroundColor: '#28a745',
  },
  badgeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});