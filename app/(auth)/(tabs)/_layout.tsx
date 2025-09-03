import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';
import { Tabs } from 'expo-router';

const TabIcon = ({ focused, icon, title }: { focused: boolean; icon: any; title: string }) => {
  const iconColor = focused ? '#FDB523' : '#484848'; // Focused: yellow, Unfocused: gray

  return (
    <View style={styles.tabItem} className='flex- flex-col gap-2'>
      <Image source={icon} style={[styles.icon, { tintColor: iconColor }]} />
      <Text style={[styles.title, { color: iconColor }]} className='text-sm'>{title}</Text>
    </View>
  );
};

const Layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: '100%',
          height: '100%',
          justifyContent: 'center',
          alignItems: 'center',
        },
        tabBarStyle: {
          backgroundColor: '#F5F5F5',
          height: 90,
          paddingTop: 20,
          paddingLeft: 20,
          paddingRight: 20,
          paddingBottom: 10,
          borderTopWidth: 1,
          borderColor: '#F5F5F5',
          position: 'absolute',
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              icon={require('../../../assets/icons/home.png')}
              title="HOME"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="transaction"
        options={{
          title: 'Transaction',
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              icon={require('../../../assets/icons/receipt.png')}
              title="TRANSACTION"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          title: 'Wallet',
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              icon={require('../../../assets/icons/wallet.png')}
              title="WALLET"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              icon={require('../../../assets/icons/profile.png')}
              title="PROFILE"
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default Layout;

const styles = StyleSheet.create({
  tabItem: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 112,
    gap: 1
  },
  icon: {
    width: 26,
    height: 26,
  },
  title: {
    fontWeight: '800',
  },
});
