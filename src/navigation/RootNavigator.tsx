import React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer, DefaultTheme, Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CartSidebar } from '../components/CartSidebar';
import { LeftMenuOverlay } from '../components/LeftMenuOverlay';
import { CartOverlayRight } from '../components/CartOverlayRight';
import { NotificationsPopup } from '../components/NotificationsPopup';
import { ThankYouPopup } from '../components/ThankYouPopup';
import { HomeScreen, ShopScreen, CategoriesScreen, CategoryDetailScreen, ProductDetailScreen, WishlistScreen, OrdersScreen, OrderDetailScreen, CheckoutSummaryScreen, CheckoutAddressScreen, CheckoutPaymentScreen } from '../screens/AllScreens';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function TabNavigator() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarIcon: ({ color, size }) => {
          const name =
            route.name === 'Home' ? 'home' :
            route.name === 'Shop' ? 'bag' :
            route.name === 'Categories' ? 'grid' :
            route.name === 'Wishlist' ? 'heart' :
            route.name === 'Orders' ? 'receipt' : 'ellipse';
          return <Ionicons name={name as any} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="Home" component={HomeScreen} />
      <Tabs.Screen name="Shop" component={ShopScreen} />
      <Tabs.Screen name="Categories" component={CategoriesScreen} />
      <Tabs.Screen name="Wishlist" component={WishlistScreen} />
      <Tabs.Screen name="Orders" component={OrdersScreen} />
    </Tabs.Navigator>
  );
}

function DrawerWithCart() {
  return (
    <Drawer.Navigator
      screenOptions={{ drawerType: 'front', headerShown: false, overlayColor: 'rgba(0,0,0,0.3)', drawerPosition: 'right' }}
      drawerContent={() => <CartSidebar />}
    >
      <Drawer.Screen name="MainTabs" component={TabNavigator} />
    </Drawer.Navigator>
  );
}

function RootStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: { },
      }}
    >
      <Stack.Screen name="Main" component={DrawerWithCart} options={{ headerShown: false }} />
      <Stack.Screen name="CategoryDetail" component={CategoryDetailScreen} options={{ title: 'Category' }} />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{
          headerTitle: () => (
            <View style={{ paddingTop: 12 }}>
              <Text>Product</Text>
            </View>
          ),
        }}
      />
      <Stack.Screen name="OrderDetail" component={OrderDetailScreen} options={{ title: 'Order' }} />
      <Stack.Screen name="CheckoutSummary" component={CheckoutSummaryScreen} options={{ title: 'Summary' }} />
      <Stack.Screen name="CheckoutAddress" component={CheckoutAddressScreen} options={{ title: 'Address' }} />
      <Stack.Screen name="CheckoutPayment" component={CheckoutPaymentScreen} options={{ title: 'Payment' }} />
    </Stack.Navigator>
  );
}

const appTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#7c3aed',
    background: '#ffffff',
    card: '#ffffff',
    text: '#0b0b0e',
    border: '#e5e7eb',
    notification: '#f59e0b',
  },
};

export default function RootNavigator() {
  return (
    <SafeAreaProvider>
      <NavigationContainer theme={appTheme}>
        <RootStack />
        <LeftMenuOverlay />
        <CartOverlayRight />
        <NotificationsPopup />
        <ThankYouPopup />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
