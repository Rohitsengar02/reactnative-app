import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useUI } from '../store/useUI';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

export function LeftMenuOverlay() {
  const open = useUI((s) => s.menuOpen);
  const close = useUI((s) => s.closeMenu);
  const nav = useNavigation<any>();
  const slide = useRef(new Animated.Value(-width)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) {
      setVisible(true);
      Animated.parallel([
        Animated.timing(slide, { toValue: 0, duration: 260, useNativeDriver: true }),
        Animated.timing(fade, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slide, { toValue: -width, duration: 220, useNativeDriver: true }),
        Animated.timing(fade, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start(({ finished }) => {
        if (finished) setVisible(false);
      });
    }
  }, [open, slide, fade]);

  if (!visible) return null;

  const Link = ({ icon, label, to }: { icon: keyof typeof Ionicons.glyphMap; label: string; to?: string }) => (
    <TouchableOpacity
      style={styles.link}
      onPress={() => {
        if (to) nav.navigate(to);
        close();
      }}
    >
      <Ionicons name={icon} size={18} color="#111827" />
      <Text style={styles.linkText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <Pressable style={StyleSheet.absoluteFill} onPress={close}>
        <Animated.View style={[styles.backdrop, { opacity: fade }]} />
      </Pressable>
      <Animated.View style={[styles.panel, { transform: [{ translateX: slide }] }]}> 
        <View style={styles.header}>
          <Text style={styles.title}>Menu</Text>
          <TouchableOpacity onPress={close}>
            <Ionicons name="close" size={22} color="#111827" />
          </TouchableOpacity>
        </View>
        <View style={{ height: 8 }} />
        <Link icon="home-outline" label="Home" to="Home" />
        <Link icon="bag-outline" label="Shop" to="Shop" />
        <Link icon="grid-outline" label="Categories" to="Categories" />
        <Link icon="heart-outline" label="Wishlist" to="Wishlist" />
        <Link icon="receipt-outline" label="Orders" to="Orders" />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.25)' },
  panel: { position: 'absolute', top: 0, left: 0, bottom: 0, width: Math.min(width * 0.8, 300), backgroundColor: '#ffffff', paddingHorizontal: 16, paddingTop: 48, borderRightWidth: 1, borderRightColor: '#e5e7eb', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 6 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  title: { fontWeight: '800', color: '#111827', fontSize: 18 },
  link: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  linkText: { color: '#111827', fontWeight: '600' },
});
