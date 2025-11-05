import React from 'react';
import { FlatList, View } from 'react-native';
import { ProductCard, ProductLike } from './ProductCard';

export function HorizontalProductCarousel({ data }: { data: ProductLike[] }) {
  return (
    <View>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={data}
        keyExtractor={(it) => it.id}
        contentContainerStyle={{ paddingHorizontal: 4, paddingVertical: 12 }}
        ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        renderItem={({ item }) => <ProductCard item={item} />}
      />
    </View>
  );
}
