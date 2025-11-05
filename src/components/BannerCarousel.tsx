import React from 'react';
import { Dimensions, ImageBackground, StyleSheet, Text, View } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export function BannerCarousel({ data }: { data: { id: string; title: string; subtitle: string; image: string }[] }) {
  return (
    <View style={{ height: width * 0.5 }}>
      <Carousel
        width={width - 32}
        height={width * 0.5}
        loop
        autoPlay
        style={{ alignSelf: 'center' }}
        data={data}
        renderItem={({ item }) => (
          <ImageBackground source={{ uri: item.image }} style={styles.banner} imageStyle={styles.bannerImg}>
            <LinearGradient colors={["rgba(0,0,0,0.1)", "rgba(0,0,0,0.7)"]} style={StyleSheet.absoluteFillObject as any} />
            <View style={styles.bannerContent}>
              <Text style={styles.bannerTitle}>{item.title}</Text>
              <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
            </View>
          </ImageBackground>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { flex: 1, marginHorizontal: 0, borderRadius: 16, overflow: 'hidden' },
  bannerImg: { borderRadius: 16 },
  bannerContent: { position: 'absolute', bottom: 16, left: 16, right: 16 },
  bannerTitle: { color: 'white', fontSize: 22, fontWeight: '800' },
  bannerSubtitle: { color: 'white', opacity: 0.9, marginTop: 4 },
});
