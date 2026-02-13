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
  Modal,
  Alert,
  Linking,
  Share,
  KeyboardAvoidingView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const recentReviews = [
  {
    id: '1',
    user: 'Rahul S.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    rating: 5,
    title: 'Royal experience at its finest!',
    content: 'The Taj Lake Palace is truly a dream destination. Floating on Lake Pichola, waking up to stunning views...',
    hotel: 'Taj Lake Palace, Udaipur',
    date: '2 days ago',
    helpful: 14,
  },
  {
    id: '2',
    user: 'Priya M.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    rating: 4,
    title: 'Perfect heritage stay in Mumbai',
    content: 'The Taj Mahal Palace is iconic for a reason. Incredible service and the sea-facing rooms are breathtaking...',
    hotel: 'Taj Mahal Palace, Mumbai',
    date: '1 week ago',
    helpful: 8,
  },
  {
    id: '3',
    user: 'Amit K.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
    rating: 5,
    title: 'Best backwater resort in Kerala',
    content: 'Kumarakom Lake Resort exceeded all expectations. The houseboat dinner was magical, staff was warm...',
    hotel: 'Kumarakom Lake Resort, Kerala',
    date: '3 days ago',
    helpful: 21,
  },
  {
    id: '4',
    user: 'Sneha R.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
    rating: 4,
    title: 'Luxury amidst the hills',
    content: 'Wildflower Hall in Shimla has that old-world charm. The spa treatments and mountain views are to die for...',
    hotel: 'Wildflower Hall, Shimla',
    date: '5 days ago',
    helpful: 11,
  },
];

