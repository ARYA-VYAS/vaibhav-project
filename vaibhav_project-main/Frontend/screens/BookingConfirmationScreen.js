import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Share,
  Alert,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function BookingConfirmationScreen({ navigation, route }) {
  const booking = route?.params?.booking || {};

  const handleShare = async () => {
    try {
      await Share.share({
        message: `🎉 Booking Confirmed!\n\n🏨 ${booking.hotelName}\n📍 ${booking.location}\n📅 ${booking.checkIn} → ${booking.checkOut}\n🛏️ ${booking.roomType}\n👤 ${booking.guests?.adults || 2} Adults, ${booking.guests?.children || 0} Children\n💰 Total: ₹${booking.totalPrice?.toLocaleString()}\n📋 Booking ID: ${booking.id}\n\nBooked via Travel Agency India`,
      });
    } catch (e) {}
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Success Header */}
        <View style={styles.successHeader}>
          <View style={styles.checkCircle}>
            <Ionicons name="checkmark" size={48} color="#fff" />
          </View>
          <Text style={styles.successTitle}>Booking Confirmed!</Text>
          <Text style={styles.successSubtitle}>Your reservation has been successfully made</Text>
          <View style={styles.bookingIdBadge}>
            <Text style={styles.bookingIdLabel}>Booking ID</Text>
            <Text style={styles.bookingIdText}>{booking.id || 'BK0000'}</Text>
          </View>
        </View>

        {/* Hotel Info */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="business" size={20} color="#00a680" />
            <Text style={styles.cardTitle}>Hotel Details</Text>
          </View>
          {booking.hotelImage && (
            <Image source={{ uri: booking.hotelImage }} style={styles.hotelImage} />
          )}
          <Text style={styles.hotelName}>{booking.hotelName || 'Hotel'}</Text>
          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={16} color="#666" />
            <Text style={styles.infoText}>{booking.location || 'India'}</Text>
          </View>
          {booking.rating && (
            <View style={styles.infoRow}>
              <Ionicons name="star" size={16} color="#FFB800" />
              <Text style={styles.infoText}>{booking.rating}/5 Rating</Text>
            </View>
          )}
        </View>

        {/* Stay Details */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="calendar" size={20} color="#00a680" />
            <Text style={styles.cardTitle}>Stay Details</Text>
          </View>
          <View style={styles.dateRow}>
            <View style={styles.dateBox}>
              <Text style={styles.dateLabel}>Check-in</Text>
              <Text style={styles.dateValue}>{booking.checkIn || '--'}</Text>
              <Text style={styles.dateTime}>2:00 PM</Text>
            </View>
            <View style={styles.dateArrow}>
              <Ionicons name="arrow-forward" size={20} color="#00a680" />
              <Text style={styles.nightsText}>{booking.nights || 1} night{(booking.nights || 1) > 1 ? 's' : ''}</Text>
            </View>
            <View style={styles.dateBox}>
              <Text style={styles.dateLabel}>Check-out</Text>
              <Text style={styles.dateValue}>{booking.checkOut || '--'}</Text>
              <Text style={styles.dateTime}>11:00 AM</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Room Type</Text>
            <Text style={styles.detailValue}>{booking.roomType || 'Standard'}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Guests</Text>
            <Text style={styles.detailValue}>
              {booking.guests?.adults || 2} Adults, {booking.guests?.children || 0} Children
            </Text>
          </View>
        </View>

        {/* Price Breakdown */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="receipt" size={20} color="#00a680" />
            <Text style={styles.cardTitle}>Price Breakdown</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Room Charges ({booking.nights || 1} night{(booking.nights || 1) > 1 ? 's' : ''})</Text>
            <Text style={styles.priceValue}>₹{(booking.roomPrice || 0).toLocaleString()}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Taxes & Fees (18% GST)</Text>
            <Text style={styles.priceValue}>₹{(booking.taxes || 0).toLocaleString()}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.priceRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>₹{(booking.totalPrice || 0).toLocaleString()}</Text>
          </View>
        </View>

        {/* Booking Status */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="shield-checkmark" size={20} color="#00a680" />
            <Text style={styles.cardTitle}>Booking Status</Text>
          </View>
          <View style={styles.statusRow}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>Confirmed</Text>
          </View>
          <Text style={styles.statusNote}>
            Confirmation details have been sent to your registered email and phone number.
          </Text>
        </View>

        {/* Actions */}
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.shareBtn} onPress={handleShare}>
            <Ionicons name="share-outline" size={20} color="#00a680" />
            <Text style={styles.shareBtnText}>Share</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.homeBtn}
            onPress={() => navigation.navigate('Main')}
          >
            <Ionicons name="home" size={20} color="#fff" />
            <Text style={styles.homeBtnText}>Go Home</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fa' },
  scrollContent: { paddingBottom: 20 },
  successHeader: {
    alignItems: 'center',
    paddingVertical: 36,
    paddingHorizontal: 24,
    backgroundColor: '#00a680',
  },
  checkCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  successTitle: { fontSize: 26, fontWeight: 'bold', color: '#fff', marginTop: 16 },
  successSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.85)', marginTop: 6 },
  bookingIdBadge: {
    marginTop: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  bookingIdLabel: { fontSize: 11, color: 'rgba(255,255,255,0.7)', fontWeight: '600' },
  bookingIdText: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginTop: 2, letterSpacing: 1 },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    padding: 18,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },
  hotelImage: { width: '100%', height: 140, borderRadius: 12, marginBottom: 12 },
  hotelName: { fontSize: 18, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 6 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  infoText: { fontSize: 14, color: '#666' },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  dateBox: { alignItems: 'center', flex: 1 },
  dateLabel: { fontSize: 12, color: '#999', fontWeight: '600' },
  dateValue: { fontSize: 15, fontWeight: 'bold', color: '#1a1a1a', marginTop: 4 },
  dateTime: { fontSize: 11, color: '#999', marginTop: 2 },
  dateArrow: { alignItems: 'center', paddingHorizontal: 12 },
  nightsText: { fontSize: 11, color: '#00a680', fontWeight: '600', marginTop: 2 },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  detailLabel: { fontSize: 14, color: '#666' },
  detailValue: { fontSize: 14, fontWeight: '600', color: '#333' },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  priceLabel: { fontSize: 14, color: '#666' },
  priceValue: { fontSize: 14, color: '#333' },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 8 },
  totalLabel: { fontSize: 17, fontWeight: 'bold', color: '#1a1a1a' },
  totalValue: { fontSize: 17, fontWeight: 'bold', color: '#00a680' },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  statusDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#00a680' },
  statusText: { fontSize: 16, fontWeight: '700', color: '#00a680' },
  statusNote: { fontSize: 13, color: '#888', lineHeight: 19 },
  actionsRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 20,
    gap: 12,
  },
  shareBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#00a680',
    gap: 8,
  },
  shareBtnText: { fontSize: 15, fontWeight: '600', color: '#00a680' },
  homeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#00a680',
    gap: 8,
  },
  homeBtnText: { fontSize: 15, fontWeight: '600', color: '#fff' },
});
