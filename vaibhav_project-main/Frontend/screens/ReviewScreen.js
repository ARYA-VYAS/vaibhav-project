import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const reviewActions = [
  { id: '1', icon: 'create-outline', title: 'Write a review' },
  { id: '2', icon: 'bulb-outline', title: 'Share an insider tip' },
  { id: '3', icon: 'camera-outline', title: 'Post photos' },
  { id: '4', icon: 'location-outline', title: 'Add a place' },
];

const recentReviews = [
  {
    id: '1',
    user: 'John D.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    rating: 5,
    title: 'Amazing experience!',
    content: 'The hotel exceeded all our expectations. Staff was incredibly friendly...',
    hotel: 'The Oriental Jade Hotel',
    date: '2 days ago',
  },
  {
    id: '2',
    user: 'Sarah M.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    rating: 4,
    title: 'Great location, minor issues',
    content: 'Perfect location in the heart of the city. Room was clean but...',
    hotel: 'Lotte Hotel Hanoi',
    date: '1 week ago',
  },
];

export default function ReviewScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('write');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Reviews</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'write' && styles.tabActive]}
          onPress={() => setActiveTab('write')}
        >
          <Text style={[styles.tabText, activeTab === 'write' && styles.tabTextActive]}>Write</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'browse' && styles.tabActive]}
          onPress={() => setActiveTab('browse')}
        >
          <Text style={[styles.tabText, activeTab === 'browse' && styles.tabTextActive]}>Browse</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {activeTab === 'write' ? (
          <View style={styles.content}>
            {/* Action Cards */}
            <Text style={styles.sectionTitle}>Share your experience</Text>
            {reviewActions.map((action) => (
              <TouchableOpacity key={action.id} style={styles.actionCard}>
                <View style={styles.actionIcon}>
                  <Ionicons name={action.icon} size={24} color="#00a680" />
                </View>
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Ionicons name="chevron-forward" size={20} color="#999" />
              </TouchableOpacity>
            ))}

            {/* Search for place */}
            <View style={styles.searchSection}>
              <Text style={styles.sectionTitle}>Search for a place to review</Text>
              <View style={styles.searchBox}>
                <Ionicons name="search" size={20} color="#999" />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Hotel, restaurant, attraction..."
                  placeholderTextColor="#999"
                />
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.content}>
            {/* Recent Reviews */}
            <Text style={styles.sectionTitle}>Recent Reviews</Text>
            {recentReviews.map((review) => (
              <View key={review.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Image source={{ uri: review.avatar }} style={styles.avatar} />
                  <View style={styles.reviewUserInfo}>
                    <Text style={styles.userName}>{review.user}</Text>
                    <Text style={styles.reviewDate}>{review.date}</Text>
                  </View>
                  <View style={styles.ratingBadge}>
                    <Ionicons name="star" size={12} color="#fff" />
                    <Text style={styles.ratingText}>{review.rating}</Text>
                  </View>
                </View>
                <Text style={styles.reviewTitle}>{review.title}</Text>
                <Text style={styles.reviewContent}>{review.content}</Text>
                <Text style={styles.reviewHotel}>{review.hotel}</Text>
                <View style={styles.reviewActions}>
                  <TouchableOpacity style={styles.reviewAction}>
                    <Ionicons name="thumbs-up-outline" size={18} color="#666" />
                    <Text style={styles.reviewActionText}>Helpful</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.reviewAction}>
                    <Ionicons name="share-outline" size={18} color="#666" />
                    <Text style={styles.reviewActionText}>Share</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#00a680',
  },
  tabText: {
    fontSize: 16,
    color: '#666',
  },
  tabTextActive: {
    color: '#00a680',
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  actionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  actionTitle: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  searchSection: {
    marginTop: 24,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#333',
  },
  reviewCard: {
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  reviewUserInfo: {
    flex: 1,
    marginLeft: 12,
  },
  userName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  reviewDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00a680',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  reviewTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  reviewContent: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  reviewHotel: {
    fontSize: 13,
    color: '#00a680',
    marginBottom: 12,
  },
  reviewActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
  },
  reviewAction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  reviewActionText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 6,
  },
});
