import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../store/useStore';

export type ProductLike = { id: string; title: string; price: number; image?: string };

export function ProductCard({ item, compact = false }: { item: ProductLike; compact?: boolean }) {
  const addToCart = useStore((s) => s.addToCart);
  const fav = useStore((s) => s.wishlist.includes(item.id));
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const nav = useNavigation<any>();

  const mount = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(mount, {
      toValue: 1,
      duration: 320,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [mount]);

  return (
    <Animated.View
      style={{
        transform: [
          { translateY: mount.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) },
          { scale },
        ],
        opacity: mount,
      }}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPressIn={() => {
          Animated.spring(scale, { toValue: 0.98, useNativeDriver: true, friction: 7, tension: 120 }).start();
        }}
        onPressOut={() => {
          Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 7, tension: 120 }).start();
        }}
        onPress={() => nav.navigate('ProductDetail', { product: item })}
        style={[styles.card, compact && styles.cardCompact]}
      >
        <View style={styles.thumbWrap}>
          <Image source={{ uri: item.image }} style={styles.thumb} />
          <TouchableOpacity style={styles.heart} onPress={() => toggleWishlist(item.id)}>
            <Ionicons name={fav ? 'heart' : 'heart-outline'} size={16} color={fav ? '#ef4444' : '#f43f5e'} />
          </TouchableOpacity>
        </View>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <View style={styles.rowBetween}>
          <Text style={styles.price}>₹{Number(item.price).toFixed(2)}</Text>
          <View />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 0, borderColor: 'transparent', padding: 10, width: 160 },
  cardCompact: { width: '100%' },
  thumbWrap: { position: 'relative' },
  thumb: { width: '100%', aspectRatio: 1, borderRadius: 16, backgroundColor: '#eaf2ec' },
  heart: { position: 'absolute', top: 8, right: 8, backgroundColor: '#ffffff', borderRadius: 999, padding: 6, borderWidth: 1, borderColor: '#e5e7eb' },
  title: { color: '#111827', marginTop: 8, fontWeight: '700' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  price: { color: '#7c3aed', fontWeight: '800' },
  cartBtn: { display: 'none' as any },
});
