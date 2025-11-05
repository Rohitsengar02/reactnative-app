import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ProductCard, ProductLike } from './ProductCard';

export function ProductGrid({ data }: { data: ProductLike[] }) {
  return (
    <View style={styles.grid}>
      {data.map((item) => (
        <View key={item.id} style={styles.cell}>
          <ProductCard item={item} compact />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  cell: { width: '48%' },
});
