import React from 'react';
import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useUI } from '../store/useUI';

export function GreetingHeader() {
  const openNotifs = useUI((s) => s.openNotifications);
  const toggleMenu = useUI((s) => s.toggleMenu);
  return (
    <View style={styles.container}>
      <View style={styles.rowBetween}>
        <View style={styles.row}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/100?img=12' }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.hello}>Hello,</Text>
            <Text style={styles.name}>Rohit Sengar</Text>
          </View>
        </View>
        <View style={styles.row}>
          <TouchableOpacity style={styles.iconBtn} onPress={openNotifs}>
            <Ionicons name="notifications-outline" size={20} color="#111827" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={toggleMenu}>
            <Ionicons name="menu-outline" size={22} color="#111827" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchWrap}>
        <Ionicons name="search" size={18} color="#9ca3af" style={{ marginRight: 8 }} />
        <TextInput
          placeholder="Search for brand"
          placeholderTextColor="#9ca3af"
          style={styles.input}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 12 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  hello: { color: '#6b7280', fontSize: 12 },
  name: { color: '#111827', fontSize: 16, fontWeight: '800' },
  iconBtn: { backgroundColor: '#f3f4f6', borderRadius: 10, padding: 8, marginLeft: 8, borderWidth: 1, borderColor: '#e5e7eb' },
  searchWrap: { flexDirection: 'row', alignItems: 'center', marginTop: 12, backgroundColor: '#f3f4f6', borderRadius: 12, paddingHorizontal: 12, height: 44, borderWidth: 1, borderColor: '#e5e7eb' },
  input: { flex: 1, color: '#111827' },
});
