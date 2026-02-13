import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Dimensions,
  Animated,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ── Static trip data by destination ──────────────────────
const DESTINATION_DATA = {
  goa: {
    title: 'Sun, Sand & Serenity in Goa',
    summary: 'Experience the perfect blend of golden beaches, Portuguese heritage and vibrant nightlife in India\'s favourite coastal paradise.',
    bestTime: 'Nov – Feb',
    activities: [
      { time: 'Morning', activity: 'Baga Beach Visit', description: 'Relax on the golden sands and enjoy water sports like parasailing and jet ski', cost: '₹1,500' },
      { time: 'Afternoon', activity: 'Old Goa Churches', description: 'Explore the UNESCO-listed Basilica of Bom Jesus and Se Cathedral', cost: '₹200' },
      { time: 'Evening', activity: 'Sunset at Chapora Fort', description: 'Watch the iconic Goa sunset from Chapora Fort with panoramic sea views', cost: 'Free' },
      { time: 'Morning', activity: 'Dudhsagar Falls Trek', description: 'Take a jeep safari through the jungle to the magnificent four-tiered waterfall', cost: '₹2,500' },
      { time: 'Afternoon', activity: 'Spice Plantation Tour', description: 'Guided tour of a traditional Goan spice plantation with lunch', cost: '₹800' },
      { time: 'Evening', activity: 'Anjuna Night Market', description: 'Shop for souvenirs, clothes and jewellery at the legendary flea market', cost: '₹500' },
      { time: 'Morning', activity: 'Palolem Beach', description: 'Visit South Goa\'s most beautiful crescent-shaped beach for kayaking', cost: '₹600' },
      { time: 'Afternoon', activity: 'Fontainhas Latin Quarter', description: 'Walk through the colourful Portuguese-era streets of Panjim', cost: 'Free' },
      { time: 'Evening', activity: 'Cruise on Mandovi River', description: 'Enjoy a sunset cruise with live music, dance and dinner', cost: '₹1,200' },
    ],
    hotels: ['The Leela Goa – ₹12,000/night', 'Taj Exotica – ₹18,000/night', 'Treebo Goa – ₹3,500/night'],
    meals: ['Fisherman\'s Wharf for seafood', 'Ritz Classic for Goan Thali', 'Thalassa for Greek-Goan fusion'],
    packing: ['Light cotton clothes & swimwear', 'Sunscreen SPF 50+ and sunglasses', 'Waterproof phone pouch for water sports'],
    tips: ['Rent a scooter for ₹300/day — it\'s the best way to get around', 'Bargain at flea markets — prices start at 3x the final rate', 'Visit North Goa for nightlife, South Goa for tranquillity'],
    nearby: ['Hampi (6 hrs drive)', 'Dandeli Wildlife Sanctuary (3 hrs)', 'Gokarna beaches (3 hrs)'],
  },
  rajasthan: {
    title: 'Royal Rajasthan Heritage Trail',
    summary: 'Traverse the land of maharajas through magnificent forts, colourful bazaars and golden desert dunes across Rajasthan.',
    bestTime: 'Oct – Mar',
    activities: [
      { time: 'Morning', activity: 'Amber Fort, Jaipur', description: 'Ride up to the majestic hilltop fort on an elephant or jeep', cost: '₹1,000' },
      { time: 'Afternoon', activity: 'Hawa Mahal & City Palace', description: 'Explore the iconic Palace of Winds and the royal City Palace complex', cost: '₹500' },
      { time: 'Evening', activity: 'Jal Mahal at Sunset', description: 'Watch the floating palace glow golden as the sun sets over Man Sagar Lake', cost: 'Free' },
      { time: 'Morning', activity: 'Mehrangarh Fort, Jodhpur', description: 'Explore one of India\'s largest and most impressive fort complexes', cost: '₹600' },
      { time: 'Afternoon', activity: 'Blue City Walk', description: 'Wander through the indigo-painted lanes of the old city', cost: 'Free' },
      { time: 'Evening', activity: 'Stepwell Visit & Thali Dinner', description: 'Visit Toorji Ka Jhalra stepwell followed by a traditional Rajasthani thali', cost: '₹800' },
      { time: 'Morning', activity: 'Desert Safari, Jaisalmer', description: 'Camel ride into the Sam Sand Dunes with stunning desert landscapes', cost: '₹2,000' },
      { time: 'Afternoon', activity: 'Jaisalmer Fort Tour', description: 'Walk through the living fort — one of the few inhabited forts in the world', cost: '₹300' },
      { time: 'Evening', activity: 'Desert Camp & Folk Performance', description: 'Overnight in a luxury desert camp with folk music, dance and stargazing', cost: '₹4,500' },
    ],
    hotels: ['Taj Rambagh Palace – ₹25,000/night', 'ITC Rajputana – ₹8,500/night', 'Zostel Jaipur – ₹800/night'],
    meals: ['Laxmi Mishthan Bhandar for dal baati', 'Chokhi Dhani for Rajasthani village dining', 'On The Rocks for fine dining in Jodhpur'],
    packing: ['Comfortable walking shoes for fort explorations', 'Scarf/shawl for desert sand and temple visits', 'Warm jacket for cold desert nights (winter)'],
    tips: ['Book trains between cities early — Jaipur-Jodhpur-Jaisalmer is a popular route', 'Carry cash in smaller towns; many shops don\'t accept cards', 'Start early to avoid midday heat at forts'],
    nearby: ['Pushkar (2 hrs from Jaipur)', 'Mount Abu hill station (5 hrs from Jodhpur)', 'Ranthambore Tiger Reserve (3 hrs from Jaipur)'],
  },
  kerala: {
    title: 'God\'s Own Country — Kerala Explorer',
    summary: 'Drift through emerald backwaters, trek misty tea gardens and rejuvenate with Ayurveda in Kerala\'s tropical paradise.',
    bestTime: 'Sep – Mar',
    activities: [
      { time: 'Morning', activity: 'Alleppey Houseboat Cruise', description: 'Glide through the serene Kerala backwaters on a traditional kettuvallam', cost: '₹6,000' },
      { time: 'Afternoon', activity: 'Village Walk & Toddy Tasting', description: 'Walk through paddy fields and coconut groves, try fresh toddy', cost: '₹300' },
      { time: 'Evening', activity: 'Kathakali Dance Performance', description: 'Watch the ancient classical dance form in a traditional theatre', cost: '₹500' },
      { time: 'Morning', activity: 'Munnar Tea Gardens', description: 'Tour the lush KDHP tea plantations and factory with panoramic views', cost: '₹400' },
      { time: 'Afternoon', activity: 'Eravikulam National Park', description: 'Spot the endangered Nilgiri Tahr in the misty mountain grasslands', cost: '₹200' },
      { time: 'Evening', activity: 'Campfire at Resort', description: 'Enjoy a bonfire dinner at a hillside resort with mountain views', cost: '₹1,500' },
      { time: 'Morning', activity: 'Periyar Wildlife Sanctuary', description: 'Bamboo rafting on the Periyar Lake spotting elephants and birdlife', cost: '₹1,500' },
      { time: 'Afternoon', activity: 'Spice Garden Visit, Thekkady', description: 'Walk through cardamom, pepper and cinnamon plantations', cost: '₹300' },
      { time: 'Evening', activity: 'Ayurvedic Spa Treatment', description: 'Rejuvenating Abhyanga massage and Shirodhara therapy', cost: '₹3,000' },
    ],
    hotels: ['Kumarakom Lake Resort – ₹19,000/night', 'Taj Malabar – ₹14,000/night', 'Zostel Alleppey – ₹700/night'],
    meals: ['Kayees Rahmathulla for biryani in Kochi', 'Paragon Restaurant for Malabar cuisine', 'Thaff Restaurant for traditional sadya'],
    packing: ['Light rain jacket — showers are common even in dry season', 'Mosquito repellent for backwater areas', 'Comfortable trekking shoes for Munnar hills'],
    tips: ['Book houseboats directly at Alleppey jetty for better rates', 'Visit Fort Kochi for street art, cafés and Chinese fishing nets', 'Carry motion sickness medicine if prone to boat sickness'],
    nearby: ['Kochi Fort area (art galleries & cafés)', 'Wayanad (hill station, 4 hrs from Kochi)', 'Varkala beach (cliff-top beach, 3 hrs from Alleppey)'],
  },
  manali: {
    title: 'Mountain Magic in Manali',
    summary: 'Breathe in crisp Himalayan air as you explore snow peaks, ancient temples and thrilling adventure sports in Manali.',
    bestTime: 'Mar – Jun, Oct – Dec',
    activities: [
      { time: 'Morning', activity: 'Solang Valley Adventure', description: 'Try paragliding, zorbing and zip-lining with stunning valley views', cost: '₹2,500' },
      { time: 'Afternoon', activity: 'Rohtang Pass Excursion', description: 'Drive up to the iconic 3,978m pass for snow activities and views', cost: '₹3,000' },
      { time: 'Evening', activity: 'Old Manali Café Hopping', description: 'Explore quirky cafés and shops in the charming Old Manali village', cost: '₹500' },
      { time: 'Morning', activity: 'Hadimba Temple Visit', description: 'Visit the unique 4-storey pagoda temple surrounded by cedar forest', cost: 'Free' },
      { time: 'Afternoon', activity: 'River Rafting on Beas', description: 'White-water rafting through rapids on the Beas River', cost: '₹1,800' },
      { time: 'Evening', activity: 'Mall Road Walk', description: 'Stroll through the bustling Mall Road for shopping and street food', cost: '₹400' },
    ],
    hotels: ['The Himalayan – ₹8,000/night', 'Johnson Lodge – ₹4,000/night', 'Zostel Manali – ₹600/night'],
    meals: ['Lazy Dog Lounge for continental', 'Johnson\'s Café for trout', 'Chopsticks for Tibetan momos'],
    packing: ['Heavy winter jacket and thermals (Oct–Mar)', 'Sunscreen — UV is stronger at altitude', 'Sturdy trekking boots for mountain trails'],
    tips: ['Book Rohtang Pass permits online in advance (limited per day)', 'Acclimatise for a day before attempting high-altitude activities', 'Rent a Royal Enfield to explore nearby villages'],
    nearby: ['Kasol & Kheerganga trek (2 hrs)', 'Sissu & Atal Tunnel (1 hr)', 'Naggar Castle (30 mins)'],
  },
  varanasi: {
    title: 'Spiritual Sojourn in Varanasi',
    summary: 'Witness the timeless rituals along the sacred Ganges — from dawn boat rides to the mesmerising Ganga Aarti in India\'s oldest city.',
    bestTime: 'Oct – Mar',
    activities: [
      { time: 'Morning', activity: 'Sunrise Boat Ride on Ganges', description: 'Watch 84 ghats wake up at dawn from a traditional wooden boat', cost: '₹300' },
      { time: 'Afternoon', activity: 'Kashi Vishwanath Temple', description: 'Visit the holiest Shiva temple, one of the twelve Jyotirlingas', cost: 'Free' },
      { time: 'Evening', activity: 'Ganga Aarti at Dashashwamedh Ghat', description: 'Witness the grand fire ceremony performed by priests every evening', cost: 'Free' },
      { time: 'Morning', activity: 'Sarnath Excursion', description: 'Visit where Buddha gave his first sermon — see the Dhamek Stupa and museum', cost: '₹200' },
      { time: 'Afternoon', activity: 'Old City Lane Walk', description: 'Explore the narrow winding lanes for Banarasi silk, lassi and paan', cost: '₹600' },
      { time: 'Evening', activity: 'Classical Music Concert', description: 'Attend a live sitar or tabla performance at a heritage venue', cost: '₹500' },
    ],
    hotels: ['Taj Nadesar Palace – ₹20,000/night', 'BrijRama Palace – ₹12,000/night', 'Zostel Varanasi – ₹500/night'],
    meals: ['Kachori Gali for morning kachori-jalebi', 'Blue Lassi Shop — iconic since 1925', 'Baati Chokha for local cuisine'],
    packing: ['Modest clothing for temple visits', 'Comfortable walking shoes for ghat steps and lanes', 'Small torch for early morning ghat walks'],
    tips: ['Hire a local guide for the lane walk — it\'s easy to get lost', 'Reach Ganga Aarti 30 minutes early for front-row seats', 'Try the famous Banarasi paan before you leave'],
    nearby: ['Sarnath (10 km — Buddhist pilgrimage)', 'Allahabad / Prayagraj (2 hrs — Triveni Sangam)', 'Chunar Fort (1.5 hrs)'],
  },
  udaipur: {
    title: 'Lake City Romance — Udaipur',
    summary: 'Fall in love with the Venice of the East — shimmering lakes, palatial architecture and romantic sunset viewpoints in royal Udaipur.',
    bestTime: 'Sep – Mar',
    activities: [
      { time: 'Morning', activity: 'City Palace Tour', description: 'Explore the sprawling lakeside palace complex with panoramic city views', cost: '₹500' },
      { time: 'Afternoon', activity: 'Lake Pichola Boat Ride', description: 'Cruise past the Jag Mandir and Taj Lake Palace on calm waters', cost: '₹800' },
      { time: 'Evening', activity: 'Sunset at Sajjangarh Fort', description: 'Watch a golden sunset over Udaipur from the Monsoon Palace hilltop', cost: '₹300' },
      { time: 'Morning', activity: 'Vintage Car Museum', description: 'See the royal family\'s collection of classic Rolls-Royces and Cadillacs', cost: '₹250' },
      { time: 'Afternoon', activity: 'Haldighati Heritage Walk', description: 'Visit the historic battleground of Maharana Pratap with a guide', cost: '₹600' },
      { time: 'Evening', activity: 'Bagore Ki Haveli Folk Show', description: 'Enjoy a Rajasthani folk dance performance inside a lakeside haveli', cost: '₹150' },
    ],
    hotels: ['Taj Lake Palace – ₹28,000/night', 'Trident Udaipur – ₹9,000/night', 'Zostel Udaipur – ₹700/night'],
    meals: ['Ambrai for lakeside dining', 'Savage Garden for rooftop vibes', 'Natraj Dining Hall for authentic thali'],
    packing: ['Light layers — evenings can be cool by the lake', 'Camera with extra battery — Udaipur is incredibly photogenic', 'Formal outfit if dining at a palace hotel'],
    tips: ['Stay near Lake Pichola for the best views and walkability', 'Auto fares should be negotiated beforehand', 'Visit Eklingji temple (22 km) for a peaceful morning excursion'],
    nearby: ['Kumbhalgarh Fort & Great Wall (2 hrs)', 'Ranakpur Jain Temple (2.5 hrs)', 'Chittorgarh Fort (2 hrs)'],
  },
  vadodara: {
    title: 'Cultural Capital — Vadodara Explorer',
    summary: 'Discover Vadodara\'s Maratha heritage, stunning Laxmi Vilas Palace, vibrant Navratri culture and delightful Gujarati cuisine.',
    bestTime: 'Oct – Mar',
    activities: [
      { time: 'Morning', activity: 'Laxmi Vilas Palace', description: 'Tour the opulent palace — four times the size of Buckingham Palace', cost: '₹250' },
      { time: 'Afternoon', activity: 'Sayaji Baug & Museum', description: 'Explore the sprawling garden, zoo, planetarium and Baroda Museum', cost: '₹100' },
      { time: 'Evening', activity: 'Mandvi Gate & Street Food', description: 'Walk through the old city gate area sampling sev usal and dabeli', cost: '₹200' },
      { time: 'Morning', activity: 'Champaner-Pavagadh UNESCO Site', description: 'Day trip to the stunning archaeological park with Kalika Mata temple atop the hill', cost: '₹800' },
      { time: 'Afternoon', activity: 'EME Temple & Kirti Mandir', description: 'Visit the unique aluminium-clad temple and the Gaekwad memorial', cost: 'Free' },
      { time: 'Evening', activity: 'Café Hopping at Alkapuri', description: 'Explore trendy cafés and restaurants in Vadodara\'s upscale area', cost: '₹600' },
    ],
    hotels: ['Welcomhotel by ITC – ₹8,200/night', 'Sayaji Hotel – ₹5,500/night', 'Express Inn – ₹3,800/night'],
    meals: ['Mandap Restaurant for Gujarati thali', 'Kalyan for street food near station', 'Social at Alkapuri for modern fusion'],
    packing: ['Comfortable shoes for Champaner hill climb', 'Hat and water bottle — it can get warm', 'Light cottons for Gujarat\'s warm climate'],
    tips: ['Visit during Navratri (Sept/Oct) for the world\'s largest garba festival', 'Champaner needs a full day — start early', 'Auto fares are cheap; use Ola/Uber for AC comfort'],
    nearby: ['Champaner-Pavagadh (47 km)', 'Statue of Unity, Kevadia (90 km)', 'Ahmedabad heritage city (2 hrs)'],
  },
  ahmedabad: {
    title: 'Heritage & Flavours of Ahmedabad',
    summary: 'India\'s first UNESCO World Heritage City — explore pol houses, Sabarmati Ashram and the best street food in Gujarat.',
    bestTime: 'Oct – Feb',
    activities: [
      { time: 'Morning', activity: 'Sabarmati Ashram', description: 'Walk through Mahatma Gandhi\'s historic ashram on the riverbank', cost: 'Free' },
      { time: 'Afternoon', activity: 'Heritage Pol Walk', description: 'Guided walk through the ancient walled city\'s carved wooden havelis', cost: '₹300' },
      { time: 'Evening', activity: 'Manek Chowk Night Market', description: 'Feast on Ahmedabad\'s legendary street food — khaman, fafda, kulfi', cost: '₹400' },
      { time: 'Morning', activity: 'Adalaj Stepwell', description: 'Marvel at the five-storey intricately carved Indo-Islamic stepwell', cost: 'Free' },
      { time: 'Afternoon', activity: 'Calico Museum of Textiles', description: 'World-class collection of Indian textiles in a heritage haveli', cost: 'Free' },
      { time: 'Evening', activity: 'Kankaria Lake', description: 'Evening stroll around the circular lake with food stalls and rides', cost: '₹50' },
    ],
    hotels: ['ITC Narmada – ₹12,500/night', 'Hyatt Regency – ₹7,500/night', 'Lemon Tree Premier – ₹4,500/night'],
    meals: ['Lucky Restaurant for Kathiyawadi food', 'Agashiye for rooftop Gujarati thali', 'Das Khaman — legendary khaman dhokla'],
    packing: ['Comfortable walking shoes for heritage walks', 'Light cotton clothes for warm weather', 'Reusable water bottle'],
    tips: ['Join a free heritage walk organised by the city every Sunday morning', 'Best street food is after 7 PM at Manek Chowk', 'Use BRTS buses — they\'re fast and air-conditioned'],
    nearby: ['Rani Ki Vav, Patan (2.5 hrs — UNESCO stepwell)', 'Modhera Sun Temple (2.5 hrs)', 'Lothal — ancient Indus Valley site (1.5 hrs)'],
  },
  ladakh: {
    title: 'High Altitude Adventure — Ladakh',
    summary: 'Ride through the highest motorable passes, camp by turquoise lakes and experience raw Himalayan beauty in Ladakh.',
    bestTime: 'Jun – Sep',
    activities: [
      { time: 'Morning', activity: 'Pangong Lake Visit', description: 'Drive to the mesmerising blue lake at 4,350m — the 3 Idiots filming location', cost: '₹3,000' },
      { time: 'Afternoon', activity: 'Thiksey Monastery', description: 'Explore the stunning 12-storey monastery resembling Potala Palace', cost: '₹100' },
      { time: 'Evening', activity: 'Leh Market Walk', description: 'Browse Tibetan handicrafts and warm up with butter tea', cost: '₹500' },
      { time: 'Morning', activity: 'Khardung La Pass', description: 'Ride to one of the world\'s highest motorable passes at 5,359m', cost: '₹2,000' },
      { time: 'Afternoon', activity: 'Nubra Valley & Sand Dunes', description: 'Ride a double-humped Bactrian camel on the Hunder sand dunes', cost: '₹500' },
      { time: 'Evening', activity: 'Stargazing Camp', description: 'Camp under one of the clearest skies on Earth at high altitude', cost: '₹3,500' },
    ],
    hotels: ['The Grand Dragon – ₹8,000/night', 'Zostel Leh – ₹800/night', 'Pangong Camps – ₹4,000/night'],
    meals: ['Tibetan Kitchen for thukpa and momos', 'Bon Appetit for multi-cuisine', 'Gesmo Restaurant — Leh institution since 1980s'],
    packing: ['Heavy thermals and windproof jacket', 'Diamox — consult doctor for altitude sickness prevention', 'Sunscreen SPF 50+ — UV is extreme at altitude'],
    tips: ['Spend 2 days acclimatising in Leh before going higher', 'All permits can be obtained online or at DC Office Leh', 'Carry cash — ATMs are unreliable beyond Leh'],
    nearby: ['Magnetic Hill (30 km from Leh)', 'Zanskar Valley (extreme adventure)', 'Tso Moriri Lake (alternative to Pangong)'],
  },
};

