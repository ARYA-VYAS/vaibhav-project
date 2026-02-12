import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
  Modal,
  Alert,
  Share,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { addBooking } from '../stores/BookingStore';

const { width } = Dimensions.get('window');

// Generate next 30 dates for picker
const generateDates = (startOffset = 0) => {
  const dates = [];
  const today = new Date();
  for (let i = startOffset; i < startOffset + 30; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(d);
  }
  return dates;
};

const formatDate = (date) => {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
};

const formatDateShort = (date) => {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${date.getDate()} ${months[date.getMonth()]}`;
};

export default function HotelDetailScreen({ navigation, route }) {
  const hotel = route.params?.hotel || {
    id: '1',
    name: 'Taj Lake Palace, Udaipur',
    rating: 4.9,
    reviews: 8320,
    location: 'Udaipur, Rajasthan',
    price: '₹28,000',
    pricePerNight: 28000,
    description: 'Floating majestically on Lake Pichola, this iconic marble palace hotel offers breathtaking views, royal suites, and legendary Taj hospitality in the City of Lakes.',
    amenities: ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Boat Transfer'],
    images: [
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
    ],
  };

  const [isFavorite, setIsFavorite] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedRoomType, setSelectedRoomType] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(null); // 'checkin' or 'checkout'

  // Accept dates & guests from SearchScreen params, otherwise default
  const passedGuests = route.params?.guests;
  const [guests, setGuests] = useState(
    passedGuests ? { adults: passedGuests.adults || 2, children: passedGuests.children || 0 } : { adults: 2, children: 0 }
  );

  const parsedCheckIn = route.params?.checkInDate ? new Date(route.params.checkInDate) : null;
  const parsedCheckOut = route.params?.checkOutDate ? new Date(route.params.checkOutDate) : null;

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0,0,0,0);
  const defaultCheckOut = new Date(tomorrow);
  defaultCheckOut.setDate(tomorrow.getDate() + 3);

  const [checkInDate, setCheckInDate] = useState(parsedCheckIn || tomorrow);
  const [checkOutDate, setCheckOutDate] = useState(parsedCheckOut || defaultCheckOut);

  const nightsBetween = (a, b) => Math.max(1, Math.round((b - a) / (1000 * 60 * 60 * 24)));
  const [nights, setNights] = useState(
    parsedCheckIn && parsedCheckOut ? nightsBetween(parsedCheckIn, parsedCheckOut) : 3
  );

  const availableDates = generateDates(1);

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 50 }).current;
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentImageIndex(viewableItems[0].index);
    }
  }).current;

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out ${hotel.name} in ${hotel.location}! Rated ${hotel.rating}/5 - Starting from ${hotel.price}/night. Book on Travel Agency App!`,
      });
    } catch (e) {
      // User cancelled
    }
  };

  const roomTypes = [
    { id: '1', name: 'Deluxe Room', price: 8500, size: '35 sqm', bed: 'King Bed', maxGuests: 2 },
    { id: '2', name: 'Premium Suite', price: 12500, size: '55 sqm', bed: 'King Bed', maxGuests: 3 },
    { id: '3', name: 'Executive Suite', price: 18000, size: '75 sqm', bed: 'King Bed + Sofa', maxGuests: 4 },
    { id: '4', name: 'Presidential Suite', price: 35000, size: '120 sqm', bed: '2 King Beds', maxGuests: 6 },
  ];

  const handleBookNow = () => {
    setShowBookingModal(true);
  };

  const confirmBooking = () => {
    if (!selectedRoomType) {
      Alert.alert('Select Room', 'Please select a room type to continue');
      return;
    }
    
    const roomCharge = selectedRoomType.price * nights;
    const taxes = Math.round(roomCharge * 0.18);
    const totalPrice = roomCharge + taxes;
    
    const booking = addBooking({
      hotelName: hotel.name,
      hotelImage: hotel.images?.[0],
      location: hotel.location,
      rating: hotel.rating,
      checkIn: formatDate(checkInDate),
      checkOut: formatDate(checkOutDate),
      nights,
      roomType: selectedRoomType.name,
      guests: { adults: guests.adults, children: guests.children },
      roomPrice: roomCharge,
      taxes,
      totalPrice,
    });
    
    setShowBookingModal(false);
    navigation.navigate('BookingConfirmation', { booking });
  };

  const renderImageItem = ({ item, index }) => (
    <Image source={{ uri: item }} style={styles.carouselImage} fadeDuration={300} />
  );

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Carousel */}
        <View style={styles.imageContainer}>
          <FlatList
            data={hotel.images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={renderImageItem}
            onViewableItemsChanged={onViewableItemsChanged}
            viewabilityConfig={viewabilityConfig}
          />
          
          {/* Image Pagination */}
          <View style={styles.imagePagination}>
            {hotel.images.map((_, index) => (
              <View 
                key={index}
                style={[styles.paginationDot, currentImageIndex === index && styles.paginationDotActive]}
              />
            ))}
          </View>

          {/* Back Button */}
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          {/* Favorite Button */}
          <TouchableOpacity 
            style={styles.favoriteButton}
            onPress={() => setIsFavorite(!isFavorite)}
          >
            <Ionicons 
              name={isFavorite ? 'heart' : 'heart-outline'} 
              size={24} 
              color={isFavorite ? '#ff4444' : '#fff'} 
            />
          </TouchableOpacity>

          {/* Share Button */}
          <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
            <Ionicons name="share-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Hotel Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.hotelName}>{hotel.name}</Text>
          
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={16} color="#666" />
            <Text style={styles.locationText}>{hotel.location}</Text>
          </View>

          {/* Rating */}
          <View style={styles.ratingRow}>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={14} color="#fff" />
              <Text style={styles.ratingText}>{hotel.rating}</Text>
            </View>
            <Text style={styles.reviewsText}>({hotel.reviews.toLocaleString()} reviews)</Text>
          </View>

          {/* Price */}
          <View style={styles.infoPriceRow}>
            <Text style={styles.priceLabel}>Starting from</Text>
            <Text style={styles.priceText}>{hotel.price}</Text>
            <Text style={styles.priceNight}>/night</Text>
          </View>

          {/* Description */}
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.description}>{hotel.description}</Text>

          {/* Amenities */}
          <Text style={styles.sectionTitle}>Amenities</Text>
          <View style={styles.amenitiesGrid}>
            {hotel.amenities.map((amenity, index) => (
              <View key={index} style={styles.amenityItem}>
                <Ionicons 
                  name={getAmenityIcon(amenity)} 
                  size={20} 
                  color="#00a680" 
                />
                <Text style={styles.amenityText}>{amenity}</Text>
              </View>
            ))}
          </View>

          {/* Room Types Preview */}
          <Text style={styles.sectionTitle}>Available Rooms</Text>
          {roomTypes.slice(0, 2).map((room) => (
            <View key={room.id} style={styles.roomPreview}>
              <View style={styles.roomInfo}>
                <Text style={styles.roomName}>{room.name}</Text>
                <Text style={styles.roomDetails}>{room.size} • {room.bed}</Text>
              </View>
              <Text style={styles.roomPrice}>₹{room.price.toLocaleString()}/night</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Booking Bar */}
      <SafeAreaView edges={['bottom']} style={styles.bottomBar}>
        <View style={styles.bottomBarContent}>
          <View style={styles.priceInfo}>
            <Text style={styles.bottomPriceLabel}>From</Text>
            <Text style={styles.bottomPrice}>{hotel.price}</Text>
            <Text style={styles.bottomPriceNight}>/night</Text>
          </View>
          <TouchableOpacity style={styles.bookButton} onPress={handleBookNow}>
            <Text style={styles.bookButtonText}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Booking Modal */}
      <Modal
        visible={showBookingModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer} edges={['top']}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Book Your Stay</Text>
            <TouchableOpacity onPress={() => setShowBookingModal(false)}>
              <Ionicons name="close" size={28} color="#333" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            {/* Hotel Summary */}
            <View style={styles.hotelSummary}>
              <Image source={{ uri: hotel.images[0] }} style={styles.summaryImage} />
              <View style={styles.summaryInfo}>
                <Text style={styles.summaryName}>{hotel.name}</Text>
                <Text style={styles.summaryLocation}>{hotel.location}</Text>
              </View>
            </View>

            {/* Check-in / Check-out Date Selector */}
            <View style={styles.selectorSection}>
              <Text style={styles.selectorTitle}>Select Dates</Text>
              <View style={styles.dateSelectionRow}>
                <TouchableOpacity
                  style={[styles.dateBox, showDatePicker === 'checkin' && styles.dateBoxActive]}
                  onPress={() => setShowDatePicker(showDatePicker === 'checkin' ? null : 'checkin')}
                >
                  <Text style={styles.dateBoxLabel}>CHECK-IN</Text>
                  <Text style={styles.dateBoxValue}>{formatDateShort(checkInDate)}</Text>
                  <Ionicons name="calendar-outline" size={18} color="#00a680" />
                </TouchableOpacity>
                <View style={styles.dateArrowBox}>
                  <Ionicons name="arrow-forward" size={18} color="#00a680" />
                  <Text style={styles.nightsLabel}>{nights}N</Text>
                </View>
                <TouchableOpacity
                  style={[styles.dateBox, showDatePicker === 'checkout' && styles.dateBoxActive]}
                  onPress={() => setShowDatePicker(showDatePicker === 'checkout' ? null : 'checkout')}
                >
                  <Text style={styles.dateBoxLabel}>CHECK-OUT</Text>
                  <Text style={styles.dateBoxValue}>{formatDateShort(checkOutDate)}</Text>
                  <Ionicons name="calendar-outline" size={18} color="#00a680" />
                </TouchableOpacity>
              </View>

              {/* Inline Date Picker */}
              {showDatePicker && (
                <View style={styles.datePickerContainer}>
                  <Text style={styles.datePickerTitle}>
                    Select {showDatePicker === 'checkin' ? 'Check-in' : 'Check-out'} Date
                  </Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateChipScroll}>
                    {availableDates.map((date, idx) => {
                      const isSelected = showDatePicker === 'checkin'
                        ? date.toDateString() === checkInDate.toDateString()
                        : date.toDateString() === checkOutDate.toDateString();
                      const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
                      const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
                      
                      // Disable dates before check-in for check-out picker
                      const isDisabled = showDatePicker === 'checkout' && date <= checkInDate;

                      return (
                        <TouchableOpacity
                          key={idx}
                          style={[
                            styles.dateChip,
                            isSelected && styles.dateChipSelected,
                            isDisabled && styles.dateChipDisabled,
                          ]}
                          disabled={isDisabled}
                          onPress={() => {
                            if (showDatePicker === 'checkin') {
                              setCheckInDate(date);
                              // Auto-adjust check-out and nights
                              if (date >= checkOutDate) {
                                const newCheckOut = new Date(date);
                                newCheckOut.setDate(date.getDate() + nights);
                                setCheckOutDate(newCheckOut);
                              } else {
                                const diffTime = checkOutDate - date;
                                setNights(Math.max(1, Math.round(diffTime / (1000 * 60 * 60 * 24))));
                              }
                            } else {
                              setCheckOutDate(date);
                              const diffTime = date - checkInDate;
                              setNights(Math.max(1, Math.round(diffTime / (1000 * 60 * 60 * 24))));
                            }
                            setShowDatePicker(null);
                          }}
                        >
                          <Text style={[styles.dateChipDay, isSelected && styles.dateChipTextSelected]}>
                            {dayNames[date.getDay()]}
                          </Text>
                          <Text style={[styles.dateChipNum, isSelected && styles.dateChipTextSelected]}>
                            {date.getDate()}
                          </Text>
                          <Text style={[styles.dateChipMonth, isSelected && styles.dateChipTextSelected]}>
                            {months[date.getMonth()]}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </ScrollView>
                </View>
              )}
            </View>

            {/* Nights Selector */}
            <View style={styles.selectorSection}>
              <Text style={styles.selectorTitle}>Number of Nights</Text>
              <View style={styles.counterRow}>
                <TouchableOpacity 
                  style={styles.counterButton}
                  onPress={() => {
                    const n = Math.max(1, nights - 1);
                    setNights(n);
                    const co = new Date(checkInDate);
                    co.setDate(checkInDate.getDate() + n);
                    setCheckOutDate(co);
                  }}
                >
                  <Ionicons name="remove" size={20} color="#00a680" />
                </TouchableOpacity>
                <Text style={styles.counterValue}>{nights}</Text>
                <TouchableOpacity 
                  style={styles.counterButton}
                  onPress={() => {
                    const n = nights + 1;
                    setNights(n);
                    const co = new Date(checkInDate);
                    co.setDate(checkInDate.getDate() + n);
                    setCheckOutDate(co);
                  }}
                >
                  <Ionicons name="add" size={20} color="#00a680" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Guests Selector */}
            <View style={styles.selectorSection}>
              <Text style={styles.selectorTitle}>Guests</Text>
              <View style={styles.guestsRow}>
                <View style={styles.guestItem}>
                  <Text style={styles.guestLabel}>Adults</Text>
                  <View style={styles.counterRow}>
                    <TouchableOpacity 
                      style={styles.counterButtonSmall}
                      onPress={() => setGuests({...guests, adults: Math.max(1, guests.adults - 1)})}
                    >
                      <Ionicons name="remove" size={16} color="#00a680" />
                    </TouchableOpacity>
                    <Text style={styles.counterValueSmall}>{guests.adults}</Text>
                    <TouchableOpacity 
                      style={styles.counterButtonSmall}
                      onPress={() => setGuests({...guests, adults: guests.adults + 1})}
                    >
                      <Ionicons name="add" size={16} color="#00a680" />
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.guestItem}>
                  <Text style={styles.guestLabel}>Children</Text>
                  <View style={styles.counterRow}>
                    <TouchableOpacity 
                      style={styles.counterButtonSmall}
                      onPress={() => setGuests({...guests, children: Math.max(0, guests.children - 1)})}
                    >
                      <Ionicons name="remove" size={16} color="#00a680" />
                    </TouchableOpacity>
                    <Text style={styles.counterValueSmall}>{guests.children}</Text>
                    <TouchableOpacity 
                      style={styles.counterButtonSmall}
                      onPress={() => setGuests({...guests, children: guests.children + 1})}
                    >
                      <Ionicons name="add" size={16} color="#00a680" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>

            {/* Room Type Selection */}
            <View style={styles.selectorSection}>
              <Text style={styles.selectorTitle}>Select Room Type</Text>
              {roomTypes.map((room) => (
                <TouchableOpacity 
                  key={room.id}
                  style={[
                    styles.roomOption,
                    selectedRoomType?.id === room.id && styles.roomOptionSelected
                  ]}
                  onPress={() => setSelectedRoomType(room)}
                >
                  <View style={styles.roomOptionInfo}>
                    <Text style={styles.roomOptionName}>{room.name}</Text>
                    <Text style={styles.roomOptionDetails}>{room.size} • {room.bed} • Max {room.maxGuests} guests</Text>
                  </View>
                  <View style={styles.roomOptionPriceContainer}>
                    <Text style={styles.roomOptionPrice}>₹{room.price.toLocaleString()}</Text>
                    <Text style={styles.roomOptionPriceNight}>/night</Text>
                  </View>
                  {selectedRoomType?.id === room.id && (
                    <Ionicons name="checkmark-circle" size={24} color="#00a680" style={styles.roomCheckmark} />
                  )}
                </TouchableOpacity>
              ))}
            </View>

            {/* Price Summary */}
            {selectedRoomType && (
              <View style={styles.priceSummary}>
                <Text style={styles.priceSummaryTitle}>Price Summary</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.priceRowLabel}>{selectedRoomType.name} x {nights} nights</Text>
                  <Text style={styles.priceRowValue}>₹{(selectedRoomType.price * nights).toLocaleString()}</Text>
                </View>
                <View style={styles.priceRow}>
                  <Text style={styles.priceRowLabel}>Taxes & Fees</Text>
                  <Text style={styles.priceRowValue}>₹{Math.round(selectedRoomType.price * nights * 0.18).toLocaleString()}</Text>
                </View>
                <View style={[styles.priceRow, styles.totalRow]}>
                  <Text style={styles.totalLabel}>Total</Text>
                  <Text style={styles.totalValue}>₹{Math.round(selectedRoomType.price * nights * 1.18).toLocaleString()}</Text>
                </View>
              </View>
            )}
          </ScrollView>

          {/* Confirm Button */}
          <View style={styles.modalFooter}>
            <TouchableOpacity style={styles.confirmButton} onPress={confirmBooking}>
              <Text style={styles.confirmButtonText}>Confirm Booking</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
}

