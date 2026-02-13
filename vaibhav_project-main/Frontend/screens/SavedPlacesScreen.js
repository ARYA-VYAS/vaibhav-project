import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Alert,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const INITIAL_SAVED = [
  {
    id: 's1',
    name: 'Taj Lake Palace',
    location: 'Udaipur, Rajasthan',
    price: '₹28,000',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400',
    savedDate: '10 Jan 2026',
  },
  {
    id: 's2',
    name: 'Sayaji Hotel',
    location: 'Karelibaug, Vadodara',
    price: '₹5,500',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
    savedDate: '22 Dec 2025',
  },
  {
    id: 's3',
    name: 'The Oberoi, Mumbai',
    location: 'Marine Drive, Mumbai',
    price: '₹22,000',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400',
    savedDate: '05 Feb 2026',
  },
  {
    id: 's4',
    name: 'Hyatt Regency',
    location: 'Ashram Road, Ahmedabad',
    price: '₹7,500',
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400',
    savedDate: '28 Jan 2026',
  },
  {
    id: 's5',
    name: 'Radisson Blu Resort',
    location: 'Cavelossim, Goa',
    price: '₹9,800',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400',
    savedDate: '15 Jan 2026',
  },
  {
    id: 's6',
    name: 'Valsad Woodlands Resort',
    location: 'Tithal Beach, Valsad',
    price: '₹3,200',
    rating: 4.1,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400',
    savedDate: '01 Feb 2026',
  },
];

export default function SavedPlacesScreen({ navigation }) {
  const [savedPlaces, setSavedPlaces] = useState(INITIAL_SAVED);

  const handleRemove = (id, name) => {
    Alert.alert(
      'Remove Saved Place',
      `Remove "${name}" from your saved places?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            setSavedPlaces((prev) => prev.filter((p) => p.id !== id));
          },
        },
      ]
    );
  };

  const handleClearAll = () => {
    Alert.alert(
      'Clear All Saved Places',
      'Are you sure you want to remove all saved places?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => setSavedPlaces([]),
        },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('HotelDetail', {
          hotel: {
            id: item.id,
            name: item.name,
            location: item.location,
            price: parseInt(item.price.replace(/[₹,]/g, '')),
            rating: item.rating,
            image: item.image,
          },
        })
      }
      activeOpacity={0.85}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>
          <TouchableOpacity onPress={() => handleRemove(item.id, item.name)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons name="heart" size={22} color="#ff4444" />
          </TouchableOpacity>
        </View>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={14} color="#666" />
          <Text style={styles.cardLocation}>{item.location}</Text>
        </View>
        <View style={styles.cardFooter}>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={13} color="#FFB800" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
          <Text style={styles.cardPrice}>{item.price}<Text style={styles.perNight}>/night</Text></Text>
        </View>
        <Text style={styles.savedDate}>Saved on {item.savedDate}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="heart-outline" size={80} color="#ddd" />
      <Text style={styles.emptyTitle}>No Saved Places</Text>
      <Text style={styles.emptySubtitle}>
        Tap the heart icon on hotels to save them here for quick access.
      </Text>
      <TouchableOpacity
        style={styles.exploreBtn}
        onPress={() => navigation.navigate('Search')}
      >
        <Text style={styles.exploreBtnText}>Explore Hotels</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Saved Places</Text>
        {savedPlaces.length > 0 ? (
          <TouchableOpacity onPress={handleClearAll}>
            <Text style={styles.clearText}>Clear All</Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: 60 }} />
        )}
      </View>

      {/* Count */}
      {savedPlaces.length > 0 && (
        <View style={styles.countBar}>
          <Ionicons name="heart" size={16} color="#00a680" />
          <Text style={styles.countText}>{savedPlaces.length} saved places</Text>
        </View>
      )}

      <FlatList
        data={savedPlaces}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={savedPlaces.length === 0 ? styles.emptyList : styles.list}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  clearText: {
    fontSize: 14,
    color: '#ff4444',
    fontWeight: '600',
  },
  countBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#f8f9fa',
    gap: 6,
  },
  countText: {
    fontSize: 14,
    color: '#444',
    fontWeight: '500',
  },
  list: {
    padding: 16,
    gap: 14,
  },
  emptyList: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#f0f0f0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    marginBottom: 2,
  },
  cardImage: {
    width: 110,
    height: 130,
  },
  cardContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1a1a1a',
    flex: 1,
    marginRight: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    gap: 3,
  },
  cardLocation: {
    fontSize: 12,
    color: '#666',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0faf8',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    gap: 3,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#00a680',
  },
  cardPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#00a680',
  },
  perNight: {
    fontSize: 11,
    fontWeight: '400',
    color: '#999',
  },
  savedDate: {
    fontSize: 11,
    color: '#aaa',
    marginTop: 4,
  },
  emptyContainer: {
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  exploreBtn: {
    backgroundColor: '#00a680',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 30,
    marginTop: 24,
  },
  exploreBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
