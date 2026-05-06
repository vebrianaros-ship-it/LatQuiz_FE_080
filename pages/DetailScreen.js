import React, { useState } from 'react';
import {
  View, Text, SafeAreaView, StyleSheet, TextInput,
  TouchableOpacity, Alert, ScrollView, ActivityIndicator
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const BASE_URL = 'http://10.1.15.171:8080/api/phonebooks';

export default function DetailScreen({ route, navigation }) {
  const phonebook = route.params?.contact || null;
  const isEdit = phonebook !== null;
  const [firstName, setFirstName] = useState(phonebook?.firstName || '');
  const [lastName, setLastName] = useState(phonebook?.lastName || '');
  const [birthDate, setBirthDate] = useState(phonebook?.birthDate || '');
  const [phoneNumber, setPhoneNumber] = useState(phonebook?.phoneNumber || '');
  const [status, setStatus] = useState(phonebook?.status || '');
  const [address, setAddress] = useState(phonebook?.address || '');

  const handleCreate = async () => {
    if (!firstName.trim()) {
      Alert.alert('Validasi', 'First Name harus diisi!');
      return;
    }

    if (!lastName.trim()) {
      Alert.alert('Validasi', 'Last Name harus diisi!');
      return;
    }

    if (!phoneNumber.trim()) {
      Alert.alert('Validasi', 'Phone Number harus diisi!');
      return;
    }

    if (!/^\d+$/.test(phoneNumber)) {
      Alert.alert('Validasi', 'Phone Number harus berupa angka!');
      return;
    }

    if (status !== '1' && status !== '2') {
      Alert.alert('Validasi', 'Status harus diisi dengan "1" (Married) atau "2" (Single)!');
      return;
    }

    if (birthDate && !/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) {
      Alert.alert('Validasi', 'Birth Date harus dalam format YYYY-MM-DD!');
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, birthDate, phoneNumber, status, address }),
      });
      if (res.ok) {
        Alert.alert('Sukses', 'Data Buku Telepon berhasil ditambahkan!');
        navigation.goBack();
      } else {
        Alert.alert('Error', 'Gagal menambahkan data');
      }
    } catch (e) {
      Alert.alert('Error', 'Tidak dapat terhubung ke server');
    }
  };

const handleUpdate = async () => {
    if (!firstName.trim()) {
        Alert.alert('Validasi', 'First Name harus diisi!');
        return;
    }

    if (!lastName.trim()) {
        Alert.alert('Validasi', 'Last Name harus diisi!');
        return;
    }

    if (!phoneNumber.trim()) {
        Alert.alert('Validasi', 'Phone Number harus diisi!');
        return;
    }

    if (!/^\d+$/.test(phoneNumber)) {
      Alert.alert('Validasi', 'Phone Number harus berupa angka!');
      return;
    }

    if (status !== '1' && status !== '2') {
      Alert.alert('Validasi', 'Status harus diisi dengan "1" (Married) atau "2" (Single)!');
      return;
    }

    if (birthDate && !/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) {
      Alert.alert('Validasi', 'Birth Date harus dalam format YYYY-MM-DD!');
      return;
    }
    
    try {
        console.log('Updating ID:', phonebook.idContact);  
        console.log('URL:', `${BASE_URL}/${phonebook.idContact}`); 
        console.log('Data:', { firstName, lastName, birthDate, phoneNumber, status, address }); 

        const res = await fetch(`${BASE_URL}/${phonebook.idContact}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, birthDate, phoneNumber, status, address }),
        });
        
        console.log('Response status:', res.status); 
        
        if (res.ok) {
        Alert.alert('Sukses', 'Data Buku Telepon berhasil diupdate!');
        navigation.goBack();
        } else {
        const errorText = await res.text();
        console.log('Error response:', errorText); 
        Alert.alert('Error', `Gagal mengupdate data: ${res.status}`);
        }
    } catch (e) {
        console.log('Catch error:', e); 
        Alert.alert('Error', 'Tidak dapat terhubung ke server');
    }
};

const handleDelete = async () => {
    const konfirmasi = window.confirm(`Yakin ingin menghapus ${phonebook.firstName}?`);
    if (!konfirmasi) return;

    try {
        const response = await fetch(`${BASE_URL}/${phonebook.idContact}`, { method: 'DELETE' });
        console.log('Response status:', response.status);
        if (response.ok) {
            window.alert('Kontak berhasil dihapus');
            navigation.goBack();
        } else {
            window.alert(`Gagal hapus, status: ${response.status}`);
        }
    } catch (error) {
        console.error('Error:', error.message);
        window.alert('Error: ' + error.message);
    }
};
  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.kembali}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.label}>First Name</Text>
        <TextInput
          style={styles.input}
          value={firstName}
          onChangeText={setFirstName}
          placeholder="First Name"
        />

        <Text style={styles.label}>Last Name</Text>
        <TextInput
          style={styles.input}
          value={lastName}
          onChangeText={setLastName}
          placeholder="Last Name"
        />

        <Text style={styles.label}>Birth Date</Text>
        <TextInput
          style={styles.input}
          value={birthDate}
          onChangeText={setBirthDate}
          placeholder="YYYY-MM-DD"
        />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          value={phoneNumber}
          onChangeText={(val) => setPhoneNumber(val.replace(/[^0-9]/g, ''))}
          placeholder="Phone Number"
          keyboardType="numeric"
        />

        <Text style={styles.label}>Status</Text>
        <TextInput
          style={styles.input}
          value={status}
          onChangeText={(val) => setStatus(val.replace(/[^12]/g, ''))}
          placeholder="1 = Married, 2 = Single"
          keyboardType="numeric"
          maxLength={1}
        />

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={styles.input}
          value={address}
          onChangeText={setAddress}
          placeholder="Address"
        />

        {!isEdit ? (
          <TouchableOpacity style={styles.tambah} onPress={handleCreate}>
            <Text style={styles.btnText}>+ Add Data</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.edit} onPress={handleUpdate}>
              <Text style={styles.btnText}>Update</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.hapus} onPress={handleDelete}>
              <Text style={styles.btnText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    paddingTop: 50,
  },

  kembali: {
    marginHorizontal: 16,
    marginBottom: 16,
    alignSelf: 'flex-start',
    backgroundColor: '#e5e7eb',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },

  backText: {
    color: '#111827',
    fontWeight: '600',
    fontSize: 14,
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    padding: 22,
    borderRadius: 20,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,

    elevation: 4,
    marginBottom: 30,
  },

  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 8,
    marginTop: 14,
  },

  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    backgroundColor: '#f9fafb',
    color: '#111827',
  },

  tambah: {
    backgroundColor: '#2563eb',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 28,
  },

  actionRow: {
    flexDirection: 'row',
    marginTop: 28,
    gap: 12,
  },

  edit: {
    flex: 1,
    backgroundColor: '#f59e0b',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  hapus: {
    flex: 1,
    backgroundColor: '#ef4444',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  btnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});