function getAmenityIcon(amenity) {
  const icons = {
    'Free WiFi': 'wifi',
    'Pool': 'water',
    'Spa': 'flower',
    'Restaurant': 'restaurant',
    'Gym': 'fitness',
    'Room Service': 'bed',
    'Bar': 'wine',
    'Parking': 'car',
    'Boat Transfer': 'boat',
    'Business Center': 'briefcase',
    'Banquet Hall': 'people',
    'Kids Club': 'happy',
    'Golf': 'golf',
    'Private Beach': 'umbrella',
    'Lake View': 'water',
    'Ayurveda Spa': 'leaf',
    'Houseboat': 'boat',
    'Mountain View': 'mountain',
    'Trekking': 'walk',
    'Yoga': 'body',
    'Nature Trails': 'trail-sign',
    'Library': 'book',
    'Cycling': 'bicycle',
    'Plantation Walk': 'leaf',
    'Private Pool': 'water',
    'Rooftop Lounge': 'wine',
    'Multiple Restaurants': 'restaurant',
    'Fine Dining': 'restaurant',
  };
  return icons[amenity] || 'checkmark-circle';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imageContainer: {
    position: 'relative',
    height: 300,
  },
  carouselImage: {
    width: width,
    height: 300,
  },
  imagePagination: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    flexDirection: 'row',
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.5)',
    marginHorizontal: 4,
  },
  paginationDotActive: {
    backgroundColor: '#fff',
    width: 20,
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 40,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 40,
    right: 70,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 40,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContainer: {
    padding: 20,
  },
  hotelName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  locationText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00a680',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  ratingText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    marginLeft: 4,
  },
  reviewsText: {
    color: '#666',
    fontSize: 14,
    marginLeft: 8,
  },
  infoPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 20,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  priceText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00a680',
  },
  priceNight: {
    fontSize: 14,
    color: '#666',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 16,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  amenityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    paddingVertical: 8,
  },
  amenityText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
  },
  roomPreview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  roomInfo: {
    flex: 1,
  },
  roomName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  roomDetails: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  roomPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00a680',
  },
  bottomBar: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  bottomBarContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  priceInfo: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  bottomPriceLabel: {
    fontSize: 12,
    color: '#666',
    marginRight: 4,
  },
  bottomPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  bottomPriceNight: {
    fontSize: 12,
    color: '#666',
  },
  bookButton: {
    backgroundColor: '#00a680',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 30,
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  hotelSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  summaryImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  summaryInfo: {
    marginLeft: 12,
    flex: 1,
  },
  summaryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  summaryLocation: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  selectorSection: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  selectorTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#00a680',
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginHorizontal: 32,
  },
  guestsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  guestItem: {
    alignItems: 'center',
  },
  guestLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  counterButtonSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#00a680',
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterValueSmall: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginHorizontal: 20,
  },
  roomOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    marginBottom: 12,
  },
  roomOptionSelected: {
    borderColor: '#00a680',
    backgroundColor: '#f0faf8',
  },
  roomOptionInfo: {
    flex: 1,
  },
  roomOptionName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  roomOptionDetails: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  roomOptionPriceContainer: {
    alignItems: 'flex-end',
  },
  roomOptionPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00a680',
  },
  roomOptionPriceNight: {
    fontSize: 11,
    color: '#666',
  },
  roomCheckmark: {
    marginLeft: 12,
  },
  priceSummary: {
    paddingVertical: 20,
    marginBottom: 100,
  },
  priceSummaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  priceRowLabel: {
    fontSize: 14,
    color: '#666',
  },
  priceRowValue: {
    fontSize: 14,
    color: '#1a1a1a',
  },
  totalRow: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00a680',
  },
  modalFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  confirmButton: {
    backgroundColor: '#00a680',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  dateSelectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dateBox: {
    flex: 1,
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    backgroundColor: '#f8f9fa',
  },
  dateBoxActive: {
    borderColor: '#00a680',
    backgroundColor: '#f0faf8',
  },
  dateBoxLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#999',
    letterSpacing: 1,
  },
  dateBoxValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginVertical: 4,
  },
  dateArrowBox: {
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  nightsLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#00a680',
    marginTop: 2,
  },
  datePickerContainer: {
    marginTop: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 12,
  },
  datePickerTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  dateChipScroll: {
    flexDirection: 'row',
  },
  dateChip: {
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#fff',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    minWidth: 60,
  },
  dateChipSelected: {
    backgroundColor: '#00a680',
    borderColor: '#00a680',
  },
  dateChipDisabled: {
    opacity: 0.35,
  },
  dateChipDay: {
    fontSize: 11,
    color: '#999',
    fontWeight: '500',
  },
  dateChipNum: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginVertical: 2,
  },
  dateChipMonth: {
    fontSize: 11,
    color: '#666',
  },
  dateChipTextSelected: {
    color: '#fff',
  },
});