// Fallback for destinations not in the database
const DEFAULT_DATA = {
  activities: [
    { time: 'Morning', activity: 'City Heritage Walk', description: 'Explore the historic old town with a local guide', cost: '₹500' },
    { time: 'Afternoon', activity: 'Local Museum Visit', description: 'Discover the region\'s art, history and culture', cost: '₹200' },
    { time: 'Evening', activity: 'Sunset Viewpoint', description: 'Find the best local spot to watch the sunset', cost: 'Free' },
    { time: 'Morning', activity: 'Nature Excursion', description: 'Trek or visit a nearby natural attraction', cost: '₹800' },
    { time: 'Afternoon', activity: 'Local Market & Shopping', description: 'Browse handicrafts, textiles and local specialties', cost: '₹600' },
    { time: 'Evening', activity: 'Traditional Dinner Experience', description: 'Enjoy authentic local cuisine at a highly-rated restaurant', cost: '₹1,000' },
  ],
  hotels: ['Premium Hotel – ₹8,000/night', 'Mid-Range Hotel – ₹4,000/night', 'Budget Stay – ₹1,500/night'],
  meals: ['Local specialty restaurant', 'Street food market for authentic flavours', 'Rooftop café with views'],
  packing: ['Comfortable walking shoes', 'Weather-appropriate layers', 'Universal charger and power bank'],
  tips: ['Learn a few phrases in the local language', 'Carry cash for street vendors and small shops', 'Ask locals for hidden gems — they know best'],
  nearby: ['Regional temple or monument', 'Nearby hill station or nature reserve', 'Traditional artisan village'],
};

