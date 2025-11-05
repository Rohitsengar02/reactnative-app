import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useUI } from '../store/useUI';

const demoNotifs = [
  { id: 'n1', title: 'Order Shipped', body: 'Your order #1234 is on the way.' },
  { id: 'n2', title: 'New Offer', body: 'Flat 30% off on featured items.' },
  { id: 'n3', title: 'Wishlist Price Drop', body: 'A wishlist item has dropped in price.' },
];

export function NotificationsPopup() {
  const open = useUI((s) => s.notificationsOpen);
  const close = useUI((s) => s.closeNotifications);
  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.95)).current;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) {
      setVisible(true);
      Animated.parallel([
        Animated.timing(fade, { toValue: 1, duration: 180, useNativeDriver: true }),
        Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 8 }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(fade, { toValue: 0, duration: 160, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 0.95, duration: 160, useNativeDriver: true }),
      ]).start(({ finished }) => finished && setVisible(false));
    }
  }, [open, fade, scale]);

  if (!visible) return null;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <Pressable style={StyleSheet.absoluteFill} onPress={close}>
        <Animated.View style={[styles.backdrop, { opacity: fade }]} />
      </Pressable>
      <Animated.View style={[styles.card, { opacity: fade, transform: [{ scale }] }]}>
        <View style={styles.header}>
          <Text style={styles.title}>Notifications</Text>
          <Ionicons name="notifications" size={16} color="#111827" />
        </View>
        {demoNotifs.map((n) => (
          <View key={n.id} style={styles.notif}>
            <View style={styles.bullet} />
            <View style={{ flex: 1 }}>
              <Text style={styles.nTitle}>{n.title}</Text>
              <Text style={styles.nBody}>{n.body}</Text>
            </View>
          </View>
        ))}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.25)' },
  card: { position: 'absolute', right: 16, top: 96, width: 300, backgroundColor: '#ffffff', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#e5e7eb', shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: 0, height: 8 }, elevation: 8 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  title: { fontWeight: '800', color: '#111827' },
  notif: { flexDirection: 'row', gap: 10, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  bullet: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#7c3aed', marginTop: 6 },
  nTitle: { color: '#111827', fontWeight: '700' },
  nBody: { color: '#6b7280' },
});
