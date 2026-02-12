import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  Modal,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

// Backend API URL - change this to your actual backend URL
const API_URL = 'http://172.20.10.2:5000';

const hotelResults = [
  {
    id: '1',
    name: 'Treebo Tryst Royal Kourt',
    location: 'Mahipalpur, India',
    price: 74200,
    originalPrice: 89000,
    rating: 4.5,
    reviews: 1250,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
    amenities: ['Free Wifi', 'Breakfast', 'Pool'],
  },
  {
    id: '2',
    name: 'Hotel Grand Palace',
    location: 'Connaught Place, Delhi',
    price: 95000,
    originalPrice: 120000,
    rating: 4.8,
    reviews: 2340,
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400',
    amenities: ['Free Wifi', 'Spa', 'Restaurant'],
  },
  {
    id: '3',
    name: 'The Leela Ambience',
    location: 'Gurgaon, India',
    price: 156000,
    originalPrice: 180000,
    rating: 4.9,
    reviews: 3560,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400',
    amenities: ['Pool', 'Gym', 'Business Center'],
  },
];

export default function SearchScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [rooms, setRooms] = useState(1);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [searchResults, setSearchResults] = useState(hotelResults);
  const [isLoading, setIsLoading] = useState(false);
  const [favorites, setFavorites] = useState({});

  const handleSearch = async (query) => {
    setSearchQuery(query);
    
    if (query.length < 2) {
      setSearchResults(hotelResults);
      return;
    }
    
    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/search?q=${encodeURIComponent(query)}`);
      const data = await response.json();
      
      if (data.status === 'success' && data.results.hotels.length > 0) {
        // Map backend data to frontend format
        const mappedResults = data.results.hotels.map(hotel => ({
          ...hotel,
          price: hotel.pricePerNight,
          originalPrice: Math.round(hotel.pricePerNight * 1.2),
          amenities: hotel.amenities?.slice(0, 3) || [],
        }));
        setSearchResults(mappedResults);
      } else {
        // Fall back to local filtering
        const filtered = hotelResults.filter(h => 
          h.name.toLowerCase().includes(query.toLowerCase()) ||
          h.location.toLowerCase().includes(query.toLowerCase())
        );
        setSearchResults(filtered.length > 0 ? filtered : hotelResults);
      }
    } catch (error) {
      // Fall back to local filtering on error
      const filtered = hotelResults.filter(h => 
        h.name.toLowerCase().includes(query.toLowerCase()) ||
        h.location.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(filtered.length > 0 ? filtered : hotelResults);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFavorite = (hotelId) => {
    setFavorites(prev => ({
      ...prev,
      [hotelId]: !prev[hotelId]
    }));
  };

  const formatPrice = (price) => {
    return '₹' + price.toLocaleString('en-IN');
  };

  const handleHotelPress = (hotel) => {
    navigation.navigate('HotelDetail', { 
      hotel: {
        ...hotel,
        price: formatPrice(hotel.price),
        pricePerNight: hotel.price,
        images: hotel.images || [hotel.image],
        description: hotel.description || 'Experience luxury and comfort at this amazing hotel.',
        amenities: hotel.amenities || ['Free WiFi', 'Pool', 'Restaurant'],
      }
    });
  };

  const HotelCard = ({ hotel }) => (
    <TouchableOpacity style={styles.hotelCard} onPress={() => handleHotelPress(hotel)}>
      <Image source={{ uri: hotel.image }} style={styles.hotelImage} />
      <View style={styles.hotelInfo}>
        <View style={styles.hotelHeader}>
          <Text style={styles.hotelName} numberOfLines={1}>{hotel.name}</Text>
          <TouchableOpacity 
            style={styles.favoriteBtn}
            onPress={() => toggleFavorite(hotel.id)}
          >
            <Ionicons 
              name={favorites[hotel.id] ? 'heart' : 'heart-outline'} 
              size={22} 
              color={favorites[hotel.id] ? '#ff4444' : '#333'} 
            />
          </TouchableOpacity>
        </View>
        <Text style={styles.hotelLocation}>{hotel.location}</Text>
        
        <View style={styles.ratingRow}>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>{hotel.rating}</Text>
          </View>
          <View style={styles.ratingDots}>
            {[...Array(5)].map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  i < Math.floor(hotel.rating) ? styles.dotFilled : styles.dotEmpty,
                ]}
              />
            ))}
          </View>
          <Text style={styles.reviewsText}>({hotel.reviews.toLocaleString()})</Text>
        </View>

        <View style={styles.amenitiesRow}>
          {hotel.amenities.map((amenity, index) => (
            <View key={index} style={styles.amenityTag}>
              <Text style={styles.amenityText}>{amenity}</Text>
            </View>
          ))}
        </View>

        <View style={styles.priceRow}>
          <View>
            <Text style={styles.originalPrice}>{formatPrice(hotel.originalPrice)}</Text>
            <Text style={styles.currentPrice}>{formatPrice(hotel.price)}</Text>
            <Text style={styles.priceNote}>+ taxes and fees</Text>
          </View>
          <TouchableOpacity style={styles.viewDealButton}>
            <Text style={styles.viewDealText}>View deal</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Search Header */}
      <View style={styles.searchHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={18} color="#999" />
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={handleSearch}
            placeholder="Search hotels, destinations..."
            placeholderTextColor="#999"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Ionicons name="close-circle" size={18} color="#999" />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity>
          <Ionicons name="options-outline" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Filters */}
      <View style={styles.filtersRow}>
        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterText}>Dates</Text>
          <Ionicons name="chevron-down" size={16} color="#333" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.filterChip}
          onPress={() => setShowGuestModal(true)}
        >
          <Text style={styles.filterText}>{rooms} Room, {adults} Guests</Text>
          <Ionicons name="chevron-down" size={16} color="#333" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterText}>Filters</Text>
          <Ionicons name="filter" size={16} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Results Header */}
      <View style={styles.resultsHeader}>
        <Text style={styles.resultsCount}>
          {searchResults.length} hotels found
          {searchQuery && ` for "${searchQuery}"`}
        </Text>
      </View>

      {/* Results */}
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#00a680" />
          <Text style={styles.loadingText}>Searching...</Text>
        </View>
      ) : (
        <FlatList
          data={searchResults}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <HotelCard hotel={item} />}
          contentContainerStyle={styles.resultsList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="search-outline" size={60} color="#ddd" />
              <Text style={styles.emptyText}>No hotels found</Text>
              <Text style={styles.emptySubtext}>Try a different search term</Text>
            </View>
          }
        />
      )}

      {/* Guest Selection Modal */}
      <Modal
        visible={showGuestModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowGuestModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Rooms/Guests</Text>
              <Text style={styles.modalSubtitle}>{rooms} Room, {adults} Guests</Text>
              <TouchableOpacity 
                style={styles.modalClose}
                onPress={() => setShowGuestModal(false)}
              >
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            {/* Rooms */}
            <View style={styles.counterRow}>
              <Text style={styles.counterLabel}>Rooms</Text>
              <View style={styles.counterControls}>
                <TouchableOpacity 
                  style={styles.counterBtn}
                  onPress={() => setRooms(Math.max(1, rooms - 1))}
                >
                  <Ionicons name="remove" size={20} color="#333" />
                </TouchableOpacity>
                <Text style={styles.counterValue}>{rooms}</Text>
                <TouchableOpacity 
                  style={[styles.counterBtn, styles.counterBtnActive]}
                  onPress={() => setRooms(rooms + 1)}
                >
                  <Ionicons name="add" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
              <TouchableOpacity style={styles.viewDealSmall}>
                <Text style={styles.viewDealSmallText}>View deal</Text>
              </TouchableOpacity>
            </View>

            {/* Adults */}
            <View style={styles.counterRow}>
              <Text style={styles.counterLabel}>Adults</Text>
              <View style={styles.counterControls}>
                <TouchableOpacity 
                  style={styles.counterBtn}
                  onPress={() => setAdults(Math.max(1, adults - 1))}
                >
                  <Ionicons name="remove" size={20} color="#333" />
                </TouchableOpacity>
                <Text style={styles.counterValue}>{adults}</Text>
                <TouchableOpacity 
                  style={[styles.counterBtn, styles.counterBtnActive]}
                  onPress={() => setAdults(adults + 1)}
                >
                  <Ionicons name="add" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
              <TouchableOpacity style={styles.viewDealSmall}>
                <Text style={styles.viewDealSmallText}>View deal</Text>
              </TouchableOpacity>
            </View>

            {/* Children */}
            <View style={styles.counterRow}>
              <Text style={styles.counterLabel}>Children</Text>
              <View style={styles.counterControls}>
                <TouchableOpacity 
                  style={styles.counterBtn}
                  onPress={() => setChildren(Math.max(0, children - 1))}
                >
                  <Ionicons name="remove" size={20} color="#333" />
                </TouchableOpacity>
                <Text style={styles.counterValue}>{children}</Text>
                <TouchableOpacity 
                  style={[styles.counterBtn, styles.counterBtnActive]}
                  onPress={() => setChildren(children + 1)}
                >
                  <Ionicons name="add" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
              <TouchableOpacity style={styles.viewDealSmall}>
                <Text style={styles.viewDealSmallText}>View deal</Text>
              </TouchableOpacity>
            </View>

            {/* Update Button */}
            <TouchableOpacity 
              style={styles.updateButton}
              onPress={() => setShowGuestModal(false)}
            >
              <Text style={styles.updateButtonText}>Update</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    marginHorizontal: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: '#333',
  },
  filtersRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  filterText: {
    fontSize: 14,
    color: '#333',
    marginRight: 4,
  },
  resultsHeader: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  resultsCount: {
    fontSize: 14,
    color: '#666',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
  },
  resultsList: {
    padding: 16,
  },
  hotelCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  hotelImage: {
    width: '100%',
    height: 180,
  },
  hotelInfo: {
    padding: 16,
  },
  hotelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  hotelName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    flex: 1,
    marginRight: 8,
  },
  favoriteBtn: {
    padding: 4,
  },
  hotelLocation: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  ratingBadge: {
    backgroundColor: '#00aa6c',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  ratingText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  ratingDots: {
    flexDirection: 'row',
    marginLeft: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 2,
  },
  dotFilled: {
    backgroundColor: '#00aa6c',
  },
  dotEmpty: {
    backgroundColor: '#ddd',
  },
  reviewsText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  amenitiesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },
  amenityTag: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 8,
    marginBottom: 4,
  },
  amenityText: {
    fontSize: 12,
    color: '#666',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  originalPrice: {
    fontSize: 14,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  currentPrice: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  priceNote: {
    fontSize: 12,
    color: '#999',
  },
  viewDealButton: {
    backgroundColor: '#ffb300',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  viewDealText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalHeader: {
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 12,
    color: '#999',
  },
  modalSubtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 4,
  },
  modalClose: {
    position: 'absolute',
    right: 0,
    top: 0,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  counterLabel: {
    fontSize: 16,
    color: '#333',
    width: 80,
  },
  counterControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  counterBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterBtnActive: {
    backgroundColor: '#00aa6c',
  },
  counterValue: {
    fontSize: 18,
    fontWeight: '600',
    marginHorizontal: 20,
    minWidth: 24,
    textAlign: 'center',
  },
  viewDealSmall: {
    backgroundColor: '#ffb300',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  viewDealSmallText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  updateButton: {
    backgroundColor: '#00aa6c',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  updateButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});
