import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
  Dimensions,
  FlatList,
  ImageBackground,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, FontAwesome5, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// Navigation categories with proper icon names
const categories = [
  { id: '1', name: 'Flights', iconName: 'airplane', iconType: 'Ionicons', isNew: false },
  { id: '2', name: 'Hotels', iconName: 'bed', iconType: 'FontAwesome5', isNew: false },
  { id: '3', name: 'Homestays', iconName: 'home-city', iconType: 'MaterialCommunityIcons', isNew: false, active: true },
  { id: '4', name: 'Packages', iconName: 'gift', iconType: 'Feather', isNew: false },
  { id: '5', name: 'Trains', iconName: 'train', iconType: 'FontAwesome5', isNew: false },
  { id: '6', name: 'Buses', iconName: 'bus', iconType: 'FontAwesome5', isNew: false },
  { id: '7', name: 'Cabs', iconName: 'car', iconType: 'FontAwesome5', isNew: false },
  { id: '8', name: 'Tours', iconName: 'map-marker-alt', iconType: 'FontAwesome5', isNew: true },
  { id: '9', name: 'Visa', iconName: 'id-card', iconType: 'FontAwesome5', isNew: false },
  { id: '10', name: 'Cruise', iconName: 'ship', iconType: 'FontAwesome5', isNew: true },
];

