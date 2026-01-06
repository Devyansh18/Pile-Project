import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

import { MainTabsParamList } from '../types/type';
import Events from '../screens/Events';
import Favourites from '../screens/Favourites';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';

const Tab = createBottomTabNavigator<MainTabsParamList>();

// Temporary Search Screen
const SearchScreen: React.FC = () => (
  <View style={styles.tempScreen}>
    <Text style={styles.tempText}>🔍 Search Screen</Text>
  </View>
);

// Temporary Profile Screen
const ProfileScreen: React.FC = () => {
  const dispatch = useDispatch();

  return (
    <View style={styles.profileScreen}>
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => dispatch(logout())}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const BottomTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#000',
        tabBarInactiveTintColor: '#999',
        tabBarLabelStyle: styles.tabLabel,
        tabBarItemStyle: styles.tabItem,
      }}
    >
      {/* Search Tab */}
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <View style={styles.iconContainer}>
              <Image
                source={require('../assets/search.png')}
                style={{ height: 20, width: 20 }}
              />
            </View>
          ),
        }}
      />

      {/* Events Tab */}
      <Tab.Screen
        name="Events"
        component={Events}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <View style={styles.iconContainer}>
              <Image
                source={require('../assets/events.png')}
                style={{ height: 20, width: 20 }}
              />
            </View>
          ),
        }}
      />

      {/* Favourites Tab */}
      <Tab.Screen
        name="Favourites"
        component={Favourites}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={styles.iconContainer}>
              <Image
                source={require('../assets/heartUnfilled.png')}
                style={{ height: 20, width: 20 }}
              />
            </View>
          ),
        }}
      />

      {/* Profile Tab */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: () => (
            <View style={styles.iconContainer}>
              <Image
                source={require('../assets/user.png')}
                style={{ height: 20, width: 20 }}
              />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    height: 65,
    paddingBottom: 10,
    paddingTop: 10,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 5,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: -4,
  },
  tabItem: {
    paddingVertical: 5,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 24,
  },
  tempScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  tempText: {
    fontSize: 20,
    color: '#666',
  },

  profileScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },

  logoutButton: {
    backgroundColor: '#21D393',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 6,
  },

  logoutText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default BottomTabNavigator;
