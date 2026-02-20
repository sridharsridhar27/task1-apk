import React from 'react';
import { View, StyleSheet } from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

export default function UserSkeleton() {
  return (
    <View style={styles.container}>
      <SkeletonPlaceholder
        borderRadius={4}
        backgroundColor="#ffffff33"
        highlightColor="#ffffff55">

        {/* Header Skeleton */}
        <View style={styles.header}>
          <View style={styles.titleSkeleton} />
          <View style={styles.subtitleSkeleton} />
        </View>

        {/* Search Bar Skeleton */}
        <View style={styles.searchSkeleton} />

        {/* Card Skeletons */}
        {[1, 2, 3].map((index) => (
          <View key={index} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.avatar} />
              <View style={styles.cardInfo}>
                <View style={styles.name} />
                <View style={styles.email} />
              </View>
            </View>
            <View style={styles.cardFooter}>
              <View style={styles.company} />
            </View>
          </View>
        ))}
      </SkeletonPlaceholder>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  titleSkeleton: {
    width: 200,
    height: 32,
    marginBottom: 8,
    borderRadius: 8,
  },
  subtitleSkeleton: {
    width: 150,
    height: 14,
    borderRadius: 7,
  },
  searchSkeleton: {
    height: 50,
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 25,
  },
  card: {
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 18,
    borderRadius: 20,
    backgroundColor: '#ffffff22',
  },
  cardHeader: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 14,
  },
  cardInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    width: '70%',
    height: 18,
    borderRadius: 9,
    marginBottom: 8,
  },
  email: {
    width: '90%',
    height: 13,
    borderRadius: 6.5,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  company: {
    width: 120,
    height: 28,
    borderRadius: 14,
  },
});
