import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Linking,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'UserDetail'
>;

export default function UserDetailScreen({ route }: Props) {
  const { user } = route.params;

  const handleCall = () => {
    Linking.openURL(`tel:${user.phone}`);
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${user.email}`);
  };

  const handleWebsite = () => {
    const url = user.website.startsWith('http')
      ? user.website
      : `https://${user.website}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6366f1" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>

        {/* Profile Header */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user.name.charAt(0).toUpperCase()}
              </Text>
            </View>
          </View>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.username}>@{user.username}</Text>
        </View>

        {/* Contact Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Information</Text>

          <TouchableOpacity onPress={handleEmail} activeOpacity={0.7}>
            <View style={styles.card}>
              <View style={[styles.iconCircle, { backgroundColor: '#6366f1' }]}>
                <Text style={styles.icon}>✉️</Text>
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.cardLabel}>Email</Text>
                <Text style={styles.cardValue}>{user.email}</Text>
              </View>
              <Text style={styles.cardArrow}>→</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleCall} activeOpacity={0.7}>
            <View style={styles.card}>
              <View style={[styles.iconCircle, { backgroundColor: '#10b981' }]}>
                <Text style={styles.icon}>📞</Text>
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.cardLabel}>Phone</Text>
                <Text style={styles.cardValue}>{user.phone}</Text>
              </View>
              <Text style={styles.cardArrow}>→</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleWebsite} activeOpacity={0.7}>
            <View style={styles.card}>
              <View style={[styles.iconCircle, { backgroundColor: '#f59e0b' }]}>
                <Text style={styles.icon}>🌐</Text>
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.cardLabel}>Website</Text>
                <Text style={styles.cardValue}>{user.website}</Text>
              </View>
              <Text style={styles.cardArrow}>→</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Company Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Company Details</Text>

          <View style={styles.companyCard}>
            <View style={styles.companyHeader}>
              <View style={styles.companyIcon}>
                <Text style={styles.companyIconText}>🏢</Text>
              </View>
              <View style={styles.companyInfo}>
                <Text style={styles.companyName}>{user.company.name}</Text>
                <Text style={styles.companyCatchPhrase}>
                  {user.company.catchPhrase}
                </Text>
              </View>
            </View>
            <View style={styles.companyBs}>
              <Text style={styles.bsLabel}>Business</Text>
              <Text style={styles.bsValue}>{user.company.bs}</Text>
            </View>
          </View>
        </View>

        {/* Address Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Address</Text>

          <View style={styles.addressCard}>
            <View style={styles.addressRow}>
              <Text style={styles.addressIcon}>📍</Text>
              <View style={styles.addressInfo}>
                <Text style={styles.addressText}>{user.address.street}</Text>
                <Text style={styles.addressText}>{user.address.suite}</Text>
                <Text style={styles.addressText}>
                  {user.address.city}, {user.address.zipcode}
                </Text>
              </View>
            </View>
            <View style={styles.geoInfo}>
              <Text style={styles.geoText}>
                🗺️ Lat: {user.address.geo.lat}, Lng: {user.address.geo.lng}
              </Text>
            </View>
          </View>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6366f1',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  profileSection: {
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 20,
  },
  avatarContainer: {
    padding: 8,
    borderRadius: 70,
    marginBottom: 16,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#4f46e5',
  },
  avatarText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  username: {
    fontSize: 16,
    color: '#e0e7ff',
    fontWeight: '500',
  },
  section: {
    marginHorizontal: 20,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    backgroundColor: '#ffffff',
    elevation: 6,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  icon: {
    fontSize: 22,
  },
  cardContent: {
    flex: 1,
  },
  cardLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 2,
    fontWeight: '500',
  },
  cardValue: {
    fontSize: 15,
    color: '#111827',
    fontWeight: '600',
  },
  cardArrow: {
    fontSize: 22,
    color: '#6366f1',
    fontWeight: 'bold',
  },
  companyCard: {
    padding: 18,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    elevation: 6,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  companyHeader: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  companyIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    backgroundColor: '#6366f1',
  },
  companyIconText: {
    fontSize: 24,
  },
  companyInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  companyName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  companyCatchPhrase: {
    fontSize: 13,
    color: '#6b7280',
    fontStyle: 'italic',
  },
  companyBs: {
    backgroundColor: '#f3f4f6',
    padding: 12,
    borderRadius: 10,
    marginTop: 8,
  },
  bsLabel: {
    fontSize: 11,
    color: '#6b7280',
    marginBottom: 4,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  bsValue: {
    fontSize: 14,
    color: '#6366f1',
    fontWeight: '600',
  },
  addressCard: {
    padding: 18,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    elevation: 6,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  addressRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  addressIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  addressInfo: {
    flex: 1,
  },
  addressText: {
    fontSize: 15,
    color: '#111827',
    marginBottom: 4,
  },
  geoInfo: {
    backgroundColor: '#f3f4f6',
    padding: 10,
    borderRadius: 10,
  },
  geoText: {
    fontSize: 12,
    color: '#6b7280',
  },
});