// Popular destinations
const popularDestinations = [
  { id: '1', name: 'Goa', subtitle: 'Homestays - Villas & Apts', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=100' },
  { id: '2', name: 'Mumbai', subtitle: 'Homestays - Villas & Apts', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=100' },
  { id: '3', name: 'Delhi', subtitle: 'Homestays - Villas & Apts', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=100' },
  { id: '4', name: 'Mukteshwar', subtitle: 'Homestays - Villas & Apts', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100' },
  { id: '5', name: 'Gokarna', subtitle: 'Homestays - Villas & Apts', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=100' },
  { id: '6', name: 'Coonoor', subtitle: 'Homestays - Villas & Apts', image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=100' },
];

// Hero images for carousel
const heroImages = [
  'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
];

// Sample hotel data with multiple images
const recommendedHotels = [
  {
    id: '1',
    name: 'The Oriental Jade Hotel',
    rating: 5.0,
    reviews: 5503,
    location: 'Hanoi, Vietnam',
    price: '₹8,500',
    pricePerNight: 8500,
    description: 'Experience luxury at its finest at The Oriental Jade Hotel. Located in the heart of the city, our hotel offers stunning views, world-class amenities, and exceptional service.',
    amenities: ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Parking'],
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
  },
  {
    id: '2',
    name: 'Bespoke Trendy Hotel Hanoi',
    rating: 5.0,
    reviews: 5574,
    location: 'Hanoi, Vietnam',
    price: '₹7,200',
    pricePerNight: 7200,
    description: 'A boutique hotel offering unique design elements and personalized service in the heart of Hanoi.',
    amenities: ['Free WiFi', 'Restaurant', 'Bar', 'Room Service', 'Concierge', 'Laundry'],
    images: [
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400',
  },
  {
    id: '3',
    name: 'Lotte Hotel Hanoi',
    rating: 4.9,
    reviews: 2581,
    location: 'Hanoi, Vietnam',
    price: '₹12,000',
    pricePerNight: 12000,
    description: 'Five-star luxury hotel with panoramic city views and world-class dining options.',
    amenities: ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Parking', 'Business Center'],
    images: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400',
  },
  {
    id: '4',
    name: 'La Siesta Premium Hang Be',
    rating: 5.0,
    reviews: 3625,
    location: 'Hanoi, Vietnam',
    price: '₹9,800',
    pricePerNight: 9800,
    description: 'Elegant boutique hotel combining Vietnamese heritage with modern luxury.',
    amenities: ['Free WiFi', 'Spa', 'Restaurant', 'Room Service', 'Bar', 'Rooftop Terrace'],
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
      'https://images.unsplash.com/photo-1568495248636-6432b97bd949?w=800',
      'https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400',
  },
];

// Experiences data with multiple images
const experiences = [
  {
    id: '1',
    rank: 1,
    city: 'Mexico City',
    title: 'Balloon flight + pick up in CDMX + Breakfast in Cave',
    rating: 4.9,
    reviews: 4706,
    price: '₹13,962',
    images: [
      'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=800',
      'https://images.unsplash.com/photo-1495344517868-8ebaf0a2044a?w=800',
      'https://images.unsplash.com/photo-1532339142463-fd0a8979791a?w=800',
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=400',
  },
  {
    id: '2',
    rank: 2,
    city: 'Rome',
    title: 'Colosseum Arena Floor, Roman Forum and Palatine',
    rating: 4.5,
    reviews: 4035,
    price: '₹5,835',
    images: [
      'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800',
      'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800',
      'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800',
      'https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400',
  },
  {
    id: '3',
    rank: 3,
    city: 'Queenstown',
    title: 'Milford Sound Fly-Cruise-Fly Tour from Queenstown',
    rating: 5.0,
    reviews: 1274,
    price: '₹39,803',
    images: [
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
      'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=800',
      'https://images.unsplash.com/photo-1508108712903-49b7ef9b1df8?w=800',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400',
  },
  {
    id: '4',
    rank: 4,
    city: 'Las Vegas',
    title: 'Grand Canyon West, Hoover Dam Stop and Optional',
    rating: 4.9,
    reviews: 15503,
    price: '₹9,126',
    images: [
      'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=800',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1446160657592-4782fb76fb99?w=800',
      'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=400',
  },
];

const allInclusiveResorts = [
  {
    id: '1',
    name: 'Ikos Dassia',
    rating: 4.9,
    reviews: 4477,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400',
  },
  {
    id: '2',
    name: 'Rixos Premium Belek',
    rating: 4.8,
    reviews: 12850,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400',
  },
  {
    id: '3',
    name: 'Voyage Sorgun',
    rating: 4.8,
    reviews: 10683,
    image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=400',
  },
  {
    id: '4',
    name: 'Voyage Belek Golf & Spa',
    rating: 4.8,
    reviews: 15968,
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=400',
  },
];

// Icon Component
const CategoryIcon = ({ iconName, iconType, size = 24, color = '#666' }) => {
  switch (iconType) {
    case 'Ionicons':
      return <Ionicons name={iconName} size={size} color={color} />;
    case 'FontAwesome5':
      return <FontAwesome5 name={iconName} size={size} color={color} />;
    case 'MaterialCommunityIcons':
      return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
    case 'Feather':
      return <Feather name={iconName} size={size} color={color} />;
    default:
      return <Ionicons name={iconName} size={size} color={color} />;
  }
};

// Category Tab Component
const CategoryTab = ({ category, isActive, onPress }) => (
  <TouchableOpacity 
    style={[styles.categoryTab, isActive && styles.categoryTabActive]} 
    onPress={onPress}
  >
    {category.isNew && <View style={styles.newBadge}><Text style={styles.newBadgeText}>new</Text></View>}
    <CategoryIcon 
      iconName={category.iconName} 
      iconType={category.iconType} 
      size={22} 
      color={isActive ? '#0084ff' : '#666'} 
    />
    <Text style={[styles.categoryName, isActive && styles.categoryNameActive]}>{category.name}</Text>
    {isActive && <View style={styles.categoryUnderline} />}
  </TouchableOpacity>
);

// Destination Card Component
const DestinationCard = ({ destination }) => (
  <TouchableOpacity style={styles.destinationCard}>
    <Image source={{ uri: destination.image }} style={styles.destinationImage} />
    <View style={styles.destinationInfo}>
      <Text style={styles.destinationName}>{destination.name}</Text>
      <Text style={styles.destinationSubtitle}>{destination.subtitle}</Text>
    </View>
  </TouchableOpacity>
);

// Experience Card Component
const ExperienceCard = ({ experience }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  
  return (
    <TouchableOpacity style={styles.experienceCard} activeOpacity={0.9}>
      <View style={styles.experienceImageContainer}>
        <Image source={{ uri: experience.image }} style={styles.experienceImage} />
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => setIsFavorite(!isFavorite)}
        >
          <Ionicons 
            name={isFavorite ? 'heart' : 'heart-outline'} 
            size={18} 
            color={isFavorite ? '#ff4444' : '#333'} 
          />
        </TouchableOpacity>
      </View>
      <View style={styles.experienceRankBadge}>
        <Text style={styles.experienceRank}>{experience.rank}</Text>
      </View>
      <Text style={styles.experienceCity}>{experience.city}</Text>
      <Text style={styles.experienceTitle} numberOfLines={2}>{experience.title}</Text>
      <View style={styles.experienceRatingRow}>
        <Text style={styles.experienceRating}>{experience.rating.toFixed(1)}</Text>
        <View style={styles.ratingDots}>
          {[...Array(5)].map((_, i) => (
            <View
              key={i}
              style={[
                styles.ratingDot,
                i < Math.floor(experience.rating) ? styles.ratingDotFilled : styles.ratingDotEmpty,
              ]}
            />
          ))}
        </View>
        <Text style={styles.experienceReviews}>({experience.reviews.toLocaleString()})</Text>
      </View>
      <Text style={styles.experiencePrice}>from <Text style={styles.priceValue}>{experience.price}</Text></Text>
    </TouchableOpacity>
  );
};

// Hotel Card Component
const HotelCard = ({ hotel, onPress }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 500) + 100);
  
  const handleFavorite = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    setLikeCount(prev => isFavorite ? prev - 1 : prev + 1);
  };
  
  return (
    <TouchableOpacity style={styles.hotelCard} activeOpacity={0.9} onPress={onPress}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: hotel.image }} style={styles.hotelImage} />
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={handleFavorite}
        >
          <Ionicons 
            name={isFavorite ? 'heart' : 'heart-outline'} 
            size={18} 
            color={isFavorite ? '#ff4444' : '#333'} 
          />
        </TouchableOpacity>
        {hotel.images && hotel.images.length > 1 && (
          <View style={styles.imageCount}>
            <Ionicons name="images" size={12} color="#fff" />
            <Text style={styles.imageCountText}>{hotel.images.length}</Text>
          </View>
        )}
      </View>
      <Text style={styles.hotelName} numberOfLines={2}>{hotel.name}</Text>
      <View style={styles.ratingRow}>
        <Text style={styles.ratingText}>{hotel.rating.toFixed(1)}</Text>
        <View style={styles.ratingDots}>
          {[...Array(5)].map((_, i) => (
            <View
              key={i}
              style={[
                styles.ratingDot,
                i < Math.floor(hotel.rating) ? styles.ratingDotFilled : styles.ratingDotEmpty,
              ]}
            />
          ))}
        </View>
        <Text style={styles.reviewsText}>({hotel.reviews.toLocaleString()})</Text>
      </View>
      {hotel.price && (
        <Text style={styles.hotelPrice}>from <Text style={styles.hotelPriceValue}>{hotel.price}</Text>/night</Text>
      )}
      <View style={styles.likeRow}>
        <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={14} color={isFavorite ? '#ff4444' : '#999'} />
        <Text style={styles.likeCount}>{likeCount} likes</Text>
      </View>
    </TouchableOpacity>
  );
};

export default function HomeScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('3');
  const [location, setLocation] = useState('Goa, India');
  const [showBookingSection, setShowBookingSection] = useState(false);

  const handleSearch = () => {
    if (navigation) {
      navigation.navigate('Search');
    }
  };

  const handleGetQuote = () => {
    if (navigation) {
      navigation.navigate('GetQuote');
    }
  };

  const handleHotelPress = (hotel) => {
    if (navigation) {
      navigation.navigate('HotelDetail', { hotel });
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* FIRST PAGE - Find hotels travellers love */}
        <ImageBackground
          source={{ uri: heroImages[0] }}
          style={styles.mainHeroSection}
        >
          <View style={styles.mainHeroOverlay}>
            <Text style={styles.mainHeroTitle}>Find hotels travellers love</Text>
            
            {/* Search Bar */}
            <TouchableOpacity style={styles.mainSearchContainer} onPress={handleSearch}>
              <Ionicons name="search" size={20} color="#999" style={styles.searchIconStyle} />
              <Text style={styles.searchPlaceholder}>Hotel name or destination</Text>
            </TouchableOpacity>
          </View>
          
          {/* Pagination dots */}
          <View style={styles.paginationDots}>
            <View style={[styles.pageDot, styles.pageDotActive]} />
            <View style={styles.pageDot} />
            <View style={styles.pageDot} />
            <View style={styles.pageDot} />
          </View>
        </ImageBackground>

        {/* You might like these section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>You might like these</Text>
          <Text style={styles.sectionSubtitle}>More places to stay in Hoan Kiem</Text>
          
          <FlatList
            data={recommendedHotels}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <HotelCard hotel={item} onPress={() => handleHotelPress(item)} />
            )}
            contentContainerStyle={styles.hotelList}
          />
        </View>

        {/* Travellers' Choice section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Travellers' Choice: All-inclusive resorts</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={allInclusiveResorts}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <HotelCard hotel={item} onPress={() => handleHotelPress(item)} />
            )}
            contentContainerStyle={styles.hotelList}
          />
        </View>

        {/* Button to show booking section */}
        <TouchableOpacity 
          style={styles.bookNowButton}
          onPress={() => setShowBookingSection(!showBookingSection)}
        >
          <Ionicons name="calendar" size={20} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.bookNowButtonText}>
            {showBookingSection ? 'Hide Booking Options' : 'Book Your Stay'}
          </Text>
          <Ionicons 
            name={showBookingSection ? 'chevron-up' : 'chevron-down'} 
            size={20} 
            color="#fff" 
            style={{ marginLeft: 8 }} 
          />
        </TouchableOpacity>

        {/* SECOND PAGE - Booking Section (toggleable) */}
        {showBookingSection && (
          <View style={styles.bookingSection}>
            {/* Category Navigation */}
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false} 
              style={styles.categoryContainer}
              contentContainerStyle={styles.categoryContent}
            >
              {categories.map((category) => (
                <CategoryTab
                  key={category.id}
                  category={category}
                  isActive={activeCategory === category.id}
                  onPress={() => setActiveCategory(category.id)}
                />
              ))}
            </ScrollView>

            {/* Search Form */}
            <View style={styles.searchFormContainer}>
              <Text style={styles.searchFormTitle}>Book your ideal Homestay - Villas, Apartments & more.</Text>
              
              {/* Location Input */}
              <View style={styles.searchInputRow}>
                <View style={styles.searchInputFull}>
                  <View style={styles.inputLabelRow}>
                    <Ionicons name="location-outline" size={14} color="#999" />
                    <Text style={styles.inputLabel}> City, Property Name Or Location</Text>
                  </View>
                  <TextInput
                    style={styles.inputField}
                    value={location}
                    onChangeText={setLocation}
                    placeholder="Enter destination"
                  />
                  <Text style={styles.inputSubtext}>India</Text>
                </View>
              </View>

              {/* Date & Guest Row */}
              <View style={styles.searchInputRow}>
                <TouchableOpacity style={styles.searchInputHalf}>
                  <View style={styles.inputLabelRow}>
                    <Ionicons name="calendar-outline" size={14} color="#999" />
                    <Text style={styles.inputLabel}> Check-In</Text>
                    <Ionicons name="chevron-down" size={12} color="#999" />
                  </View>
                  <Text style={styles.inputFieldText}>Select Date</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.searchInputHalf}>
                  <View style={styles.inputLabelRow}>
                    <Ionicons name="calendar-outline" size={14} color="#999" />
                    <Text style={styles.inputLabel}> Check-Out</Text>
                    <Ionicons name="chevron-down" size={12} color="#999" />
                  </View>
                  <Text style={styles.inputFieldText}>Select Date</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.searchInputRow}>
                <TouchableOpacity style={styles.searchInputHalf}>
                  <View style={styles.inputLabelRow}>
                    <Ionicons name="people-outline" size={14} color="#999" />
                    <Text style={styles.inputLabel}> Guests</Text>
                    <Ionicons name="chevron-down" size={12} color="#999" />
                  </View>
                  <Text style={styles.inputFieldText}>Add Adults & Children</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.searchInputHalf}>
                  <View style={styles.inputLabelRow}>
                    <Ionicons name="pricetag-outline" size={14} color="#999" />
                    <Text style={styles.inputLabel}> Price Per Night</Text>
                    <Ionicons name="chevron-down" size={12} color="#999" />
                  </View>
                  <Text style={styles.inputFieldText}>₹0-₹1500, ₹1500-₹2500...</Text>
                </TouchableOpacity>
              </View>

              {/* Search Button */}
              <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
                <Ionicons name="search" size={18} color="#fff" style={{ marginRight: 8 }} />
                <Text style={styles.searchButtonText}>SEARCH</Text>
              </TouchableOpacity>

              {/* Get Quote Button */}
              <TouchableOpacity style={styles.getQuoteButton} onPress={handleGetQuote}>
                <Ionicons name="document-text" size={18} color="#00a680" style={{ marginRight: 8 }} />
                <Text style={styles.getQuoteButtonText}>GET FREE QUOTE</Text>
              </TouchableOpacity>
            </View>

            {/* Popular Destinations */}
            <View style={styles.destinationsSection}>
              <View style={styles.destinationsGrid}>
                {popularDestinations.map((destination) => (
                  <DestinationCard key={destination.id} destination={destination} />
                ))}
              </View>
            </View>
          </View>
        )}

        {/* Hero Section - Things to do */}
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=800' }}
          style={styles.heroSection}
        >
          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>Book traveller-backed things to do</Text>
            
            {/* Search Bar */}
            <View style={styles.heroSearchContainer}>
              <Ionicons name="search" size={18} color="#999" style={styles.searchIconStyle} />
              <TextInput
                style={styles.heroSearchInput}
                placeholder="Search by destination"
                placeholderTextColor="#999"
              />
            </View>
          </View>
          
          {/* Pagination dots */}
          <View style={styles.paginationDots}>
            <View style={[styles.pageDot, styles.pageDotActive]} />
            <View style={styles.pageDot} />
            <View style={styles.pageDot} />
            <View style={styles.pageDot} />
          </View>
        </ImageBackground>

        {/* Can't-miss experiences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Can't-miss experiences</Text>
          
          <FlatList
            data={experiences}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <ExperienceCard experience={item} />}
            contentContainerStyle={styles.hotelList}
          />
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  // Main Hero Section (First Page)
  mainHeroSection: {
    width: '100%',
    height: 320,
    justifyContent: 'center',
  },
  mainHeroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  mainHeroTitle: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 24,
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  mainSearchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 14,
    width: '100%',
    maxWidth: 420,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
  },
  searchIconStyle: {
    marginRight: 12,
  },
  mainSearchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  // Book Now Button
  bookNowButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0084ff',
    marginHorizontal: 16,
    marginVertical: 20,
    paddingVertical: 16,
    borderRadius: 30,
    shadowColor: '#0084ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  bookNowButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Booking Section
  bookingSection: {
    backgroundColor: '#f8f8f8',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  // Category Navigation Styles
  categoryContainer: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  categoryContent: {
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  categoryTab: {
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginHorizontal: 2,
    position: 'relative',
  },
  categoryTabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#0084ff',
  },
  categoryName: {
    fontSize: 10,
    color: '#666',
    fontWeight: '500',
    marginTop: 6,
  },
  categoryNameActive: {
    color: '#0084ff',
  },
  categoryUnderline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#0084ff',
  },
  newBadge: {
    position: 'absolute',
    top: -4,
    right: 2,
    backgroundColor: '#00c853',
    borderRadius: 8,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  newBadgeText: {
    color: '#fff',
    fontSize: 7,
    fontWeight: 'bold',
  },
  // Search Form Styles
  searchFormContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchFormTitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
  searchInputRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  searchInputFull: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
  },
  searchInputHalf: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 4,
  },
  inputLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  inputLabel: {
    fontSize: 11,
    color: '#999',
  },
  inputField: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0084ff',
  },
  inputFieldText: {
    fontSize: 14,
    color: '#333',
  },
  inputSubtext: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  searchButton: {
    flexDirection: 'row',
    backgroundColor: '#0084ff',
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  getQuoteButton: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    borderWidth: 2,
    borderColor: '#00a680',
  },
  getQuoteButtonText: {
    color: '#00a680',
    fontSize: 16,
    fontWeight: 'bold',
  },
  searchPlaceholder: {
    fontSize: 16,
    color: '#999',
  },
  // Destinations Styles
  destinationsSection: {
    padding: 16,
    backgroundColor: '#fff',
  },
  destinationsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  destinationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    paddingVertical: 8,
  },
  destinationImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 10,
  },
  destinationInfo: {
    flex: 1,
  },
  destinationName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  destinationSubtitle: {
    fontSize: 11,
    color: '#666',
  },
  // Hero Section Styles
  heroSection: {
    width: '100%',
    height: 280,
    justifyContent: 'center',
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  heroSearchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 12,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  heroSearchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  paginationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 15,
  },
  pageDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.5)',
    marginHorizontal: 4,
  },
  pageDotActive: {
    backgroundColor: '#fff',
  },
  // Section Styles
  section: {
    paddingTop: 20,
    paddingBottom: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  seeAllText: {
    fontSize: 14,
    color: '#1a1a1a',
    textDecorationLine: 'underline',
  },
  hotelList: {
    paddingHorizontal: 12,
  },
  // Hotel Card Styles
  hotelCard: {
    width: 170,
    marginHorizontal: 4,
  },
  imageContainer: {
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
  },
  hotelImage: {
    width: 170,
    height: 130,
    borderRadius: 12,
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  hotelName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginTop: 8,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1a1a1a',
    marginRight: 4,
  },
  ratingDots: {
    flexDirection: 'row',
    marginRight: 4,
  },
  ratingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 2,
  },
  ratingDotFilled: {
    backgroundColor: '#00aa6c',
  },
  ratingDotEmpty: {
    backgroundColor: '#ddd',
  },
  reviewsText: {
    fontSize: 12,
    color: '#666',
  },
  // Experience Card Styles
  experienceCard: {
    width: 180,
    marginHorizontal: 4,
  },
  experienceImageContainer: {
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
  },
  experienceImage: {
    width: 180,
    height: 140,
    borderRadius: 12,
  },
  experienceRankBadge: {
    marginTop: 8,
  },
  experienceRank: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  experienceCity: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  experienceTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginTop: 4,
    marginBottom: 4,
    lineHeight: 18,
  },
  experienceRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  experienceRating: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1a1a1a',
    marginRight: 4,
  },
  experienceReviews: {
    fontSize: 12,
    color: '#666',
  },
  experiencePrice: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  priceValue: {
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  // Additional hotel card styles
  imageCount: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  imageCountText: {
    color: '#fff',
    fontSize: 12,
    marginLeft: 4,
    fontWeight: '600',
  },
  hotelPrice: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  hotelPriceValue: {
    fontWeight: 'bold',
    color: '#00a680',
  },
  likeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  likeCount: {
    fontSize: 12,
    color: '#999',
    marginLeft: 4,
  },
});
