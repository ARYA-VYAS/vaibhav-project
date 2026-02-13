import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Platform,
  StatusBar,
  Alert,
  Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getBookings, subscribe } from '../stores/BookingStore';

const currencies = [
  { code: 'INR', name: 'Indian Rupees', symbol: '₹' },
];

const sampleTrips = [
  {
    id: '1',
    name: 'Goa Beach Vacation',
    destination: 'Goa',
    dates: 'Jan 15 - Jan 20, 2026',
    status: 'upcoming',
    budget: '₹45,000',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=200',
    tags: ['beach', 'relaxation', 'nightlife'],
  },
  {
    id: '2',
    name: 'Mumbai Business Trip',
    destination: 'Mumbai',
    dates: 'Feb 5 - Feb 8, 2026',
    status: 'upcoming',
    budget: '₹25,000',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=200',
    tags: ['business', 'city', 'food'],
  },
  {
    id: '3',
    name: 'Rajasthan Heritage Tour',
    destination: 'Jaipur',
    dates: 'Mar 10 - Mar 18, 2026',
    status: 'upcoming',
    budget: '₹65,000',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=200',
    tags: ['heritage', 'culture', 'palace', 'desert'],
  },
  {
    id: '4',
    name: 'Kerala Backwaters Cruise',
    destination: 'Alleppey',
    dates: 'Apr 2 - Apr 7, 2026',
    status: 'upcoming',
    budget: '₹55,000',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=200',
    tags: ['backwaters', 'houseboat', 'nature', 'ayurveda'],
  },
  {
    id: '5',
    name: 'Manali Adventure Trip',
    destination: 'Manali',
    dates: 'May 20 - May 26, 2026',
    status: 'upcoming',
    budget: '₹40,000',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=200',
    tags: ['adventure', 'mountains', 'trekking', 'snow'],
  },
  {
    id: '6',
    name: 'Varanasi Spiritual Journey',
    destination: 'Varanasi',
    dates: 'Jun 8 - Jun 12, 2026',
    status: 'planned',
    budget: '₹20,000',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=200',
    tags: ['spiritual', 'temple', 'ganga', 'culture'],
  },
  {
    id: '7',
    name: 'Andaman Island Getaway',
    destination: 'Port Blair',
    dates: 'Jul 15 - Jul 22, 2026',
    status: 'planned',
    budget: '₹80,000',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=200',
    tags: ['island', 'beach', 'scuba', 'snorkeling'],
  },
  {
    id: '8',
    name: 'Darjeeling Tea Trail',
    destination: 'Darjeeling',
    dates: 'Aug 5 - Aug 10, 2026',
    status: 'planned',
    budget: '₹30,000',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200',
    tags: ['hills', 'tea', 'toy train', 'nature'],
  },
];

