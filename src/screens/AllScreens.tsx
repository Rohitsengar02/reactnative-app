import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Animated, Dimensions, TextInput } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { BannerCarousel } from '../components/BannerCarousel';
import { SectionHeader } from '../components/SectionHeader';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { HorizontalProductCarousel } from '../components/HorizontalProductCarousel';
import { ProductGrid } from '../components/ProductGrid';
import { banners, categories as demoCats, featuredProducts, gridProducts } from '../data/homeDemo';
import { GreetingHeader } from '../components/GreetingHeader';
import { useStore } from '../store/useStore';
import { useUI } from '../store/useUI';

const Screen = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <ScrollView contentContainerStyle={styles.container}>
    <Text style={styles.title}>{title}</Text>
    <View style={{ height: 12 }} />
    {children}
  </ScrollView>
);

const WishToggle = ({ id }: { id: string }) => {
  const fav = useStore((s) => s.wishlist.includes(id));
  const toggle = useStore((s) => s.toggleWishlist);
  return (
    <TouchableOpacity onPress={() => toggle(id)} accessibilityLabel="Toggle wishlist">
      <Ionicons name={fav ? 'heart' : 'heart-outline'} size={20} color={fav ? '#ef4444' : '#111827'} />
    </TouchableOpacity>
  );
};

export const HomeScreen = () => {
  const nav = useNavigation<any>();
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <GreetingHeader />

      <BannerCarousel data={banners} />

      <View style={{ height: 16 }} />
      <SectionHeader title="Categories" onPress={() => nav.navigate('Categories')} />
      <CategoryCarousel data={demoCats} onPress={(id) => nav.navigate('CategoryDetail', { id })} />

      {/* 1st carousel */}
      <View style={{ height: 16 }} />
      <SectionHeader title="Featured" onPress={() => nav.navigate('Shop')} />
      <HorizontalProductCarousel data={featuredProducts} />

      {/* Grid section 1 (4 items) */}
      <View style={{ height: 8 }} />
      <SectionHeader title="Top Picks" onPress={() => nav.navigate('Shop')} />
      <ProductGrid data={gridProducts.slice(0,4)} />

      {/* 2nd carousel */}
      <View style={{ height: 16 }} />
      <SectionHeader title="Trending Now" onPress={() => nav.navigate('Shop')} />
      <HorizontalProductCarousel data={featuredProducts.slice().reverse()} />

      {/* Grid section 2 (4 items) */}
      <View style={{ height: 8 }} />
      <SectionHeader title="Editors' Choice" onPress={() => nav.navigate('Shop')} />
      <ProductGrid data={gridProducts.slice(4,8)} />

      {/* 3rd carousel */}
      <View style={{ height: 16 }} />
      <SectionHeader title="Recommended" onPress={() => nav.navigate('Shop')} />
      <HorizontalProductCarousel data={featuredProducts} />

      {/* Grid section 3 (4 items) */}
      <View style={{ height: 8 }} />
      <SectionHeader title="New Arrivals" onPress={() => nav.navigate('Shop')} />
      <ProductGrid data={gridProducts.slice(8,12)} />

      {/* Coupon section */}
      <View style={{ height: 16 }} />
      <View style={{ backgroundColor:'#ffffff', borderWidth:1, borderColor:'#e5e7eb', borderRadius:12, padding:12 }}>
        <Text style={{ color:'#111827', fontWeight:'800', marginBottom:8 }}>Have a coupon?</Text>
        <View style={{ flexDirection:'row', gap:8 }}>
          <TextInput placeholder="Enter coupon code" placeholderTextColor="#9ca3af" style={{ flex:1, height:44, borderRadius:10, borderWidth:1, borderColor:'#e5e7eb', paddingHorizontal:12, backgroundColor:'#ffffff', color:'#111827' }} />
          <TouchableOpacity style={{ height:44, paddingHorizontal:16, borderRadius:10, backgroundColor:'#111827', alignItems:'center', justifyContent:'center' }}>
            <Text style={{ color:'#ffffff', fontWeight:'800' }}>Apply</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Newsletter section */}
      <View style={{ height: 12 }} />
      <View style={{ backgroundColor:'#f5f3ff', borderWidth:1, borderColor:'#e5e7eb', borderRadius:12, padding:12 }}>
        <Text style={{ color:'#111827', fontWeight:'800' }}>Join our newsletter</Text>
        <Text style={{ color:'#6b7280', marginTop:4 }}>Get updates on new arrivals and offers.</Text>
        <View style={{ flexDirection:'row', gap:8, marginTop:8 }}>
          <TextInput placeholder="Email address" placeholderTextColor="#9ca3af" keyboardType="email-address" style={{ flex:1, height:44, borderRadius:10, borderWidth:1, borderColor:'#e5e7eb', paddingHorizontal:12, backgroundColor:'#ffffff', color:'#111827' }} />
          <TouchableOpacity style={{ height:44, paddingHorizontal:16, borderRadius:10, backgroundColor:'#7c3aed', alignItems:'center', justifyContent:'center' }}>
            <Text style={{ color:'#ffffff', fontWeight:'800' }}>Subscribe</Text>
          </TouchableOpacity>
        </View>
      </View>

    </ScrollView>
  );
};