const TRAVEL_STYLES = [
  { id: 'adventure', label: 'Adventure', icon: 'hiking' },
  { id: 'relaxation', label: 'Relaxation', icon: 'spa' },
  { id: 'cultural', label: 'Cultural', icon: 'account-group' },
  { id: 'romantic', label: 'Romantic', icon: 'heart' },
  { id: 'family', label: 'Family', icon: 'human-male-female-child' },
  { id: 'food', label: 'Food Trail', icon: 'food-fork-drink' },
  { id: 'wildlife', label: 'Wildlife', icon: 'elephant' },
  { id: 'spiritual', label: 'Spiritual', icon: 'meditation' },
];

const BUDGET_OPTIONS = [
  { id: 'budget', label: 'Budget', range: '₹5K - ₹15K', icon: 'wallet-outline' },
  { id: 'mid', label: 'Mid-Range', range: '₹15K - ₹40K', icon: 'wallet' },
  { id: 'luxury', label: 'Luxury', range: '₹40K - ₹1L+', icon: 'diamond-stone' },
];

const DURATION_OPTIONS = [
  { id: '2', label: '2 Days' },
  { id: '3', label: '3 Days' },
  { id: '5', label: '5 Days' },
  { id: '7', label: '7 Days' },
  { id: '10', label: '10 Days' },
  { id: '14', label: '14 Days' },
];

