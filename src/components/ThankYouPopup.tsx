import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useUI } from '../store/useUI';
import { useNavigation } from '@react-navigation/native';

export function ThankYouPopup() {
  const open = useUI((s) => s.thankYouOpen);
  const close = useUI((s) => s.closeThankYou);
  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.95)).current;
  const [visible, setVisible] = useState(false);
  const nav = useNavigation<any>();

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
        <LinearGradient colors={["#7c3aed","#a78bfa"]} start={{x:0,y:0}} end={{x:1,y:1}} style={styles.headerGrad}>
          <Animated.View style={[styles.badgeWrap]}> 
            <Animated.View style={styles.badgeCircle} />
            <Text style={styles.badgeCheck}>✓</Text>
          </Animated.View>
        </LinearGradient>
        <Text style={styles.title}>Thank you!</Text>
        <Text style={styles.msg}>Your order has been placed successfully.</Text>
        <View style={{ height: 12 }} />
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TouchableOpacity style={styles.secondary} onPress={() => { close(); nav.navigate('Home'); }}>
            <Text style={styles.secondaryText}>Continue shopping</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.primary} onPress={() => { close(); nav.navigate('Orders'); }}>
            <Text style={styles.primaryText}>Go to orders</Text>
          </TouchableOpacity>
        </View>
        {/* Confetti burst */}
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          {Array.from({ length: 12 }).map((_, i) => (
            <Animated.View key={i} style={[styles.confetti, { left: 24 + (i*20)%240, backgroundColor: i%2? '#f59e0b':'#10b981', transform:[{ translateY: fade.interpolate({ inputRange:[0,1], outputRange:[-10, 140 + (i*8)%80] }) }, { rotate: `${(i*30)%360}deg` }]}]} />
          ))}
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.25)' },
  card: { position: 'absolute', left: 24, right: 24, top: '28%', backgroundColor: '#ffffff', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#e5e7eb', shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: 0, height: 8 }, elevation: 8, overflow:'hidden' },
  headerGrad: { height: 80, borderTopLeftRadius: 16, borderTopRightRadius: 16, marginHorizontal: -16, marginTop: -16, marginBottom: 12 },
  badgeWrap: { position:'absolute', top: 22, alignSelf:'center', width:48, height:48, alignItems:'center', justifyContent:'center' },
  badgeCircle: { position:'absolute', width:48, height:48, borderRadius:24, backgroundColor:'#22c55e' },
  badgeCheck: { color:'#ffffff', fontWeight:'900', fontSize:24 },
  title: { color: '#111827', fontWeight: '800', fontSize: 18, textAlign: 'center' },
  msg: { color: '#6b7280', textAlign: 'center', marginTop: 6 },
  secondary: { flex: 1, height: 44, borderRadius: 10, borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center' },
  secondaryText: { color: '#111827', fontWeight: '700' },
  primary: { flex: 1, height: 44, borderRadius: 10, backgroundColor: '#7c3aed', alignItems: 'center', justifyContent: 'center' },
  primaryText: { color: '#ffffff', fontWeight: '800' },
  confetti: { position:'absolute', top: 0, width:8, height:8, borderRadius:2, opacity:0.9 },
});
