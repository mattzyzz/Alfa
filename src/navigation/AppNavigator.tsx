import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';
import { BottomTabParamList, RootStackParamList } from '@/types';

// Импорт экранов (пока создадим заглушки)
import AIScreen from '@/screens/AI/AIScreen';
import GridScreen from '@/screens/Grid/GridScreen';
import YouthPassScreen from '@/screens/YouthPass/YouthPassScreen';
import WalletScreen from '@/screens/Wallet/WalletScreen';

const Tab = createBottomTabNavigator<BottomTabParamList>();
const Stack = createStackNavigator<RootStackParamList>();

// Иконки для табов (временные)
const TabIcon = ({ name, focused }: { name: string; focused: boolean }) => (
  <View style={[styles.tabIcon, focused && styles.tabIconFocused]}>
    <Text style={[styles.tabIconText, focused && styles.tabIconTextFocused]}>
      {name}
    </Text>
  </View>
);

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: Colors.COMMON.black,
        tabBarInactiveTintColor: Colors.COMMON.gray,
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tab.Screen
        name="AI"
        component={AIScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="AI" focused={focused} />,
          title: 'Alfa AI',
        }}
      />
      <Tab.Screen
        name="Grid"
        component={GridScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="Grid" focused={focused} />,
          title: 'Alfa Grid',
        }}
      />
      <Tab.Screen
        name="YouthPass"
        component={YouthPassScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="Pass" focused={focused} />,
          title: 'Youth Pass',
        }}
      />
      <Tab.Screen
        name="Wallet"
        component={WalletScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="Coin" focused={focused} />,
          title: 'Alfa Coin',
        }}
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={TabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.COMMON.white,
    borderTopWidth: 1,
    borderTopColor: Colors.COMMON.lightGray,
    height: 60,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  tabIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.COMMON.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIconFocused: {
    backgroundColor: Colors.COMMON.black,
  },
  tabIconText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: Colors.COMMON.gray,
  },
  tabIconTextFocused: {
    color: Colors.COMMON.white,
  },
});

export default AppNavigator;