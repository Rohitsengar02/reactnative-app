import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export const CartSidebar = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Cart</Text>
        <Ionicons name="cart" color="#f3f4f6" size={20} />
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {Array.from({ length: 4 }).map((_, i) => (
          <View key={i} style={styles.item}>
            <View style={styles.thumb} />
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>Product {i + 1}</Text>
              <Text style={styles.muted}>Qty 1 • ₹999</Text>
            </View>
            <TouchableOpacity>
              <Ionicons name="trash" size={18} color="#ef4444" />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
      <View style={styles.footer}>
        <View style={styles.rowBetween}>
          <Text style={styles.muted}>Subtotal</Text>
          <Text style={styles.value}>₹3,996</Text>
        </View>
        <TouchableOpacity style={styles.checkoutBtn}>
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b0b0e', padding: 16 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  title: { color: '#f3f4f6', fontWeight: '700', fontSize: 18 },
  item: { flexDirection: 'row', gap: 12, alignItems: 'center', padding: 12, backgroundColor: '#111216', borderRadius: 12, borderWidth: 1, borderColor: '#1f2430', marginBottom: 10 },
  thumb: { width: 44, height: 44, backgroundColor: '#1f2430', borderRadius: 8 },
  itemTitle: { color: '#e5e7eb', fontWeight: '600' },
  muted: { color: '#9ca3af' },
  footer: { paddingTop: 12, borderTopWidth: 1, borderTopColor: '#1f2430' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  value: { color: '#f3f4f6', fontWeight: '700' },
  checkoutBtn: { backgroundColor: '#7c3aed', paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  checkoutText: { color: 'white', fontWeight: '700' },
});