export const ShopScreen = () => {
  const [q, setQ] = React.useState('');
  const [onlyFeatured, setOnlyFeatured] = React.useState(false);
  const products = useStore((s) => s.products);
  const data = products
    .filter(p => p.title.toLowerCase().includes(q.toLowerCase()))
    .slice(0, 50);
  const gridLike = data.map(p => ({ id: p.id, title: p.title, price: p.price, image: `https://picsum.photos/seed/${p.id}/600/600` }));
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Shop</Text>
      <View style={{ flexDirection:'row', gap:8, marginBottom:8 }}>
        <TextInput value={q} onChangeText={setQ} placeholder="Search products" placeholderTextColor="#9ca3af" style={{ flex:1, height:44, borderRadius:10, borderWidth:1, borderColor:'#e5e7eb', paddingHorizontal:12, backgroundColor:'#ffffff', color:'#111827' }} />
        <TouchableOpacity onPress={() => setOnlyFeatured(!onlyFeatured)} style={{ height:44, paddingHorizontal:14, borderRadius:10, borderWidth:1, borderColor: onlyFeatured? '#7c3aed':'#e5e7eb', backgroundColor: onlyFeatured? '#f5f3ff':'#ffffff', alignItems:'center', justifyContent:'center' }}>
          <Text style={{ color: onlyFeatured ? '#7c3aed':'#111827', fontWeight:'700' }}>Featured</Text>
        </TouchableOpacity>
      </View>
      <ProductGrid data={gridLike} />
    </ScrollView>
  );
};

