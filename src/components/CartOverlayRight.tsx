import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Pressable, StyleSheet, Text, View, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useUI } from '../store/useUI';
import { useStore } from '../store/useStore';
import { Ionicons } from '@expo/vector-icons';
import { featuredProducts, gridProducts } from '../data/homeDemo';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

export function CartOverlayRight() {
  const open = useUI((s) => s.cartOpen);
  const close = useUI((s) => s.closeCart);
  const nav = useNavigation<any>();
  const slide = useRef(new Animated.Value(width)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const [visible, setVisible] = useState(false);

  const cart = useStore((s) => s.cart);
  const products = useStore((s) => s.products);
  const clearCart = useStore((s) => s.clearCart);

  const fallbackCatalog = [...featuredProducts, ...gridProducts].map(p => ({ id: p.id, title: p.title, price: p.price, image: p.image }));
  const enriched = cart.map((ci) => {
    const prod = products.find((p) => p.id === ci.productId) || fallbackCatalog.find(p => p.id === ci.productId);
    return { ...ci, product: prod };
  });
  const subtotal = enriched.reduce((sum, it) => sum + (it.product?.price || 0) * it.qty, 0);

  useEffect(() => {
    if (open) {
      setVisible(true);
      Animated.parallel([
        Animated.timing(slide, { toValue: 0, duration: 260, useNativeDriver: true }),
        Animated.timing(fade, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slide, { toValue: width, duration: 220, useNativeDriver: true }),
        Animated.timing(fade, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start(({ finished }) => finished && setVisible(false));
    }
  }, [open, slide, fade]);

  if (!visible) return null;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <Pressable style={StyleSheet.absoluteFill} onPress={close}>
        <Animated.View style={[styles.backdrop, { opacity: fade }]} />
      </Pressable>
      <Animated.View style={[styles.panel, { transform: [{ translateX: slide }] }]}> 
        <View style={styles.header}>
          <Text style={styles.title}>Your Cart</Text>
          <TouchableOpacity onPress={close}>
            <Ionicons name="close" size={22} color="#111827" />
          </TouchableOpacity>
        </View>
        <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
          {enriched.length === 0 && (
            <Text style={styles.empty}>Your cart is empty</Text>
          )}
          {enriched.map((it) => (
            <View key={it.productId} style={styles.item}>
              {it.product?.image ? (
                <Image source={{ uri: it.product.image }} style={styles.thumbImg} />
              ) : (
                <View style={styles.thumb} />
              )}
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle} numberOfLines={1}>{it.product?.title}</Text>
                <Text style={styles.muted}>Qty {it.qty} • ₹{it.product?.price}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
        <View style={styles.footer}>
          <View style={styles.rowBetween}>
            <Text style={styles.muted}>Subtotal</Text>
            <Text style={styles.value}>₹{subtotal}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TouchableOpacity style={styles.secondary} onPress={clearCart}>
              <Text style={styles.secondaryText}>Clear</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.checkoutBtn} onPress={() => { close(); nav.navigate('CheckoutSummary'); }}>
              <Text style={styles.checkoutText}>Checkout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.25)' },
  panel: { position: 'absolute', top: 8, right: 0, bottom: 8, width: Math.min(width * 0.85, 360), backgroundColor: '#ffffff', paddingHorizontal: 16, paddingTop: 24, borderLeftWidth: 1, borderLeftColor: '#e5e7eb', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 5, borderTopLeftRadius: 12, borderBottomLeftRadius: 12 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  title: { fontWeight: '800', color: '#111827', fontSize: 18 },
  empty: { color: '#6b7280', textAlign: 'center', paddingVertical: 24 },
  item: { flexDirection: 'row', gap: 12, alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  thumb: { width: 44, height: 44, backgroundColor: '#f3f4f6', borderRadius: 8 },
  thumbImg: { width: 44, height: 44, borderRadius: 8, backgroundColor: '#f3f4f6' },
  itemTitle: { color: '#111827', fontWeight: '600' },
  muted: { color: '#6b7280' },
  footer: { paddingTop: 8, borderTopWidth: 1, borderTopColor: '#e5e7eb' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  value: { color: '#111827', fontWeight: '800' },
  secondary: { flex: 1, height: 44, borderRadius: 10, borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center' },
  secondaryText: { color: '#111827', fontWeight: '700' },
  checkoutBtn: { flex: 2, height: 44, borderRadius: 10, backgroundColor: '#7c3aed', alignItems: 'center', justifyContent: 'center' },
  checkoutText: { color: '#ffffff', fontWeight: '800' },
});
