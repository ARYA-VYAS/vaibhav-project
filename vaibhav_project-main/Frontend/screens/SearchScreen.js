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
  Dimensions,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Backend API URL
const API_URL = 'http://172.20.10.2:5000';

// ── Date utilities ──────────────────────────
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

const generateDates = (startOffset = 0, count = 60) => {
  const dates = [];
  const today = new Date();
  for (let i = startOffset; i < startOffset + count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(d);
  }
  return dates;
};

const formatDateShort = (d) => `${d.getDate()} ${MONTHS[d.getMonth()]}`;
const formatDateFull = (d) => `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;

const nightsBetween = (a, b) => Math.max(1, Math.round((b - a) / (1000 * 60 * 60 * 24)));

const hotelResults = [
  {
    id: '1',
    name: 'Treebo Tryst Royal Kourt',
    location: 'Mahipalpur, New Delhi',
    price: 4200,
    originalPrice: 5500,
    rating: 4.2,
    reviews: 1250,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
    amenities: ['Free Wifi', 'Breakfast', 'AC'],
  },
  {
    id: '2',
    name: 'Taj Mahal Palace',
    location: 'Colaba, Mumbai',
    price: 25000,
    originalPrice: 32000,
    rating: 4.9,
    reviews: 12400,
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400',
    amenities: ['Free Wifi', 'Spa', 'Pool', 'Restaurant'],
  },
  {
    id: '3',
    name: 'The Leela Ambience',
    location: 'Gurugram, Haryana',
    price: 12000,
    originalPrice: 15000,
    rating: 4.7,
    reviews: 3560,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400',
    amenities: ['Pool', 'Gym', 'Business Center'],
  },
  {
    id: '4',
    name: 'ITC Rajputana',
    location: 'Jaipur, Rajasthan',
    price: 8500,
    originalPrice: 11000,
    rating: 4.6,
    reviews: 4200,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400',
    amenities: ['Free Wifi', 'Pool', 'Heritage'],
  },
  {
    id: '5',
    name: 'Radisson Blu Resort',
    location: 'Cavelossim, Goa',
    price: 9800,
    originalPrice: 13500,
    rating: 4.5,
    reviews: 2890,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400',
    amenities: ['Beach Access', 'Pool', 'Spa'],
  },
  {
    id: '6',
    name: 'The Oberoi Cecil',
    location: 'Shimla, Himachal Pradesh',
    price: 15000,
    originalPrice: 19000,
    rating: 4.8,
    reviews: 1870,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400',
    amenities: ['Mountain View', 'Spa', 'Restaurant'],
  },
  {
    id: '7',
    name: 'Vivanta by Taj',
    location: 'MG Road, Bengaluru',
    price: 7200,
    originalPrice: 9500,
    rating: 4.4,
    reviews: 3120,
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400',
    amenities: ['Free Wifi', 'Restaurant', 'Bar'],
  },
  {
    id: '8',
    name: 'Kumarakom Lake Resort',
    location: 'Kumarakom, Kerala',
    price: 19000,
    originalPrice: 24000,
    rating: 4.8,
    reviews: 4890,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400',
    amenities: ['Lake View', 'Ayurveda Spa', 'Houseboat'],
  },
  {
    id: '9',
    name: 'Sayaji Hotel',
    location: 'Karelibaug, Vadodara',
    price: 5500,
    originalPrice: 7200,
    rating: 4.5,
    reviews: 4200,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
    amenities: ['Pool', 'Spa', 'Multiple Restaurants'],
  },
  {
    id: '10',
    name: 'Grand Mercure Surya Palace',
    location: 'Sayajigunj, Vadodara',
    price: 6800,
    originalPrice: 8500,
    rating: 4.3,
    reviews: 2850,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400',
    amenities: ['Pool', 'Fine Dining', 'Business Center'],
  },
  {
    id: '11',
    name: 'Express Inn',
    location: 'Alkapuri, Vadodara',
    price: 3800,
    originalPrice: 5000,
    rating: 4.1,
    reviews: 1960,
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400',
    amenities: ['Free Wifi', 'Restaurant', 'Parking'],
  },
  {
    id: '12',
    name: 'Welcomhotel by ITC',
    location: 'RC Dutt Road, Vadodara',
    price: 8200,
    originalPrice: 10500,
    rating: 4.6,
    reviews: 3100,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400',
    amenities: ['Pool', 'Spa', 'Restaurant'],
  },
  {
    id: '13',
    name: 'Regenta Resort',
    location: 'Waghodia Road, Vadodara',
    price: 4500,
    originalPrice: 6000,
    rating: 4.2,
    reviews: 1680,
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=400',
    amenities: ['Pool', 'Spa', 'Garden'],
  },
  {
    id: '14',
    name: 'Hotel & Convention Centre',
    location: 'Alkapuri, Vadodara',
    price: 3200,
    originalPrice: 4200,
    rating: 4.0,
    reviews: 1450,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
    amenities: ['Free Wifi', 'Restaurant', 'Parking'],
  },
  {
    id: '15',
    name: 'Hyatt Regency',
    location: 'Ashram Road, Ahmedabad',
    price: 7500,
    originalPrice: 9800,
    rating: 4.6,
    reviews: 4800,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400',
    amenities: ['Pool', 'Spa', 'Rooftop Lounge'],
  },
  {
    id: '16',
    name: 'The House of MG',
    location: 'Lal Darwaja, Ahmedabad',
    price: 6800,
    originalPrice: 8800,
    rating: 4.7,
    reviews: 3650,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400',
    amenities: ['Heritage', 'Restaurant', 'Cultural Tours'],
  },
  {
    id: '17',
    name: 'ITC Narmada',
    location: 'Vastrapur, Ahmedabad',
    price: 12500,
    originalPrice: 16000,
    rating: 4.8,
    reviews: 5200,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400',
    amenities: ['Pool', 'Spa', 'Rooftop Lounge'],
  },
  {
    id: '18',
    name: 'Courtyard by Marriott',
    location: 'Ramdev Nagar, Ahmedabad',
    price: 5800,
    originalPrice: 7500,
    rating: 4.4,
    reviews: 3200,
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400',
    amenities: ['Pool', 'Restaurant', 'Gym'],
  },
  {
    id: '19',
    name: 'Novotel Ahmedabad',
    location: 'SG Highway, Ahmedabad',
    price: 5200,
    originalPrice: 6800,
    rating: 4.3,
    reviews: 2780,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400',
    amenities: ['Pool', 'Restaurant', 'Kids Area'],
  },
  {
    id: '20',
    name: 'Taj Skyline',
    location: 'Airport Circle, Ahmedabad',
    price: 9500,
    originalPrice: 12500,
    rating: 4.5,
    reviews: 2100,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400',
    amenities: ['Pool', 'Spa', 'Airport Transfer'],
  },
  {
    id: '21',
    name: 'Lemon Tree Premier',
    location: 'Navrangpura, Ahmedabad',
    price: 4500,
    originalPrice: 5800,
    rating: 4.2,
    reviews: 1890,
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400',
    amenities: ['Free Wifi', 'Restaurant', 'Gym'],
  },
  {
    id: '22',
    name: 'Fortune Landmark',
    location: 'Usmanpura, Ahmedabad',
    price: 4800,
    originalPrice: 6200,
    rating: 4.3,
    reviews: 2450,
    image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400',
    amenities: ['Restaurant', 'Gym', 'Business Center'],
  },
  {
    id: '23',
    name: 'Tithal Beach Resort',
    location: 'Tithal Beach, Valsad',
    price: 3200,
    originalPrice: 4200,
    rating: 4.0,
    reviews: 1250,
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400',
    amenities: ['Beach Access', 'Restaurant', 'Sea View'],
  },
  {
    id: '24',
    name: 'Hotel Valsad Inn',
    location: 'Station Road, Valsad',
    price: 2200,
    originalPrice: 3000,
    rating: 3.9,
    reviews: 890,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
    amenities: ['Free Wifi', 'Restaurant', 'AC'],
  },
  {
    id: '25',
    name: 'The Green Villa',
    location: 'Abrama Road, Valsad',
    price: 3800,
    originalPrice: 5000,
    rating: 4.2,
    reviews: 720,
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=400',
    amenities: ['Garden', 'Organic Farm', 'Nature Walk'],
  },
  {
    id: '26',
    name: 'Wilson Hills Retreat',
    location: 'Wilson Hills, Valsad',
    price: 4500,
    originalPrice: 5800,
    rating: 4.3,
    reviews: 960,
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400',
    amenities: ['Mountain View', 'Trekking', 'Bonfire'],
  },
];

export default function SearchScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');

  // ── Date state ─────────────────────────────
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0,0,0,0);
  const defaultOut = new Date(tomorrow);
  defaultOut.setDate(tomorrow.getDate() + 2);

  const [checkInDate, setCheckInDate] = useState(tomorrow);
  const [checkOutDate, setCheckOutDate] = useState(defaultOut);
  const [showDateModal, setShowDateModal] = useState(false);
  const [datePickerMode, setDatePickerMode] = useState('checkin'); // 'checkin' | 'checkout'
  const availableDates = generateDates(1, 60);

  const nights = nightsBetween(checkInDate, checkOutDate);

  // ── Guest / room state ─────────────────────
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [rooms, setRooms] = useState(1);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  // ── Search state ───────────────────────────
  const [searchResults, setSearchResults] = useState(hotelResults);
  const [isLoading, setIsLoading] = useState(false);
  const [favorites, setFavorites] = useState({});

  // ── Sort state ─────────────────────────────
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'priceLow' | 'priceHigh' | 'rating'
  const [showSortModal, setShowSortModal] = useState(false);

  const handleSearch = async (query) => {
    setSearchQuery(query);
    
    if (query.length < 2) {
      setSearchResults(hotelResults);
      return;
    }
    
    // Immediately show local results
    const filtered = hotelResults.filter(h => 
      h.name.toLowerCase().includes(query.toLowerCase()) ||
      h.location.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(filtered.length > 0 ? filtered : hotelResults);
    
    // Try API in background with short timeout
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      const response = await fetch(`${API_URL}/api/search?q=${encodeURIComponent(query)}`, {
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      const data = await response.json();
      
      if (data.status === 'success' && data.results.hotels.length > 0) {
        const mappedResults = data.results.hotels.map(hotel => ({
          ...hotel,
          price: hotel.pricePerNight,
          originalPrice: Math.round(hotel.pricePerNight * 1.2),
          amenities: hotel.amenities?.slice(0, 3) || [],
        }));
        setSearchResults(mappedResults);
      }
    } catch (error) {
      // Local results already shown, ignore API error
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

  const getSortedResults = () => {
    const list = [...searchResults];
    switch (sortBy) {
      case 'priceLow':  return list.sort((a, b) => a.price - b.price);
      case 'priceHigh': return list.sort((a, b) => b.price - a.price);
      case 'rating':    return list.sort((a, b) => b.rating - a.rating);
      default:          return list;
    }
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
      },
      checkInDate: checkInDate.toISOString(),
      checkOutDate: checkOutDate.toISOString(),
      guests: { adults, children },
      rooms,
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
            <View style={styles.pricePerNightRow}>
              <Text style={styles.currentPrice}>{formatPrice(hotel.price)}</Text>
              <Text style={styles.perNightLabel}>/night</Text>
            </View>
            <Text style={styles.totalPrice}>{nights} night{nights > 1 ? 's' : ''}: {formatPrice(hotel.price * nights)}</Text>
            <Text style={styles.priceNote}>+ taxes and fees</Text>
          </View>
          <TouchableOpacity style={styles.viewDealButton} onPress={() => handleHotelPress(hotel)}>
            <Text style={styles.viewDealText}>View Deal</Text>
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
            autoFocus={true}
            returnKeyType="search"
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

      {/* Booking Filters */}
      <View style={styles.filtersRow}>
        <TouchableOpacity
          style={[styles.filterChip, styles.filterChipDate]}
          onPress={() => { setDatePickerMode('checkin'); setShowDateModal(true); }}
        >
          <Ionicons name="calendar-outline" size={15} color="#00a680" />
          <Text style={styles.filterTextDate}>{formatDateShort(checkInDate)} — {formatDateShort(checkOutDate)}</Text>
          <View style={styles.nightsBadge}>
            <Text style={styles.nightsBadgeText}>{nights}N</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.filterChip}
          onPress={() => setShowGuestModal(true)}
        >
          <Ionicons name="people-outline" size={15} color="#333" />
          <Text style={styles.filterText}>{rooms}R, {adults + children}G</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.filterChip}
          onPress={() => setShowSortModal(true)}
        >
          <Ionicons name="swap-vertical" size={15} color="#333" />
          <Text style={styles.filterText}>Sort</Text>
        </TouchableOpacity>
      </View>

      {/* Results Header */}
      <View style={styles.resultsHeader}>
        <Text style={styles.resultsCount}>
          {getSortedResults().length} hotels found
          {searchQuery ? ` for "${searchQuery}"` : ''}
          {'  ·  '}{formatDateShort(checkInDate)} – {formatDateShort(checkOutDate)} ({nights} night{nights > 1 ? 's' : ''})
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
          data={getSortedResults()}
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

      {/* ─── Date Picker Modal ─── */}
      <Modal
        visible={showDateModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowDateModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.dateModalContent}>
            {/* Tabs */}
            <View style={styles.dateModalHeader}>
              <Text style={styles.dateModalTitle}>Select Dates</Text>
              <TouchableOpacity onPress={() => setShowDateModal(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <View style={styles.dateTabRow}>
              <TouchableOpacity
                style={[styles.dateTab, datePickerMode === 'checkin' && styles.dateTabActive]}
                onPress={() => setDatePickerMode('checkin')}
              >
                <Text style={styles.dateTabLabel}>CHECK-IN</Text>
                <Text style={[styles.dateTabValue, datePickerMode === 'checkin' && styles.dateTabValueActive]}>
                  {formatDateShort(checkInDate)}
                </Text>
              </TouchableOpacity>
              <View style={styles.dateTabArrow}>
                <Ionicons name="arrow-forward" size={16} color="#00a680" />
                <Text style={styles.dateTabNights}>{nights}N</Text>
              </View>
              <TouchableOpacity
                style={[styles.dateTab, datePickerMode === 'checkout' && styles.dateTabActive]}
                onPress={() => setDatePickerMode('checkout')}
              >
                <Text style={styles.dateTabLabel}>CHECK-OUT</Text>
                <Text style={[styles.dateTabValue, datePickerMode === 'checkout' && styles.dateTabValueActive]}>
                  {formatDateShort(checkOutDate)}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Calendar grid */}
            <ScrollView style={styles.dateGridScroll} showsVerticalScrollIndicator={false}>
              <View style={styles.dateGrid}>
                {availableDates.map((date, idx) => {
                  const isCheckIn = date.toDateString() === checkInDate.toDateString();
                  const isCheckOut = date.toDateString() === checkOutDate.toDateString();
                  const isBetween = date > checkInDate && date < checkOutDate;
                  const isDisabled = datePickerMode === 'checkout' && date <= checkInDate;

                  return (
                    <TouchableOpacity
                      key={idx}
                      style={[
                        styles.dateCell,
                        isCheckIn && styles.dateCellCheckIn,
                        isCheckOut && styles.dateCellCheckOut,
                        isBetween && styles.dateCellBetween,
                        isDisabled && styles.dateCellDisabled,
                      ]}
                      disabled={isDisabled}
                      onPress={() => {
                        if (datePickerMode === 'checkin') {
                          const newCI = new Date(date);
                          newCI.setHours(0,0,0,0);
                          setCheckInDate(newCI);
                          if (newCI >= checkOutDate) {
                            const newCO = new Date(newCI);
                            newCO.setDate(newCI.getDate() + 2);
                            setCheckOutDate(newCO);
                          }
                          setDatePickerMode('checkout');
                        } else {
                          const newCO = new Date(date);
                          newCO.setHours(0,0,0,0);
                          setCheckOutDate(newCO);
                          setShowDateModal(false);
                        }
                      }}
                    >
                      <Text style={styles.dateCellDay}>{DAYS[date.getDay()].charAt(0)}</Text>
                      <Text style={[
                        styles.dateCellNum,
                        (isCheckIn || isCheckOut) && styles.dateCellNumSelected,
                        isDisabled && styles.dateCellNumDisabled,
                      ]}>
                        {date.getDate()}
                      </Text>
                      <Text style={[
                        styles.dateCellMonth,
                        (isCheckIn || isCheckOut) && styles.dateCellMonthSelected,
                      ]}>
                        {MONTHS[date.getMonth()]}
                      </Text>
                      {isCheckIn && <Text style={styles.dateCellTag}>In</Text>}
                      {isCheckOut && <Text style={styles.dateCellTag}>Out</Text>}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>

            <TouchableOpacity style={styles.dateModalDone} onPress={() => setShowDateModal(false)}>
              <Text style={styles.dateModalDoneText}>
                Done  —  {formatDateShort(checkInDate)} to {formatDateShort(checkOutDate)} ({nights} night{nights > 1 ? 's' : ''})
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ─── Sort Modal ─── */}
      <Modal
        visible={showSortModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowSortModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Sort By</Text>
              <TouchableOpacity onPress={() => setShowSortModal(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            {[
              { id: 'default', label: 'Recommended' },
              { id: 'priceLow', label: 'Price: Low to High' },
              { id: 'priceHigh', label: 'Price: High to Low' },
              { id: 'rating', label: 'Rating: High to Low' },
            ].map(opt => (
              <TouchableOpacity
                key={opt.id}
                style={[styles.sortOption, sortBy === opt.id && styles.sortOptionActive]}
                onPress={() => { setSortBy(opt.id); setShowSortModal(false); }}
              >
                <Text style={[styles.sortOptionText, sortBy === opt.id && styles.sortOptionTextActive]}>{opt.label}</Text>
                {sortBy === opt.id && <Ionicons name="checkmark" size={20} color="#00a680" />}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>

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
    gap: 5,
  },
  filterChipDate: {
    backgroundColor: '#f0faf8',
    borderWidth: 1,
    borderColor: '#00a680',
  },
  filterText: {
    fontSize: 13,
    color: '#333',
  },
  filterTextDate: {
    fontSize: 13,
    color: '#00a680',
    fontWeight: '600',
  },
  nightsBadge: {
    backgroundColor: '#00a680',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  nightsBadgeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#fff',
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
  // ── Price per night ──
  pricePerNightRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  perNightLabel: {
    fontSize: 13,
    color: '#666',
    marginLeft: 2,
  },
  totalPrice: {
    fontSize: 13,
    color: '#00a680',
    fontWeight: '600',
    marginTop: 2,
  },
  // ── Date Picker Modal ──
  dateModalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 16,
    maxHeight: '85%',
  },
  dateModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  dateModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  dateTabRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  dateTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#f5f5f5',
  },
  dateTabActive: {
    backgroundColor: '#f0faf8',
    borderWidth: 1.5,
    borderColor: '#00a680',
  },
  dateTabLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#999',
    letterSpacing: 0.5,
  },
  dateTabValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginTop: 2,
  },
  dateTabValueActive: {
    color: '#00a680',
  },
  dateTabArrow: {
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  dateTabNights: {
    fontSize: 11,
    fontWeight: '700',
    color: '#00a680',
    marginTop: 2,
  },
  dateGridScroll: {
    maxHeight: 380,
    paddingHorizontal: 12,
  },
  dateGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    justifyContent: 'flex-start',
  },
  dateCell: {
    width: (SCREEN_WIDTH - 24 - 42) / 7,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#eee',
  },
  dateCellCheckIn: {
    backgroundColor: '#00a680',
    borderColor: '#00a680',
  },
  dateCellCheckOut: {
    backgroundColor: '#00a680',
    borderColor: '#00a680',
  },
  dateCellBetween: {
    backgroundColor: '#e8f8f4',
    borderColor: '#c4ece2',
  },
  dateCellDisabled: {
    opacity: 0.35,
  },
  dateCellDay: {
    fontSize: 9,
    color: '#999',
    fontWeight: '600',
  },
  dateCellNum: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginTop: 1,
  },
  dateCellNumSelected: {
    color: '#fff',
  },
  dateCellNumDisabled: {
    color: '#bbb',
  },
  dateCellMonth: {
    fontSize: 9,
    color: '#999',
  },
  dateCellMonthSelected: {
    color: '#fff',
  },
  dateCellTag: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 1,
  },
  dateModalDone: {
    backgroundColor: '#00a680',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  dateModalDoneText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  // ── Sort Modal ──
  sortOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sortOptionActive: {
    backgroundColor: '#f0faf8',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginHorizontal: -8,
  },
  sortOptionText: {
    fontSize: 16,
    color: '#333',
  },
  sortOptionTextActive: {
    color: '#00a680',
    fontWeight: '600',
  },
});