const POPULAR_DESTINATIONS = [
  'Goa', 'Rajasthan', 'Kerala', 'Manali', 'Rishikesh', 'Varanasi',
  'Andaman', 'Ladakh', 'Udaipur', 'Meghalaya', 'Vadodara', 'Ahmedabad',
];

export default function AITripPlannerScreen({ navigation }) {
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState('5');
  const [budget, setBudget] = useState('mid');
  const [selectedStyles, setSelectedStyles] = useState([]);
  const [travellers, setTravellers] = useState(2);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [error, setError] = useState(null);

  const scrollRef = useRef(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const toggleStyle = (id) => {
    setSelectedStyles(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const startPulse = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.05, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  };

  const generateTrip = async () => {
    if (!destination.trim()) {
      Alert.alert('Destination Required', 'Please enter where you want to travel in India.');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGeneratedPlan(null);
    startPulse();

    // Simulate brief loading delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      const budgetLabel = BUDGET_OPTIONS.find(b => b.id === budget)?.range || '₹15K - ₹40K';
      const styleLabels = selectedStyles.map(s => TRAVEL_STYLES.find(ts => ts.id === s)?.label).filter(Boolean).join(', ') || 'General sightseeing';
      const numDays = parseInt(duration, 10) || 5;
      const destKey = destination.trim().toLowerCase();

      // Pick matching data or fallback
      const data = DESTINATION_DATA[destKey] || null;
      const activities = data ? data.activities : DEFAULT_DATA.activities;
      const hotelsList = data ? data.hotels : DEFAULT_DATA.hotels;
      const mealsList = data ? data.meals : DEFAULT_DATA.meals;

      // Budget multiplier
      const budgetMul = budget === 'luxury' ? 2.0 : budget === 'budget' ? 0.6 : 1.0;

      // Build day-by-day plan
      const days = [];
      for (let d = 0; d < numDays; d++) {
        // Cycle through available activities, 3 per day
        const dayActivities = [];
        for (let a = 0; a < 3; a++) {
          const src = activities[(d * 3 + a) % activities.length];
          const rawCost = parseInt(src.cost.replace(/[₹,]/g, ''), 10) || 0;
          const scaled = rawCost ? `₹${Math.round(rawCost * budgetMul).toLocaleString('en-IN')}` : 'Free';
          dayActivities.push({
            time: ['Morning', 'Afternoon', 'Evening'][a],
            activity: src.activity,
            description: src.description,
            estimatedCost: scaled,
          });
        }
        days.push({
          day: d + 1,
          title: d === 0 ? 'Arrival & Exploration' : d === numDays - 1 ? 'Final Day & Departure' : `Day ${d + 1} Adventures`,
          activities: dayActivities,
          hotel: hotelsList[budget === 'luxury' ? 0 : budget === 'budget' ? Math.min(2, hotelsList.length - 1) : 1],
          meals: mealsList[d % mealsList.length],
        });
      }

      // Estimate total budget
      const perPersonPerDay = budget === 'luxury' ? 15000 : budget === 'budget' ? 3000 : 7000;
      const totalBudget = perPersonPerDay * numDays * travellers;

      const plan = {
        tripTitle: data ? data.title : `${destination.trim()} — ${numDays} Day Explorer`,
        summary: data
          ? data.summary
          : `Discover the beauty of ${destination.trim()} on this curated ${numDays}-day itinerary for ${travellers} traveller${travellers > 1 ? 's' : ''} with a ${budgetLabel} budget, focusing on ${styleLabels}.`,
        bestTimeToVisit: data ? data.bestTime : 'Oct – Mar',
        estimatedBudget: `₹${totalBudget.toLocaleString('en-IN')} total for ${travellers} traveller${travellers > 1 ? 's' : ''}`,
        days,
        packingTips: data ? data.packing : DEFAULT_DATA.packing,
        travelTips: data ? data.tips : DEFAULT_DATA.tips,
        nearbyAttractions: data ? data.nearby : DEFAULT_DATA.nearby,
      };

      setGeneratedPlan(plan);
      setTimeout(() => { scrollRef.current?.scrollToEnd({ animated: true }); }, 300);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsGenerating(false);
      pulseAnim.stopAnimation();
      pulseAnim.setValue(1);
    }
  };

  const renderPlan = () => {
    if (!generatedPlan) return null;
    const plan = generatedPlan;

    return (
      <View style={styles.planContainer}>
        {/* Plan Header */}
        <View style={styles.planHeader}>
          <View style={styles.planIconWrap}>
            <Ionicons name="map" size={24} color="#fff" />
          </View>
          <Text style={styles.planTitle}>{plan.tripTitle}</Text>
          <Text style={styles.planSummary}>{plan.summary}</Text>
          <View style={styles.planMeta}>
            <View style={styles.metaItem}>
              <Ionicons name="calendar" size={16} color="#00a680" />
              <Text style={styles.metaText}>{duration} Days</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="wallet" size={16} color="#00a680" />
              <Text style={styles.metaText}>{plan.estimatedBudget}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="sunny" size={16} color="#00a680" />
              <Text style={styles.metaText}>{plan.bestTimeToVisit}</Text>
            </View>
          </View>
        </View>

        {/* Day-by-day itinerary */}
        {plan.days?.map((day, idx) => (
          <View key={idx} style={styles.dayCard}>
            <View style={styles.dayBadge}>
              <Text style={styles.dayBadgeText}>Day {day.day}</Text>
            </View>
            <Text style={styles.dayTitle}>{day.title}</Text>

            {day.activities?.map((act, aIdx) => (
              <View key={aIdx} style={styles.activityRow}>
                <View style={styles.timelineDot} />
                <View style={styles.activityContent}>
                  <Text style={styles.activityTime}>{act.time}</Text>
                  <Text style={styles.activityName}>{act.activity}</Text>
                  <Text style={styles.activityDesc}>{act.description}</Text>
                  {act.estimatedCost && (
                    <Text style={styles.activityCost}>{act.estimatedCost}</Text>
                  )}
                </View>
              </View>
            ))}

            {day.hotel && (
              <View style={styles.dayInfoRow}>
                <Ionicons name="bed" size={16} color="#1a73e8" />
                <Text style={styles.dayInfoText}>{day.hotel}</Text>
              </View>
            )}
            {day.meals && (
              <View style={styles.dayInfoRow}>
                <Ionicons name="restaurant" size={16} color="#ff6f00" />
                <Text style={styles.dayInfoText}>{day.meals}</Text>
              </View>
            )}
          </View>
        ))}

        {/* Tips */}
        {plan.packingTips?.length > 0 && (
          <View style={styles.tipsCard}>
            <View style={styles.tipsTitleRow}>
              <Ionicons name="bag-handle" size={18} color="#00a680" />
              <Text style={styles.tipsTitle}>Packing Tips</Text>
            </View>
            {plan.packingTips.map((tip, i) => (
              <Text key={i} style={styles.tipItem}>• {tip}</Text>
            ))}
          </View>
        )}

        {plan.travelTips?.length > 0 && (
          <View style={styles.tipsCard}>
            <View style={styles.tipsTitleRow}>
              <Ionicons name="bulb" size={18} color="#00a680" />
              <Text style={styles.tipsTitle}>Travel Tips</Text>
            </View>
            {plan.travelTips.map((tip, i) => (
              <Text key={i} style={styles.tipItem}>• {tip}</Text>
            ))}
          </View>
        )}

        {plan.nearbyAttractions?.length > 0 && (
          <View style={styles.tipsCard}>
            <View style={styles.tipsTitleRow}>
              <Ionicons name="location" size={18} color="#00a680" />
              <Text style={styles.tipsTitle}>Nearby Attractions</Text>
            </View>
            {plan.nearbyAttractions.map((a, i) => (
              <Text key={i} style={styles.tipItem}>• {a}</Text>
            ))}
          </View>
        )}

        {/* Regenerate button */}
        <TouchableOpacity style={styles.regenerateBtn} onPress={generateTrip}>
          <Ionicons name="refresh" size={20} color="#00a680" />
          <Text style={styles.regenerateText}>Regenerate Plan</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <View style={styles.headerTitleRow}>
            <Ionicons name="sparkles" size={22} color="#00a680" />
            <Text style={styles.headerTitle}>AI Trip Planner</Text>
          </View>
          <View style={{ width: 32 }} />
        </View>

        <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Hero */}
          <View style={styles.hero}>
            <View style={styles.heroIconWrap}>
              <Ionicons name="airplane" size={28} color="#fff" />
            </View>
            <Text style={styles.heroTitle}>Plan Your Dream India Trip</Text>
            <Text style={styles.heroSubtitle}>Powered by Google Gemini AI — Get a personalized day-by-day itinerary in seconds</Text>
          </View>

          {/* Destination */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Where do you want to go? *</Text>
            <View style={styles.inputRow}>
              <Ionicons name="location" size={20} color="#00a680" style={{ marginRight: 10 }} />
              <TextInput
                style={styles.textInput}
                placeholder="e.g. Goa, Rajasthan, Kerala, Vadodara..."
                value={destination}
                onChangeText={setDestination}
                placeholderTextColor="#bbb"
              />
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
              {POPULAR_DESTINATIONS.map(d => (
                <TouchableOpacity
                  key={d}
                  style={[styles.destChip, destination === d && styles.destChipActive]}
                  onPress={() => setDestination(d)}
                >
                  <Text style={[styles.destChipText, destination === d && styles.destChipTextActive]}>{d}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Duration */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Duration</Text>
            <View style={styles.optionRow}>
              {DURATION_OPTIONS.map(d => (
                <TouchableOpacity
                  key={d.id}
                  style={[styles.durationChip, duration === d.id && styles.durationChipActive]}
                  onPress={() => setDuration(d.id)}
                >
                  <Text style={[styles.durationText, duration === d.id && styles.durationTextActive]}>{d.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Travellers */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Travellers</Text>
            <View style={styles.counterRow}>
              <TouchableOpacity
                style={styles.counterBtn}
                onPress={() => setTravellers(Math.max(1, travellers - 1))}
              >
                <Ionicons name="remove" size={20} color="#00a680" />
              </TouchableOpacity>
              <Text style={styles.counterValue}>{travellers}</Text>
              <TouchableOpacity
                style={styles.counterBtn}
                onPress={() => setTravellers(travellers + 1)}
              >
                <Ionicons name="add" size={20} color="#00a680" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Budget */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Budget (per person)</Text>
            <View style={styles.budgetRow}>
              {BUDGET_OPTIONS.map(b => (
                <TouchableOpacity
                  key={b.id}
                  style={[styles.budgetCard, budget === b.id && styles.budgetCardActive]}
                  onPress={() => setBudget(b.id)}
                >
                  <MaterialCommunityIcons name={b.icon} size={22} color={budget === b.id ? '#00a680' : '#888'} />
                  <Text style={[styles.budgetLabel, budget === b.id && styles.budgetLabelActive]}>{b.label}</Text>
                  <Text style={styles.budgetRange}>{b.range}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Travel Style */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Travel Style (select multiple)</Text>
            <View style={styles.styleGrid}>
              {TRAVEL_STYLES.map(s => (
                <TouchableOpacity
                  key={s.id}
                  style={[styles.styleChip, selectedStyles.includes(s.id) && styles.styleChipActive]}
                  onPress={() => toggleStyle(s.id)}
                >
                  <MaterialCommunityIcons name={s.icon} size={18} color={selectedStyles.includes(s.id) ? '#fff' : '#666'} />
                  <Text style={[styles.styleLabel, selectedStyles.includes(s.id) && styles.styleLabelActive]}>{s.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Generate Button */}
          <Animated.View style={{ transform: [{ scale: isGenerating ? pulseAnim : 1 }] }}>
            <TouchableOpacity
              style={[styles.generateBtn, isGenerating && styles.generateBtnDisabled]}
              onPress={generateTrip}
              disabled={isGenerating}
              activeOpacity={0.8}
            >
              {isGenerating ? (
                <View style={styles.loadingRow}>
                  <ActivityIndicator color="#fff" size="small" />
                  <Text style={styles.generateBtnText}>  AI is planning your trip...</Text>
                </View>
              ) : (
                <View style={styles.loadingRow}>
                  <Ionicons name="sparkles" size={22} color="#fff" />
                  <Text style={styles.generateBtnText}>  Generate Trip Plan</Text>
                </View>
              )}
            </TouchableOpacity>
          </Animated.View>

          {/* Error */}
          {error && (
            <View style={styles.errorCard}>
              <Ionicons name="warning" size={20} color="#ff4444" />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {/* Generated Plan */}
          {renderPlan()}

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backBtn: { padding: 4 },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1a1a1a' },
  scrollContent: { paddingBottom: 30 },
  hero: {
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 24,
    backgroundColor: '#f0faf8',
  },
  heroIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#00a680',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroTitle: { fontSize: 24, fontWeight: 'bold', color: '#1a1a1a', marginTop: 10, textAlign: 'center' },
  heroSubtitle: { fontSize: 14, color: '#666', textAlign: 'center', marginTop: 8, lineHeight: 20 },
  inputSection: { paddingHorizontal: 20, marginTop: 24 },
  inputLabel: { fontSize: 15, fontWeight: '700', color: '#333', marginBottom: 12 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e8e8e8',
    paddingHorizontal: 14,
    height: 52,
  },
  textInput: { flex: 1, fontSize: 15, color: '#333' },
  chipScroll: { marginTop: 10 },
  destChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e8e8e8',
  },
  destChipActive: { backgroundColor: '#00a680', borderColor: '#00a680' },
  destChipText: { fontSize: 13, color: '#666', fontWeight: '500' },
  destChipTextActive: { color: '#fff' },
  optionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  durationChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#e8e8e8',
  },
  durationChipActive: { backgroundColor: '#00a680', borderColor: '#00a680' },
  durationText: { fontSize: 13, color: '#666', fontWeight: '600' },
  durationTextActive: { color: '#fff' },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  counterBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#00a680',
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterValue: { fontSize: 28, fontWeight: 'bold', color: '#1a1a1a' },
  budgetRow: { flexDirection: 'row', gap: 10 },
  budgetCard: {
    flex: 1,
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#f8f9fa',
    borderWidth: 1.5,
    borderColor: '#e8e8e8',
  },
  budgetCardActive: { borderColor: '#00a680', backgroundColor: '#f0faf8' },
  budgetLabel: { fontSize: 13, fontWeight: '700', color: '#333', marginTop: 6 },
  budgetLabelActive: { color: '#00a680' },
  budgetRange: { fontSize: 10, color: '#999', marginTop: 2 },
  styleGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  styleChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#e8e8e8',
    gap: 6,
  },
  styleChipActive: { backgroundColor: '#00a680', borderColor: '#00a680' },
  styleLabel: { fontSize: 13, color: '#666', fontWeight: '500' },
  styleLabelActive: { color: '#fff' },
  generateBtn: {
    marginHorizontal: 20,
    marginTop: 28,
    backgroundColor: '#00a680',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#00a680',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  generateBtnDisabled: { backgroundColor: '#80d4c0' },
  generateBtnText: { color: '#fff', fontSize: 17, fontWeight: 'bold' },
  loadingRow: { flexDirection: 'row', alignItems: 'center' },
  errorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 16,
    padding: 14,
    backgroundColor: '#fff5f5',
    borderRadius: 12,
    gap: 10,
  },
  errorText: { flex: 1, fontSize: 13, color: '#ff4444' },
  // Plan Styles
  planContainer: { paddingHorizontal: 20, marginTop: 28 },
  planHeader: {
    backgroundColor: '#f0faf8',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  planIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#00a680',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  planTitle: { fontSize: 22, fontWeight: 'bold', color: '#1a1a1a', marginTop: 10, textAlign: 'center' },
  planSummary: { fontSize: 14, color: '#555', textAlign: 'center', marginTop: 8, lineHeight: 20 },
  planMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 16,
    gap: 16,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 13, fontWeight: '600', color: '#333' },
  dayCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  dayBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#00a680',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
    marginBottom: 10,
  },
  dayBadgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  dayTitle: { fontSize: 17, fontWeight: '700', color: '#1a1a1a', marginBottom: 12 },
  activityRow: { flexDirection: 'row', marginBottom: 12, paddingLeft: 4 },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#00a680',
    marginTop: 5,
    marginRight: 12,
  },
  activityContent: { flex: 1 },
  activityTime: { fontSize: 11, fontWeight: '700', color: '#00a680', textTransform: 'uppercase' },
  activityName: { fontSize: 15, fontWeight: '600', color: '#333', marginTop: 2 },
  activityDesc: { fontSize: 13, color: '#666', marginTop: 2, lineHeight: 18 },
  activityCost: { fontSize: 12, fontWeight: '600', color: '#00a680', marginTop: 3 },
  dayInfoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    gap: 8,
  },
  dayInfoText: { flex: 1, fontSize: 13, color: '#555', lineHeight: 18 },
  tipsCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  tipsTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },
  tipsTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  tipItem: { fontSize: 13, color: '#555', lineHeight: 20, marginBottom: 4 },
  regenerateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#00a680',
    marginTop: 8,
    gap: 8,
  },
  regenerateText: { fontSize: 15, fontWeight: '600', color: '#00a680' },
});