export default function MyTripsScreen({ navigation }) {
  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('India');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [bookings, setBookings] = useState(getBookings());

  // Subscribe to booking changes
  useEffect(() => {
    const unsubscribe = subscribe((newBookings) => {
      setBookings(newBookings);
    });
    // Refresh bookings when screen focuses
    setBookings(getBookings());
    return unsubscribe;
  }, []);

  const currentCurrency = currencies.find(c => c.code === selectedCurrency);

  // Filter trips based on search query
  const filteredTrips = useMemo(() => {
    if (!searchQuery.trim()) return sampleTrips;
    const q = searchQuery.toLowerCase().trim();
    return sampleTrips.filter(trip =>
      trip.name.toLowerCase().includes(q) ||
      trip.destination.toLowerCase().includes(q) ||
      trip.dates.toLowerCase().includes(q) ||
      trip.tags.some(tag => tag.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My trips</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => setShowSearch(!showSearch)}
          >
            <Ionicons name={showSearch ? 'close' : 'search'} size={24} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.navigate('Notifications')}
          >
            <Ionicons name="notifications-outline" size={24} color="#333" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      {showSearch && (
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search trips by name, place, tag..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color="#999" />
            </TouchableOpacity>
          )}
        </View>
      )}

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Currency Selector */}
        <TouchableOpacity 
          style={styles.currencySelector}
          onPress={() => setShowCurrencyPicker(!showCurrencyPicker)}
        >
          <View style={styles.currencyLeft}>
            <Text style={styles.currencyCode}>{currentCurrency?.symbol} {selectedCurrency}</Text>
          </View>
          <View style={styles.currencyRight}>
            <Text style={styles.countryText}>{selectedCountry}</Text>
            <Ionicons name="chevron-down" size={20} color="#333" />
          </View>
        </TouchableOpacity>

        {/* Currency Dropdown */}
        {showCurrencyPicker && (
          <View style={styles.currencyDropdown}>
            {currencies.map((currency) => (
              <TouchableOpacity
                key={currency.code}
                style={[
                  styles.currencyOption,
                  selectedCurrency === currency.code && styles.currencyOptionSelected,
                ]}
                onPress={() => {
                  setSelectedCurrency(currency.code);
                  setShowCurrencyPicker(false);
                }}
              >
                <Text style={styles.currencySymbol}>{currency.symbol}</Text>
                <Text style={styles.currencyName}>{currency.name}</Text>
                {selectedCurrency === currency.code && (
                  <Ionicons name="checkmark" size={20} color="#00a680" style={styles.checkIcon} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Trip Actions */}
        <View style={styles.tripActions}>
          <TouchableOpacity style={styles.tripAction} onPress={() => setShowSearch(true)}>
            <Ionicons name="eye-outline" size={22} color="#333" />
            <Text style={styles.tripActionText}>View my trips</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tripAction} onPress={() => navigation.navigate('GetQuote')}>
            <Ionicons name="add-circle-outline" size={22} color="#333" />
            <Text style={styles.tripActionText}>Start a new trip</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tripAction} onPress={() => navigation.navigate('AITripPlanner')}>
            <Ionicons name="sparkles-outline" size={22} color="#333" />
            <Text style={styles.tripActionText}>Create trip with AI</Text>
          </TouchableOpacity>
        </View>

        {/* Bookings from Store */}
        {bookings.length > 0 && (
          <View style={styles.tripsSection}>
            <Text style={styles.sectionTitle}>Your Bookings</Text>
            <Text style={styles.tripCount}>{bookings.length} booking{bookings.length !== 1 ? 's' : ''}</Text>
            {bookings.map((booking) => (
              <TouchableOpacity
                key={booking.id}
                style={[styles.tripCard, { borderLeftWidth: 3, borderLeftColor: '#00a680' }]}
                onPress={() => navigation.navigate('BookingConfirmation', { booking })}
              >
                {booking.hotelImage ? (
                  <Image source={{ uri: booking.hotelImage }} style={styles.tripImage} />
                ) : (
                  <View style={[styles.tripImage, { backgroundColor: '#e8f5e9', justifyContent: 'center', alignItems: 'center' }]}>
                    <Ionicons name="bed" size={28} color="#00a680" />
                  </View>
                )}
                <View style={styles.tripInfo}>
                  <Text style={styles.tripName}>{booking.hotelName}</Text>
                  <Text style={styles.tripDestination}>{booking.location}</Text>
                  <Text style={styles.tripDates}>{booking.checkIn} → {booking.checkOut}</Text>
                  <View style={styles.tripTagRow}>
                    <View style={styles.tripTag}><Text style={styles.tripTagText}>{booking.roomType}</Text></View>
                    <View style={styles.tripTag}><Text style={styles.tripTagText}>{booking.nights}N</Text></View>
                  </View>
                </View>
                <View style={styles.tripRight}>
                  <Text style={styles.tripBudget}>₹{booking.totalPrice?.toLocaleString()}</Text>
                  <View style={[styles.statusBadge, styles.statusUpcoming]}>
                    <Text style={[styles.statusText, { color: '#00a680' }]}>{booking.status}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#999" />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Trips List */}
        <View style={styles.tripsSection}>
          <Text style={styles.sectionTitle}>
            {searchQuery ? `Results for "${searchQuery}"` : 'Your Trips'}
          </Text>
          {filteredTrips.length > 0 && (
            <Text style={styles.tripCount}>{filteredTrips.length} trip{filteredTrips.length !== 1 ? 's' : ''} found</Text>
          )}
          {filteredTrips.map((trip) => (
            <TouchableOpacity
              key={trip.id}
              style={styles.tripCard}
              onPress={() => {
                Alert.alert(
                  trip.name,
                  `📍 ${trip.destination}\n📅 ${trip.dates}\n💰 Budget: ${trip.budget}\n\nStatus: ${trip.status}`,
                  [
                    { text: 'Share', onPress: async () => {
                      try {
                        await Share.share({ message: `Check out my trip: ${trip.name} to ${trip.destination} (${trip.dates}). Budget: ${trip.budget}` });
                      } catch (e) {}
                    }},
                    { text: 'Close', style: 'cancel' },
                  ]
                );
              }}
            >
              <Image source={{ uri: trip.image }} style={styles.tripImage} />
              <View style={styles.tripInfo}>
                <Text style={styles.tripName}>{trip.name}</Text>
                <Text style={styles.tripDestination}>{trip.destination}</Text>
                <Text style={styles.tripDates}>{trip.dates}</Text>
                <View style={styles.tripTagRow}>
                  {trip.tags.slice(0, 3).map((tag, idx) => (
                    <View key={idx} style={styles.tripTag}>
                      <Text style={styles.tripTagText}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>
              <View style={styles.tripRight}>
                <Text style={styles.tripBudget}>{trip.budget}</Text>
                <View style={[styles.statusBadge, trip.status === 'upcoming' ? styles.statusUpcoming : styles.statusPlanned]}>
                  <Text style={styles.statusText}>{trip.status}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#999" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Empty state message */}
        {filteredTrips.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name={searchQuery ? 'search-outline' : 'airplane-outline'} size={60} color="#ddd" />
            <Text style={styles.emptyStateText}>
              {searchQuery ? 'No trips match your search' : 'No trips yet'}
            </Text>
            <Text style={styles.emptyStateSubtext}>
              {searchQuery ? 'Try a different keyword like "beach", "Goa", or "adventure"' : 'Start planning your next adventure!'}
            </Text>
          </View>
        )}

        <View style={{ height: 20 }} />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  headerRight: {
    flexDirection: 'row',
  },
  headerButton: {
    marginLeft: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: '#333',
  },
  currencySelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: 16,
    padding: 16,
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  currencyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencyCode: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  currencyRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryText: {
    fontSize: 16,
    color: '#333',
    marginRight: 8,
  },
  currencyDropdown: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    overflow: 'hidden',
  },
  currencyOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  currencyOptionSelected: {
    backgroundColor: '#e8f5e9',
    borderWidth: 2,
    borderColor: '#00a680',
    borderRadius: 8,
    margin: 4,
  },
  currencySymbol: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    width: 40,
  },
  currencyName: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  checkIcon: {
    marginLeft: 'auto',
  },
  tripActions: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  tripAction: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tripActionText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
  },
  tripsSection: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  tripCount: {
    fontSize: 13,
    color: '#999',
    marginBottom: 14,
  },
  tripCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  tripImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
  },
  tripInfo: {
    flex: 1,
    marginLeft: 12,
  },
  tripName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  tripDestination: {
    fontSize: 13,
    color: '#00a680',
    fontWeight: '500',
    marginTop: 2,
  },
  tripDates: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  tripTagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 6,
  },
  tripTag: {
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginRight: 6,
    marginBottom: 2,
  },
  tripTagText: {
    fontSize: 10,
    color: '#00a680',
    fontWeight: '500',
  },
  tripRight: {
    alignItems: 'flex-end',
    marginLeft: 8,
  },
  tripBudget: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    marginBottom: 8,
  },
  statusUpcoming: {
    backgroundColor: '#e3f2fd',
  },
  statusPlanned: {
    backgroundColor: '#fff3e0',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#333',
    textTransform: 'capitalize',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#bbb',
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});
