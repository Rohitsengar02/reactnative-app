import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function CategoryCarousel({ data, onPress }: { data: { id: string; title: string; image: string }[]; onPress?: (id: string) => void }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {data.map((c) => (
        <TouchableOpacity key={c.id} style={styles.item} onPress={() => onPress?.(c.id)}>
          <Image source={{ uri: c.image }} style={styles.avatar} />
          <Text style={styles.label} numberOfLines={1}>{c.title}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: 4 },
  item: { alignItems: 'center', marginRight: 12 },
  avatar: { width: 64, height: 64, borderRadius: 32, borderWidth: 2, borderColor: '#e5e7eb' },
  label: { marginTop: 6, color: '#111827', fontSize: 12, width: 72, textAlign: 'center' },
});
