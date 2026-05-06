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
    backgroundColor: '#f2f4f7',
    paddingTop: 50,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },

  tambah: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    elevation: 2,
  },

  tambahText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 14,
    padding: 16,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,

    elevation: 3,
  },

  number: {
    fontSize: 16,
    fontWeight: '700',
    color: '#6b7280',
    marginRight: 12,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },

  phone: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 2,
  },

  badge: {
    width: 72,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
},

  married: {
    backgroundColor: '#f59e0b',
  },

  single: {
    backgroundColor: '#10b981',
  },

  badgeText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});