export const CategoriesScreen = () => {
  const nav = useNavigation<any>();
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Categories</Text>
      <View style={{ flexDirection:'row', flexWrap:'wrap', gap:12 }}>
        {demoCats.map((c) => (
          <TouchableOpacity key={c.id} style={{ width:'31%', backgroundColor:'#ffffff', borderRadius:12, borderWidth:1, borderColor:'#e5e7eb', padding:8, alignItems:'center' }} onPress={() => nav.navigate('CategoryDetail', { id: c.id })}>
            <Image source={{ uri: c.image }} style={{ width:72, height:72, borderRadius:36, backgroundColor:'#f3f4f6' }} />
            <Text style={{ color:'#111827', fontWeight:'700', marginTop:6 }} numberOfLines={1}>{c.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export const CategoryDetailScreen = () => {
  // @ts-ignore
  const route: any = require('@react-navigation/native').useRoute();
  const id = route.params?.id as string | undefined;
  const products = useStore((s) => s.products);
  const filtered = id ? products.filter(p => p.categoryId === id) : products;
  const asCards = filtered.map(p => ({ id: p.id, title: p.title, price: p.price, image: `https://picsum.photos/seed/${p.id}/600/600` }));
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Category {id}</Text>
      <ProductGrid data={asCards} />
    </ScrollView>
  );
};

export const ProfileScreen = () => {
  const nav = useNavigation<any>();
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <View style={{ flexDirection:'row', alignItems:'center', gap:12, backgroundColor:'#ffffff', borderWidth:1, borderColor:'#e5e7eb', borderRadius:12, padding:12, marginBottom:12 }}>
        <View style={{ width:56, height:56, borderRadius:28, backgroundColor:'#f3f4f6' }} />
        <View>
          <Text style={{ color:'#111827', fontWeight:'800' }}>Ryan AN</Text>
          <Text style={{ color:'#6b7280' }}>ryan@example.com</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.item} onPress={() => nav.navigate('Orders')}><Text style={styles.itemText}>My Orders</Text></TouchableOpacity>
      <TouchableOpacity style={styles.item} onPress={() => nav.navigate('Wishlist')}><Text style={styles.itemText}>Wishlist</Text></TouchableOpacity>
      <TouchableOpacity style={styles.item} onPress={() => nav.navigate('CheckoutAddress')}><Text style={styles.itemText}>Addresses</Text></TouchableOpacity>
    </ScrollView>
  );
};

export const ProductDetailScreen = () => {
  // Expect route.params.product
  // Fallback demo if missing
  // @ts-ignore
  const route: any = require('@react-navigation/native').useRoute();
  const p = route.params?.product ?? { id: 'px', title: 'Sample Product', price: 1299, image: 'https://picsum.photos/seed/pdp/800/800' };
  const nav = useNavigation<any>();
  const scrollY = new Animated.Value(0);
  const addToCart = useStore((s) => s.addToCart);
  const openCart = useUI((s) => s.openCart);

  const [size, setSize] = React.useState('44mm');
  const [expanded, setExpanded] = React.useState(false);
  const colors = [
    { id: 'col1', img: p.image },
    { id: 'col2', img: 'https://picsum.photos/seed/pdp2/800/800' },
    { id: 'col3', img: 'https://picsum.photos/seed/pdp3/800/800' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <Animated.ScrollView
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true })}
        scrollEventThrottle={16}
        contentContainerStyle={{  paddingBottom: 100 }}
      >
        {/* Top hero carousel (scrolls with page) */}
        <View style={pdp.headerBg}>
          <Carousel
            width={Math.round(Dimensions.get('window').width)}
            height={300}
            loop={false}
            autoPlay={false}
            pagingEnabled
            data={[p.image, 'https://picsum.photos/seed/pdp2/800/800', 'https://picsum.photos/seed/pdp3/800/800']}
            renderItem={({ item }) => (
              <Image source={{ uri: item }} style={{ width: '100%', height: 300 }} resizeMode="cover" />
            )}
          />
        </View>

        {/* Gallery grid (4 images in one row) */}
        <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 30 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            {[p.image, 'https://picsum.photos/seed/pdp2/800/800', 'https://picsum.photos/seed/pdp3/800/800', 'https://picsum.photos/seed/pdp4/800/800'].map((img, idx) => (
              <View key={idx} style={{ width: '23%', aspectRatio: 1.25, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, overflow: 'hidden' }}>
                <Image source={{ uri: img }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
              </View>
            ))}
          </View>
        </View>

        <View style={pdp.card}>
          <View style={pdp.rowBetween}>
            <Text style={pdp.title}>{p.title}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Text style={pdp.price}>₹{p.price}</Text>
              {/* wishlist toggle */}
              <WishToggle id={p.id} />
            </View>
          </View>

          {/* Sizes */}
          <Text style={pdp.sectionTitle}>Size</Text>
          <View style={pdp.sizeRow}>
            {['40mm', '44mm', '45mm'].map((s) => (
              <TouchableOpacity key={s} style={[pdp.sizeChip, s === size && pdp.sizeChipActive]} onPress={() => setSize(s)}>
                <Text style={[pdp.sizeText, s === size && pdp.sizeTextActive]}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Description */}
          <Text style={pdp.sectionTitle}>Description</Text>
          <Text style={pdp.desc} numberOfLines={expanded ? undefined : 3}>
            Manage your overall sleep quality with an advanced sleep tracker that detects and analyzes sleep stages while you rest. Plus, Advanced Sleep Coaching helps you develop...
          </Text>
          <TouchableOpacity onPress={() => setExpanded((v) => !v)}>
            <Text style={pdp.more}>{expanded ? 'less' : 'more'}</Text>
          </TouchableOpacity>
        </View>

        {/* Quick add products carousel */}
        <View style={{ paddingHorizontal: 16, paddingTop: 12 }}>
          <SectionHeader title="Quick add" />
          <HorizontalProductCarousel data={featuredProducts} />
        </View>

        {/* More carousels */}
        <View style={{ paddingHorizontal: 16, paddingTop: 0 }}>
          <SectionHeader title="You may also like" />
          <HorizontalProductCarousel data={featuredProducts.slice().reverse()} />
        </View>
        <View style={{ paddingHorizontal: 16, paddingTop: 0 }}>
          <SectionHeader title="Recommended" />
          <HorizontalProductCarousel data={featuredProducts} />
        </View>
      </Animated.ScrollView>

      <View style={pdp.buyBar}>
        <TouchableOpacity
          style={pdp.buyBtn}
          onPress={() => {
            addToCart(p.id, 1);
            openCart();
          }}
        >
          <Text style={pdp.buyText}>Buy now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
;

const Star = ({ half }: { half?: boolean }) => (
  <Text style={{ color: '#f59e0b', marginRight: 2 }}>{half ? '★' : '★'}</Text>
);

const pdp = StyleSheet.create({
  // Header area with top padding and subtle light background tint
  headerBg: { paddingTop: 24, backgroundColor: '#eef2ff', borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  topBar: { paddingHorizontal: 16, paddingBottom: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  topTitle: { color: '#111827', fontWeight: '800' },
  heartTop: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#ffffff', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#e5e7eb' },

  card: { backgroundColor: '#ffffff', borderTopLeftRadius: 16, borderTopRightRadius: 16, padding: 16, paddingTop: 24, borderWidth: 1, borderColor: '#f3f4f6' },
  title: { color: '#111827', fontSize: 20, fontWeight: '800' },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 },
  price: { color: '#111827', fontWeight: '800', fontSize: 18 },
  ratingWrap: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { marginLeft: 6, color: '#6b7280', fontWeight: '600' },
  sectionTitle: { marginTop: 14, color: '#111827', fontWeight: '800' },
  desc: { marginTop: 6, color: '#6b7280', lineHeight: 20 },
  more: { color: '#7c3aed', fontWeight: '700', marginTop: 4 },

  colorRow: { flexDirection: 'row', gap: 12, marginTop: 8 },
  colorItem: { width: 56, height: 56, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', backgroundColor: '#ffffff', alignItems: 'center', justifyContent: 'center' },
  colorImg: { width: 44, height: 44, borderRadius: 10 },

  sizeRow: { flexDirection: 'row', gap: 10, marginTop: 8 },
  sizeChip: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1, borderColor: '#e5e7eb', backgroundColor: '#ffffff' },
  sizeChipActive: { borderColor: '#7c3aed', backgroundColor: '#f3e8ff' },
  sizeText: { color: '#111827', fontWeight: '600' },
  sizeTextActive: { color: '#7c3aed', fontWeight: '800' },

  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 8 },
  qtyBtn: { width: 36, height: 36, borderRadius: 10, borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff' },
  qtyBtnText: { color: '#111827', fontSize: 16, fontWeight: '800' },
  qtyValue: { minWidth: 24, textAlign: 'center', color: '#111827', fontWeight: '700' },

  actions: { flexDirection: 'row', gap: 12, marginTop: 16 },
  secondary: { flex: 1, height: 48, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff' },
  secondaryText: { color: '#111827', fontWeight: '700' },
  primary: { flex: 1, height: 48, borderRadius: 12, backgroundColor: '#7c3aed', alignItems: 'center', justifyContent: 'center' },
  primaryText: { color: '#ffffff', fontWeight: '800' },

  buyBar: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 16, backgroundColor: '#ffffff', borderTopWidth: 1, borderTopColor: '#e5e7eb' },
  buyBtn: { height: 52, borderRadius: 12, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center' },
  buyText: { color: '#ffffff', fontWeight: '800' },
});

export const WishlistScreen = () => {
  const nav = useNavigation<any>();
  const wishlist = useStore((s) => s.wishlist);
  const products = useStore((s) => s.products);
  const catalogFallback = [...featuredProducts, ...gridProducts].map(p => ({ id: p.id, title: p.title, price: p.price, image: p.image }));
  const items = wishlist
    .map(id => products.find(p => p.id === id) || catalogFallback.find(p => p.id === id))
    .filter(Boolean)
    .map(p => ({ id: (p as any).id, title: (p as any).title, price: (p as any).price, image: (p as any).image }));
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Wishlist</Text>
      {items.length === 0 ? (
        <Text style={{ color:'#6b7280' }}>No items saved yet.</Text>
      ) : (
        <ProductGrid data={items} />
      )}
    </ScrollView>
  );
};

export const OrdersScreen = () => {
  const nav = useNavigation<any>();
  const orders = useStore((s) => s.orders);
  const products = useStore((s) => s.products);
  const catalogFallback = [...featuredProducts, ...gridProducts].map(p => ({ id: p.id, title: p.title, price: p.price, image: p.image }));
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Orders</Text>
      {orders.length === 0 && <Text style={{ color:'#6b7280' }}>No orders yet.</Text>}
      {orders.map((o) => {
        const first = o.items[0];
        const prod = products.find(p => p.id === first?.productId) || catalogFallback.find(p => p.id === first?.productId);
        return (
          <TouchableOpacity key={o.id} style={{ flexDirection:'row', gap:12, backgroundColor:'#ffffff', borderRadius:12, borderWidth:1, borderColor:'#e5e7eb', padding:12, marginBottom:10 }} onPress={() => nav.navigate('OrderDetail', { id: o.id })}>
            {prod?.image ? (
              <Image source={{ uri: prod.image }} style={{ width:56, height:56, borderRadius:12, backgroundColor:'#f3f4f6' }} />
            ) : (
              <View style={{ width:56, height:56, borderRadius:12, backgroundColor:'#f3f4f6' }} />
            )}
            <View style={{ flex:1 }}>
              <Text style={{ color:'#111827', fontWeight:'800' }}>Order {o.id}</Text>
              <Text style={{ color:'#6b7280' }} numberOfLines={1}>{prod?.title} and {Math.max(0, o.items.length-1)} more</Text>
              <Text style={{ color:'#6b7280' }}>{new Date(o.date).toLocaleDateString()}</Text>
            </View>
            <View style={{ alignItems:'flex-end' }}>
              <Text style={{ color:'#111827', fontWeight:'900' }}>₹{o.total}</Text>
              <Text style={{ color:'#7c3aed', fontWeight:'700' }}>View</Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

export const OrderDetailScreen = () => {
  // @ts-ignore
  const route: any = require('@react-navigation/native').useRoute();
  const id = route.params?.id as string;
  const orders = useStore((s) => s.orders);
  const products = useStore((s) => s.products);
  const order = orders.find(o => o.id === id);
  const catalogFallback = [...featuredProducts, ...gridProducts].map(p => ({ id: p.id, title: p.title, price: p.price, image: p.image }));
  if (!order) {
    return (
      <Screen title="Order Detail">
        <Text style={{ color:'#6b7280' }}>Order not found.</Text>
      </Screen>
    );
  }
  const enriched = order.items.map(ci => {
    const prod = products.find(p => p.id === ci.productId) || catalogFallback.find(p => p.id === ci.productId);
    return { ...ci, product: prod };
  });
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Order {order.id}</Text>
      <Text style={{ color:'#6b7280', marginBottom:8 }}>{new Date(order.date).toLocaleString()}</Text>
      {enriched.map((it) => (
        <View key={it.productId} style={{ flexDirection:'row', gap:12, backgroundColor:'#ffffff', borderRadius:12, borderWidth:1, borderColor:'#e5e7eb', padding:12, marginBottom:10 }}>
          {it.product?.image ? (
            <Image source={{ uri: it.product.image }} style={{ width:64, height:64, borderRadius:12, backgroundColor:'#f3f4f6' }} />
          ) : (
            <View style={{ width:64, height:64, borderRadius:12, backgroundColor:'#f3f4f6' }} />
          )}
          <View style={{ flex:1 }}>
            <Text style={{ color:'#111827', fontWeight:'800' }} numberOfLines={1}>{it.product?.title}</Text>
            <Text style={{ color:'#6b7280' }}>Qty {it.qty}</Text>
          </View>
          <Text style={{ color:'#111827', fontWeight:'900' }}>₹{(it.product?.price || 0) * it.qty}</Text>
        </View>
      ))}
      <View style={{ backgroundColor:'#ffffff', borderRadius:12, borderWidth:1, borderColor:'#e5e7eb', padding:12 }}>
        <View style={{ flexDirection:'row', justifyContent:'space-between' }}>
          <Text style={{ color:'#6b7280' }}>Items Total</Text>
          <Text style={{ color:'#111827', fontWeight:'800' }}>₹{order.total}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export const CheckoutSummaryScreen = () => {
  const nav = useNavigation<any>();
  const cart = useStore((s) => s.cart);
  const products = useStore((s) => s.products);
  const [coupon, setCoupon] = React.useState('');
  const [discount, setDiscount] = React.useState(0);
  const catalogFallback = [...featuredProducts, ...gridProducts].map(p => ({ id: p.id, title: p.title, price: p.price, image: p.image }));
  const enriched = cart.map(ci => {
    const prod = products.find(p => p.id === ci.productId) || catalogFallback.find(p => p.id === ci.productId);
    return { ...ci, product: prod };
  });
  const subtotal = enriched.reduce((sum, it) => sum + (it.product?.price || 0) * it.qty, 0);
  const shipping = subtotal > 0 ? 49 : 0;
  const total = Math.max(0, subtotal + shipping - discount);
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Summary</Text>
      {enriched.length === 0 && <Text style={{ color: '#6b7280' }}>Your cart is empty.</Text>}
      {enriched.map(it => (
        <View key={it.productId} style={summaryStyles.itemCard}>
          {it.product?.image ? (
            <Image source={{ uri: it.product.image }} style={summaryStyles.itemImg} />
          ) : (
            <View style={summaryStyles.itemImg} />
          )}
          <View style={{ flex: 1 }}>
            <Text style={summaryStyles.itemTitle} numberOfLines={1}>{it.product?.title}</Text>
            <Text style={summaryStyles.itemSub}>Qty {it.qty}</Text>
          </View>
          <Text style={summaryStyles.itemPrice}>₹{(it.product?.price || 0) * it.qty}</Text>
        </View>
      ))}

      <View style={summaryStyles.couponRow}> 
        <TextInput
          value={coupon}
          onChangeText={setCoupon}
          placeholder="Apply coupon"
          placeholderTextColor="#9ca3af"
          style={summaryStyles.couponInput}
        />
        <TouchableOpacity
          style={summaryStyles.couponBtn}
          onPress={() => setDiscount(coupon.trim().toUpperCase() === 'SAVE10' ? Math.round(subtotal * 0.1) : 0)}
        >
          <Text style={summaryStyles.couponBtnText}>Apply</Text>
        </TouchableOpacity>
      </View>

      <View style={summaryStyles.breakdown}>
        <RowLine label="Subtotal" value={`₹${subtotal}`} />
        <RowLine label="Shipping" value={`₹${shipping}`} />
        <RowLine label="Discount" value={`- ₹${discount}`} accent />
        <View style={summaryStyles.totalRow}>
          <Text style={summaryStyles.totalLabel}>Total</Text>
          <Text style={summaryStyles.totalValue}>₹{total}</Text>
        </View>
      </View>

      <TouchableOpacity style={[styles.cta, { marginTop: 16 }]} onPress={() => nav.navigate('CheckoutAddress')}>
        <Text style={styles.ctaText}>Continue to Address</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export const CheckoutAddressScreen = () => {
  const nav = useNavigation<any>();
  const addresses = useStore((s) => s.addresses);
  const selected = useStore((s) => s.selectedAddressId);
  const select = useStore((s) => s.selectAddress);
  const setAddress = useStore((s) => s.setAddress);
  const [form, setForm] = React.useState({ id: 'a' + (addresses.length + 1), label: '', line1: '', city: '', pincode: '' });
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Address</Text>
      {addresses.map(a => (
        <TouchableOpacity key={a.id} style={{ padding: 12, backgroundColor: selected === a.id ? '#f5f3ff' : '#ffffff', borderRadius: 12, borderWidth: 1, borderColor: selected === a.id ? '#7c3aed' : '#e5e7eb', marginBottom: 8 }} onPress={() => select(a.id)}>
          <Text style={{ color: '#111827', fontWeight: '700' }}>{a.label}</Text>
          <Text style={{ color: '#6b7280' }}>{a.line1}, {a.city} {a.pincode}</Text>
        </TouchableOpacity>
      ))}
      <View style={summaryStyles.sectionTitleBox}><Text style={summaryStyles.sectionTitle}>Add new address</Text></View>
      <View style={summaryStyles.formRow}><TextInput value={form.label} onChangeText={(v)=>setForm({...form,label:v})} placeholder="Label (e.g., Home)" placeholderTextColor="#9ca3af" style={summaryStyles.input}/></View>
      <View style={summaryStyles.formRow}><TextInput value={form.line1} onChangeText={(v)=>setForm({...form,line1:v})} placeholder="Address line" placeholderTextColor="#9ca3af" style={summaryStyles.input}/></View>
      <View style={{ flexDirection:'row', gap:8 }}>
        <View style={{ flex:1 }}><TextInput value={form.city} onChangeText={(v)=>setForm({...form,city:v})} placeholder="City" placeholderTextColor="#9ca3af" style={summaryStyles.input}/></View>
        <View style={{ width:120 }}><TextInput value={form.pincode} onChangeText={(v)=>setForm({...form,pincode:v})} placeholder="Pincode" placeholderTextColor="#9ca3af" keyboardType="number-pad" style={summaryStyles.input}/></View>
      </View>
      <TouchableOpacity style={[styles.cta, { marginTop: 10 }]} onPress={() => { if(form.label && form.line1){ setAddress(form); } }}>
        <Text style={styles.ctaText}>Save address</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.cta, { marginTop: 16 }]} onPress={() => nav.navigate('CheckoutPayment')}>
        <Text style={styles.ctaText}>Continue to Payment</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export const CheckoutPaymentScreen = () => (
  <PaymentStep />
);

const PaymentStep = () => {
  const nav = useNavigation<any>();
  const placeOrder = useStore((s) => s.placeOrder);
  const openThankYou = useUI((s) => s.openThankYou);
  const [method, setMethod] = React.useState<'COD' | 'UPI' | 'CARD'>('COD');
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Payment</Text>
      {(['COD', 'UPI', 'CARD'] as const).map((m) => (
        <TouchableOpacity key={m} style={[summaryStyles.payCard, method === m && summaryStyles.payCardActive]} onPress={() => setMethod(m)}>
          <View style={{ flexDirection:'row', alignItems:'center', gap:10 }}>
            <View style={summaryStyles.payIcon} />
            <View>
              <Text style={summaryStyles.payTitle}>{m === 'COD' ? 'Cash on Delivery' : m}</Text>
              {m === 'COD' && <Text style={summaryStyles.paySub}>Pay with cash upon delivery</Text>}
            </View>
          </View>
          <View style={[summaryStyles.radio, method === m && summaryStyles.radioOn]} />
        </TouchableOpacity>
      ))}
      <TouchableOpacity
        style={[styles.cta, { marginTop: 16 }]}
        onPress={() => {
          placeOrder();
          openThankYou();
          nav.navigate('Main', { screen: 'MainTabs', params: { screen: 'Orders' } });
        }}
      >
        <Text style={styles.ctaText}>Place Order</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const Row = ({ label }: { label: string }) => (
  <View style={styles.row}><Text style={styles.rowText}>{label}</Text></View>
);

const Grid = ({ label }: { label: string }) => (
  <View>
    <Text style={styles.rowText}>{label}</Text>
    <View style={styles.grid}>
      {Array.from({ length: 8 }).map((_, i) => (
        <View key={i} style={styles.card} />
      ))}
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { paddingTop: 48, paddingBottom: 16, paddingHorizontal: 16, gap: 0 },
  title: { fontSize: 28, fontWeight: '800', color: '#111827', marginBottom: 8 },
  row: { height: 120, backgroundColor: '#111216', borderRadius: 12, marginBottom: 12, justifyContent: 'center', paddingHorizontal: 16, borderWidth: 1, borderColor: '#1f2430' },
  rowText: { color: '#9ca3af' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  card: { width: '23%', aspectRatio: 1, backgroundColor: '#111216', borderRadius: 12, borderWidth: 1, borderColor: '#1f2430' },
  item: { padding: 16, backgroundColor: '#111216', borderRadius: 12, borderWidth: 1, borderColor: '#1f2430', marginBottom: 12 },
  itemText: { color: '#e5e7eb' },
  cta: { marginTop: 20, backgroundColor: '#7c3aed', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  ctaText: { color: 'white', fontWeight: '700' },
});

const summaryStyles = StyleSheet.create({
  itemCard: { flexDirection:'row', alignItems:'center', gap:12, padding:12, backgroundColor:'#ffffff', borderRadius:12, borderWidth:1, borderColor:'#e5e7eb', marginBottom:8 },
  itemImg: { width:52, height:52, borderRadius:10, backgroundColor:'#f3f4f6' },
  itemTitle: { color:'#111827', fontWeight:'700' },
  itemSub: { color:'#6b7280' },
  itemPrice: { color:'#111827', fontWeight:'800' },
  couponRow: { flexDirection:'row', gap:8, marginTop:8 },
  couponInput: { flex:1, height:44, borderRadius:10, borderWidth:1, borderColor:'#e5e7eb', paddingHorizontal:12, backgroundColor:'#ffffff', color:'#111827' },
  couponBtn: { height:44, paddingHorizontal:16, borderRadius:10, backgroundColor:'#111827', alignItems:'center', justifyContent:'center' },
  couponBtnText: { color:'#ffffff', fontWeight:'800' },
  breakdown: { marginTop:12, backgroundColor:'#ffffff', borderRadius:12, borderWidth:1, borderColor:'#e5e7eb', padding:12 },
  totalRow: { flexDirection:'row', justifyContent:'space-between', marginTop:8, borderTopWidth:1, borderTopColor:'#f3f4f6', paddingTop:8 },
  totalLabel: { color:'#111827', fontWeight:'800' },
  totalValue: { color:'#111827', fontWeight:'900' },
  sectionTitleBox: { marginTop:12 },
  sectionTitle: { color:'#111827', fontWeight:'800' },
  formRow: { marginBottom:8 },
  input: { height:44, borderRadius:10, borderWidth:1, borderColor:'#e5e7eb', paddingHorizontal:12, backgroundColor:'#ffffff', color:'#111827' },
  payCard: { padding:12, backgroundColor:'#ffffff', borderRadius:12, borderWidth:1, borderColor:'#e5e7eb', marginBottom:8, flexDirection:'row', alignItems:'center', justifyContent:'space-between' },
  payCardActive: { borderColor:'#7c3aed', backgroundColor:'#f5f3ff' },
  payIcon: { width:28, height:28, borderRadius:14, backgroundColor:'#e5e7eb' },
  payTitle: { color:'#111827', fontWeight:'700' },
  paySub: { color:'#6b7280' },
  radio: { width:18, height:18, borderRadius:9, borderWidth:2, borderColor:'#9ca3af' },
  radioOn: { borderColor:'#7c3aed', backgroundColor:'#7c3aed' },
});

const RowLine = ({ label, value, accent }: { label: string; value: string; accent?: boolean }) => (
  <View style={{ flexDirection:'row', justifyContent:'space-between', marginTop:4 }}>
    <Text style={{ color: accent ? '#ef4444' : '#6b7280', fontWeight: accent ? '700' : '400' }}>{label}</Text>
    <Text style={{ color:'#111827', fontWeight:'700' }}>{value}</Text>
  </View>
);