export default function ReviewScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('write');
  // Write review modal
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewHotel, setReviewHotel] = useState('');
  const [reviewRating, setReviewRating] = useState(0);
  // Insider tip modal
  const [showTipModal, setShowTipModal] = useState(false);
  const [tipText, setTipText] = useState('');
  const [tipPlace, setTipPlace] = useState('');
  // Add place modal
  const [showPlaceModal, setShowPlaceModal] = useState(false);
  const [placeName, setPlaceName] = useState('');
  const [placeCity, setPlaceCity] = useState('');
  const [placeType, setPlaceType] = useState('');
  // Reviews with helpful
  const [reviews, setReviews] = useState(recentReviews);
  const [helpedIds, setHelpedIds] = useState([]);

  const handleWriteReview = () => setShowReviewModal(true);

  const handleSubmitReview = () => {
    if (!reviewHotel.trim() || !reviewTitle.trim() || !reviewText.trim() || reviewRating === 0) {
      Alert.alert('Missing Info', 'Please fill in hotel name, title, review and rating.');
      return;
    }
    Alert.alert('Review Submitted!', `Your review for "${reviewHotel}" has been posted. Thank you!`);
    setShowReviewModal(false);
    setReviewText('');
    setReviewTitle('');
    setReviewHotel('');
    setReviewRating(0);
  };

  const handleShareTip = () => setShowTipModal(true);

  const handleSubmitTip = () => {
    if (!tipPlace.trim() || !tipText.trim()) {
      Alert.alert('Missing Info', 'Please fill in the place name and your tip.');
      return;
    }
    Alert.alert('Tip Shared!', `Your insider tip for "${tipPlace}" has been posted.`);
    setShowTipModal(false);
    setTipText('');
    setTipPlace('');
  };

  const handlePostPhotos = () => {
    Alert.alert(
      'Post Photos',
      'Choose a hotel or place, then upload your travel photos to share with the community.',
      [
        { text: 'Open Camera', onPress: () => Alert.alert('Camera', 'Camera integration coming soon!') },
        { text: 'Choose from Gallery', onPress: () => Alert.alert('Gallery', 'Gallery integration coming soon!') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleAddPlace = () => setShowPlaceModal(true);

  const handleSubmitPlace = () => {
    if (!placeName.trim() || !placeCity.trim() || !placeType.trim()) {
      Alert.alert('Missing Info', 'Please fill in place name, city, and type.');
      return;
    }
    Alert.alert('Place Added!', `"${placeName}" in ${placeCity} has been submitted for review. It will appear after verification.`);
    setShowPlaceModal(false);
    setPlaceName('');
    setPlaceCity('');
    setPlaceType('');
  };

  const actionHandlers = {
    '1': handleWriteReview,
    '2': handleShareTip,
    '3': handlePostPhotos,
    '4': handleAddPlace,
  };

  const reviewActions = [
    { id: '1', icon: 'create-outline', title: 'Write a review', subtitle: 'Share your hotel experience' },
    { id: '2', icon: 'bulb-outline', title: 'Share an insider tip', subtitle: 'Help fellow travellers' },
    { id: '3', icon: 'camera-outline', title: 'Post photos', subtitle: 'Upload your travel moments' },
    { id: '4', icon: 'location-outline', title: 'Add a place', subtitle: 'List a new hotel or attraction' },
  ];

  const handleHelpful = (reviewId) => {
    if (helpedIds.includes(reviewId)) return;
    setHelpedIds([...helpedIds, reviewId]);
    setReviews(reviews.map(r => r.id === reviewId ? { ...r, helpful: r.helpful + 1 } : r));
  };

  const handleShareReview = async (review) => {
    try {
      await Share.share({
        message: `Check out this review of ${review.hotel}: "${review.title}" - ${review.content}`,
      });
    } catch (error) {
      // User cancelled
    }
  };

  const renderStars = (rating, interactive = false, onPress = null) => (
    <View style={{ flexDirection: 'row' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <TouchableOpacity
          key={star}
          disabled={!interactive}
          onPress={() => interactive && onPress && onPress(star)}
          style={{ marginRight: 4 }}
        >
          <Ionicons
            name={star <= rating ? 'star' : 'star-outline'}
            size={interactive ? 28 : 14}
            color={star <= rating ? '#FFB800' : '#ccc'}
          />
        </TouchableOpacity>
      ))}
    </View>
  );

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
              <TouchableOpacity
                key={action.id}
                style={styles.actionCard}
                onPress={actionHandlers[action.id]}
                activeOpacity={0.7}
              >
                <View style={styles.actionIcon}>
                  <Ionicons name={action.icon} size={24} color="#00a680" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.actionTitle}>{action.title}</Text>
                  <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#999" />
              </TouchableOpacity>
            ))}

            {/* Search for place */}
            <View style={styles.searchSection}>
              <Text style={styles.sectionTitle}>Search for a place to review</Text>
              <TouchableOpacity
                style={styles.searchBox}
                onPress={() => navigation.navigate('Search')}
                activeOpacity={0.7}
              >
                <Ionicons name="search" size={20} color="#999" />
                <Text style={styles.searchPlaceholder}>Hotel, restaurant, attraction...</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.content}>
            {/* Recent Reviews */}
            <Text style={styles.sectionTitle}>Recent Reviews</Text>
            {reviews.map((review) => (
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
                <View style={styles.reviewActionsRow}>
                  <TouchableOpacity
                    style={[styles.reviewAction, helpedIds.includes(review.id) && styles.reviewActionActive]}
                    onPress={() => handleHelpful(review.id)}
                  >
                    <Ionicons
                      name={helpedIds.includes(review.id) ? 'thumbs-up' : 'thumbs-up-outline'}
                      size={18}
                      color={helpedIds.includes(review.id) ? '#00a680' : '#666'}
                    />
                    <Text style={[styles.reviewActionText, helpedIds.includes(review.id) && { color: '#00a680' }]}>
                      Helpful ({review.helpful})
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.reviewAction} onPress={() => handleShareReview(review)}>
                    <Ionicons name="share-outline" size={18} color="#666" />
                    <Text style={styles.reviewActionText}>Share</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* WRITE REVIEW MODAL */}
      <Modal visible={showReviewModal} animationType="slide" transparent>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Write a Review</Text>
              <TouchableOpacity onPress={() => setShowReviewModal(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalLabel}>Hotel / Place</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="e.g. Taj Lake Palace, Udaipur"
                placeholderTextColor="#999"
                value={reviewHotel}
                onChangeText={setReviewHotel}
              />
              <Text style={styles.modalLabel}>Your Rating</Text>
              <View style={{ marginBottom: 16 }}>
                {renderStars(reviewRating, true, setReviewRating)}
              </View>
              <Text style={styles.modalLabel}>Review Title</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="Summarize your experience"
                placeholderTextColor="#999"
                value={reviewTitle}
                onChangeText={setReviewTitle}
              />
              <Text style={styles.modalLabel}>Your Review</Text>
              <TextInput
                style={[styles.modalInput, { height: 120, textAlignVertical: 'top' }]}
                placeholder="Share your experience in detail..."
                placeholderTextColor="#999"
                multiline
                value={reviewText}
                onChangeText={setReviewText}
              />
              <TouchableOpacity style={styles.modalSubmitBtn} onPress={handleSubmitReview} activeOpacity={0.8}>
                <Text style={styles.modalSubmitText}>Submit Review</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* INSIDER TIP MODAL */}
      <Modal visible={showTipModal} animationType="slide" transparent>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Share an Insider Tip</Text>
              <TouchableOpacity onPress={() => setShowTipModal(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalLabel}>Place Name</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="e.g. Jaipur, Varanasi, Goa..."
                placeholderTextColor="#999"
                value={tipPlace}
                onChangeText={setTipPlace}
              />
              <Text style={styles.modalLabel}>Your Insider Tip</Text>
              <TextInput
                style={[styles.modalInput, { height: 120, textAlignVertical: 'top' }]}
                placeholder="Share a tip that other travellers won't find in guidebooks..."
                placeholderTextColor="#999"
                multiline
                value={tipText}
                onChangeText={setTipText}
              />
              <TouchableOpacity style={styles.modalSubmitBtn} onPress={handleSubmitTip} activeOpacity={0.8}>
                <Text style={styles.modalSubmitText}>Share Tip</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* ADD PLACE MODAL */}
      <Modal visible={showPlaceModal} animationType="slide" transparent>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add a Place</Text>
              <TouchableOpacity onPress={() => setShowPlaceModal(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalLabel}>Place Name</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="e.g. Heritage Haveli, Pushkar"
                placeholderTextColor="#999"
                value={placeName}
                onChangeText={setPlaceName}
              />
              <Text style={styles.modalLabel}>City</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="e.g. Udaipur, Jaipur, Mumbai..."
                placeholderTextColor="#999"
                value={placeCity}
                onChangeText={setPlaceCity}
              />
              <Text style={styles.modalLabel}>Type</Text>
              <View style={styles.placeTypeRow}>
                {['Hotel', 'Restaurant', 'Attraction', 'Cafe'].map((type) => (
                  <TouchableOpacity
                    key={type}
                    style={[styles.placeTypeBtn, placeType === type && styles.placeTypeBtnActive]}
                    onPress={() => setPlaceType(type)}
                  >
                    <Text style={[styles.placeTypeBtnText, placeType === type && { color: '#fff' }]}>{type}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity style={styles.modalSubmitBtn} onPress={handleSubmitPlace} activeOpacity={0.8}>
                <Text style={styles.modalSubmitText}>Submit Place</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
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
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  actionSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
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
  searchPlaceholder: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#999',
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
  reviewActionsRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
  },
  reviewAction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 16,
  },
  reviewActionActive: {
    backgroundColor: '#e8f5e9',
  },
  reviewActionText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 6,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  modalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  modalInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#333',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  modalSubmitBtn: {
    backgroundColor: '#00a680',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  modalSubmitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  placeTypeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  placeTypeBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
    marginBottom: 8,
  },
  placeTypeBtnActive: {
    backgroundColor: '#00a680',
  },
  placeTypeBtnText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
});
