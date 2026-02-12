import React, { useState, useRef, useEffect, useCallback } from 'react';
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
  Animated,
  Linking,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, FontAwesome5, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;
const cardWidth = isSmallDevice ? SCREEN_WIDTH * 0.42 : Math.min(170, SCREEN_WIDTH * 0.44);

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
  { id: '1', name: 'Goa', subtitle: 'Beaches - Resorts & Villas', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=100' },
  { id: '2', name: 'Mumbai', subtitle: 'City Hotels & Homestays', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=100' },
  { id: '3', name: 'Delhi', subtitle: 'Heritage Hotels & Stays', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=100' },
  { id: '4', name: 'Jaipur', subtitle: 'Palace Hotels & Havelis', image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=100' },
  { id: '5', name: 'Shimla', subtitle: 'Hill Resorts & Cottages', image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=100' },
  { id: '6', name: 'Udaipur', subtitle: 'Lake Hotels & Palaces', image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=100' },
];

// Hero images for carousel - Iconic Indian destinations
const heroImages = [
  'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800',  // Taj Mahal
  'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800',  // Jaipur
  'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800',  // Goa Beach
  'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',  // Kerala Backwaters
];

// Hero captions for each slide
const heroSlides = [
  { image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800', title: 'Discover Incredible India' },
  { image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800', title: 'Royal Rajasthan Awaits' },
  { image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800', title: 'Beach Bliss in Goa' },
  { image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800', title: 'Serene Kerala Backwaters' },
];

// Sample hotel data with multiple images - Indian Hotels
const recommendedHotels = [
  {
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
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
  },
  {
    id: '2',
    name: 'The Oberoi, Mumbai',
    rating: 4.8,
    reviews: 6450,
    location: 'Marine Drive, Mumbai',
    price: '₹22,000',
    pricePerNight: 22000,
    description: 'Overlooking the Arabian Sea and the iconic Marine Drive, The Oberoi Mumbai combines contemporary luxury with impeccable service.',
    amenities: ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Parking'],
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
    name: 'ITC Grand Chola, Chennai',
    rating: 4.9,
    reviews: 5280,
    location: 'Guindy, Chennai',
    price: '₹18,500',
    pricePerNight: 18500,
    description: 'Inspired by the magnificent Chola dynasty, this grand luxury hotel features palatial architecture, award-winning restaurants, and world-class amenities.',
    amenities: ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Business Center'],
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
    name: 'The Leela Palace, Delhi',
    rating: 4.9,
    reviews: 7150,
    location: 'Chanakyapuri, New Delhi',
    price: '₹32,000',
    pricePerNight: 32000,
    description: 'Set amidst lush gardens in the diplomatic enclave, The Leela Palace New Delhi epitomizes grandeur with its Lutyens-inspired architecture and opulent interiors.',
    amenities: ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Room Service', 'Bar', 'Rooftop Lounge'],
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
      'https://images.unsplash.com/photo-1568495248636-6432b97bd949?w=800',
      'https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400',
  },
];

// Experiences data with multiple images - Indian Experiences
const experiences = [
  {
    id: '1',
    rank: 1,
    city: 'Jaipur',
    title: 'Amer Fort & City Palace Tour with Elephant Ride',
    rating: 4.9,
    reviews: 6820,
    price: '₹3,500',
    images: [
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800',
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800',
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800',
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400',
  },
  {
    id: '2',
    rank: 2,
    city: 'Varanasi',
    title: 'Sunrise Boat Ride on Ganges + Aarti Ceremony',
    rating: 4.8,
    reviews: 4530,
    price: '₹1,800',
    images: [
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800',
      'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800',
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800',
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=400',
  },
  {
    id: '3',
    rank: 3,
    city: 'Kerala',
    title: 'Alleppey Houseboat Cruise with Kerala Meals',
    rating: 4.9,
    reviews: 3890,
    price: '₹8,500',
    images: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400',
  },
  {
    id: '4',
    rank: 4,
    city: 'Rishikesh',
    title: 'White Water Rafting + Bungee Jump Adventure',
    rating: 4.7,
    reviews: 5210,
    price: '₹4,200',
    images: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400',
  },
];

const allInclusiveResorts = [
  {
    id: '1',
    name: 'Taj Exotica, Goa',
    rating: 4.9,
    reviews: 6540,
    price: '₹24,000',
    pricePerNight: 24000,
    location: 'Benaulim, South Goa',
    description: 'Mediterranean-style luxury resort set along Benaulim Beach with lush tropical gardens, a 56-metre pool, and signature Jiva Spa.',
    amenities: ['Private Beach', 'Pool', 'Spa', 'Restaurant', 'Golf', 'Kids Club'],
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400',
  },
  {
    id: '2',
    name: 'Kumarakom Lake Resort, Kerala',
    rating: 4.8,
    reviews: 4890,
    price: '₹19,000',
    pricePerNight: 19000,
    location: 'Kumarakom, Kerala',
    description: 'Heritage luxury resort on the banks of Vembanad Lake with traditional Kerala architecture, Ayurvedic spa, and infinity pool.',
    amenities: ['Lake View', 'Ayurveda Spa', 'Pool', 'Houseboat', 'Restaurant', 'Yoga'],
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400',
  },
  {
    id: '3',
    name: 'Wildflower Hall, Shimla',
    rating: 4.9,
    reviews: 3210,
    price: '₹35,000',
    pricePerNight: 35000,
    location: 'Mashobra, Shimla',
    description: 'Perched among towering cedars at 8,250 feet in the Himalayas, this Oberoi resort offers spectacular mountain views and unrivalled tranquility.',
    amenities: ['Mountain View', 'Spa', 'Pool', 'Trekking', 'Restaurant', 'Library'],
    images: [
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800',
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800',
    ],
    image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=400',
  },
  {
    id: '4',
    name: 'Evolve Back, Coorg',
    rating: 4.8,
    reviews: 5670,
    price: '₹27,000',
    pricePerNight: 27000,
    location: 'Coorg, Karnataka',
    description: 'Nestled among coffee and spice plantations, this luxury resort features private pool villas, nature trails, and authentic Kodava cuisine.',
    amenities: ['Private Pool', 'Spa', 'Plantation Walk', 'Restaurant', 'Nature Trails', 'Cycling'],
    images: [
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    ],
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
        <Image source={{ uri: hotel.image }} style={styles.hotelImage} fadeDuration={300} />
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

  // Animated hero carousel state
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const titleOpacity = useRef(new Animated.Value(1)).current;
  const heroTimerRef = useRef(null);
  const activeIndexRef = useRef(0);
  const isAnimatingRef = useRef(false);

  // Smooth crossfade + subtle zoom animation
  const animateHeroTransition = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    // Fade out the image and title
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(titleOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Change slide
      const nextIndex = (activeIndexRef.current + 1) % heroSlides.length;
      activeIndexRef.current = nextIndex;
      setActiveHeroIndex(nextIndex);

      // Reset scale before fading back in
      scaleAnim.setValue(1);

      // Fade in + slow Ken Burns zoom
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1.08,
          duration: 3500,
          useNativeDriver: true,
        }),
      ]).start(() => {
        isAnimatingRef.current = false;
      });
    });
  }, [fadeAnim, scaleAnim, titleOpacity]);

  const jumpToSlide = useCallback((index) => {
    if (heroTimerRef.current) clearInterval(heroTimerRef.current);
    isAnimatingRef.current = false;

    scaleAnim.setValue(1);
    fadeAnim.setValue(1);
    titleOpacity.setValue(1);
    activeIndexRef.current = index;
    setActiveHeroIndex(index);

    // Restart the zoom
    Animated.timing(scaleAnim, {
      toValue: 1.08,
      duration: 3500,
      useNativeDriver: true,
    }).start();

    // Restart auto-advance timer
    heroTimerRef.current = setInterval(animateHeroTransition, 4000);
  }, [fadeAnim, scaleAnim, titleOpacity, animateHeroTransition]);

  useEffect(() => {
    // Prefetch hero images for smoother transitions
    heroSlides.forEach(slide => {
      Image.prefetch(slide.image).catch(() => {});
    });
    // Also prefetch hotel card images
    [...recommendedHotels, ...allInclusiveResorts].forEach(hotel => {
      if (hotel.image) Image.prefetch(hotel.image).catch(() => {});
    });

    // Start with a subtle zoom on first slide
    Animated.timing(scaleAnim, {
      toValue: 1.08,
      duration: 3500,
      useNativeDriver: true,
    }).start();

    heroTimerRef.current = setInterval(animateHeroTransition, 4000);
    return () => {
      if (heroTimerRef.current) clearInterval(heroTimerRef.current);
    };
  }, [animateHeroTransition]);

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

  // Category action handlers
  const handleCategoryPress = (categoryId, categoryName) => {
    setActiveCategory(categoryId);
    if (categoryName === 'Hotels') {
      navigation.navigate('Search');
    } else if (categoryName === 'Cabs') {
      Alert.alert(
        'Book a Cab',
        'You will be redirected to our cab booking partner.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open', onPress: () => Linking.openURL('https://www.olacabs.com') },
        ]
      );
    } else if (categoryName === 'Flights') {
      Linking.openURL('https://www.makemytrip.com/flights/');
    } else if (categoryName === 'Trains') {
      Linking.openURL('https://www.irctc.co.in');
    } else if (categoryName === 'Buses') {
      Linking.openURL('https://www.redbus.in');
    } else if (categoryName === 'Packages' || categoryName === 'Tours') {
      navigation.navigate('GetQuote');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* HERO - Animated Carousel with Ken Burns effect */}
        <View style={styles.mainHeroSection}>
          {/* Background image with fade + scale */}
          <Animated.View style={[StyleSheet.absoluteFill, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
            <Image
              source={{ uri: heroSlides[activeHeroIndex].image }}
              style={StyleSheet.absoluteFill}
              resizeMode="cover"
            />
          </Animated.View>

          {/* Dark overlay + content (always visible, only title fades) */}
          <View style={styles.mainHeroOverlay}>
            <Animated.Text style={[styles.mainHeroTitle, { opacity: titleOpacity }]}>
              {heroSlides[activeHeroIndex].title}
            </Animated.Text>
            
            {/* Single Search Bar - navigates to SearchScreen */}
            <TouchableOpacity style={styles.mainSearchContainer} onPress={handleSearch}>
              <Ionicons name="search" size={20} color="#999" style={styles.searchIconStyle} />
              <Text style={styles.searchPlaceholder}>Search hotels, places in India...</Text>
            </TouchableOpacity>
          </View>
          
          {/* Pagination dots */}
          <View style={styles.paginationDots}>
            {heroSlides.map((_, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => jumpToSlide(i)}
              >
                <View style={[styles.pageDot, activeHeroIndex === i && styles.pageDotActive]} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Quick Book Buttons - Hotels & Cabs */}
        <View style={styles.quickBookRow}>
          <TouchableOpacity style={styles.quickBookBtn} onPress={() => navigation.navigate('Search')}>
            <View style={[styles.quickBookIcon, { backgroundColor: '#e3f2fd' }]}>
              <FontAwesome5 name="bed" size={20} color="#1976d2" />
            </View>
            <Text style={styles.quickBookLabel}>Book Hotels</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickBookBtn} onPress={() => Linking.openURL('https://www.olacabs.com')}>
            <View style={[styles.quickBookIcon, { backgroundColor: '#fff3e0' }]}>
              <FontAwesome5 name="car" size={20} color="#f57c00" />
            </View>
            <Text style={styles.quickBookLabel}>Book Cabs</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickBookBtn} onPress={() => Linking.openURL('https://www.makemytrip.com/flights/')}>
            <View style={[styles.quickBookIcon, { backgroundColor: '#e8f5e9' }]}>
              <Ionicons name="airplane" size={20} color="#388e3c" />
            </View>
            <Text style={styles.quickBookLabel}>Flights</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickBookBtn} onPress={() => Linking.openURL('https://www.irctc.co.in')}>
            <View style={[styles.quickBookIcon, { backgroundColor: '#fce4ec' }]}>
              <FontAwesome5 name="train" size={18} color="#c62828" />
            </View>
            <Text style={styles.quickBookLabel}>Trains</Text>
          </TouchableOpacity>
        </View>

        {/* You might like these section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>You might like these</Text>
          <Text style={styles.sectionSubtitle}>Top-rated stays across India</Text>
          
          <FlatList
            data={recommendedHotels}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <HotelCard hotel={item} onPress={() => handleHotelPress(item)} />
            )}
            contentContainerStyle={styles.hotelList}
            initialNumToRender={3}
            windowSize={3}
            removeClippedSubviews={true}
          />
        </View>

        {/* Travellers' Choice section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Travellers' Choice: Indian Resorts</Text>
            <TouchableOpacity onPress={handleSearch}>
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
            initialNumToRender={3}
            windowSize={3}
            removeClippedSubviews={true}
          />
        </View>

        {/* Button to show booking section */}
        <TouchableOpacity 
          style={styles.bookNowButton}
          onPress={() => setShowBookingSection(!showBookingSection)}
          activeOpacity={0.8}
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

        {/* BOOKING SECTION (toggleable) */}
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
                  onPress={() => handleCategoryPress(category.id, category.name)}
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
                  </View>
                  <Text style={styles.inputFieldText}>Select Date</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.searchInputHalf}>
                  <View style={styles.inputLabelRow}>
                    <Ionicons name="calendar-outline" size={14} color="#999" />
                    <Text style={styles.inputLabel}> Check-Out</Text>
                  </View>
                  <Text style={styles.inputFieldText}>Select Date</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.searchInputRow}>
                <TouchableOpacity style={styles.searchInputHalf}>
                  <View style={styles.inputLabelRow}>
                    <Ionicons name="people-outline" size={14} color="#999" />
                    <Text style={styles.inputLabel}> Guests</Text>
                  </View>
                  <Text style={styles.inputFieldText}>Adults & Children</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.searchInputHalf}>
                  <View style={styles.inputLabelRow}>
                    <Ionicons name="pricetag-outline" size={14} color="#999" />
                    <Text style={styles.inputLabel}> Price/Night</Text>
                  </View>
                  <Text style={styles.inputFieldText}>₹0 - ₹50,000</Text>
                </TouchableOpacity>
              </View>

              {/* Search Button */}
              <TouchableOpacity style={styles.searchButton} onPress={handleSearch} activeOpacity={0.8}>
                <Ionicons name="search" size={18} color="#fff" style={{ marginRight: 8 }} />
                <Text style={styles.searchButtonText}>SEARCH</Text>
              </TouchableOpacity>

              {/* Get Quote Button */}
              <TouchableOpacity style={styles.getQuoteButton} onPress={handleGetQuote} activeOpacity={0.8}>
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

        {/* Explore India Banner (replaces second search box) */}
        <TouchableOpacity
          style={styles.exploreBanner}
          activeOpacity={0.85}
          onPress={() => Linking.openURL('https://www.incredibleindia.org')}
        >
          <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800' }}
            style={styles.exploreBannerBg}
            resizeMode="cover"
            imageStyle={{ borderRadius: 16 }}
          >
            <View style={styles.exploreBannerOverlay}>
              <Text style={styles.exploreBannerTitle}>Explore Incredible India</Text>
              <Text style={styles.exploreBannerSubtitle}>Discover destinations, culture & heritage</Text>
              <View style={styles.exploreBannerBtn}>
                <Text style={styles.exploreBannerBtnText}>Visit incredibleindia.org</Text>
                <Ionicons name="open-outline" size={16} color="#fff" style={{ marginLeft: 6 }} />
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity>

        {/* Must-do Indian experiences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Must-do Indian experiences</Text>
          
          <FlatList
            data={experiences}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <ExperienceCard experience={item} />}
            contentContainerStyle={styles.hotelList}
            initialNumToRender={3}
            windowSize={3}
            removeClippedSubviews={true}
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
    overflow: 'hidden',
  },
  mainHeroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  mainHeroTitle: {
    fontSize: isSmallDevice ? 26 : 34,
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
  // Quick Book Row
  quickBookRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 8,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  quickBookBtn: {
    alignItems: 'center',
    flex: 1,
  },
  quickBookIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  quickBookLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  // Explore India Banner
  exploreBanner: {
    marginHorizontal: 16,
    marginVertical: 16,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  exploreBannerBg: {
    width: '100%',
    height: 180,
  },
  exploreBannerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderRadius: 16,
  },
  exploreBannerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 6,
  },
  exploreBannerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    marginBottom: 14,
  },
  exploreBannerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  exploreBannerBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  paginationDots: {
    position: 'absolute',
    bottom: 12,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    zIndex: 10,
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
    width: 20,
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
    width: cardWidth,
    marginHorizontal: 4,
  },
  imageContainer: {
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
  },
  hotelImage: {
    width: cardWidth,
    height: cardWidth * 0.76,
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
    width: cardWidth + 10,
    marginHorizontal: 4,
  },
  experienceImageContainer: {
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
  },
  experienceImage: {
    width: cardWidth + 10,
    height: (cardWidth + 10) * 0.78,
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
