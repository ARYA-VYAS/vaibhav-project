import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const NOTIFICATIONS = [
  {
    id: '1',
    type: 'booking',
    icon: 'checkmark-circle',
    iconColor: '#00a680',
    title: 'Booking Confirmed!',
    message: 'Your stay at Taj Lake Palace, Udaipur from 15 Mar - 18 Mar is confirmed. Booking ID: BK78A4F2',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    type: 'offer',
    icon: 'pricetag',
    iconColor: '#ff6f00',
    title: 'Flash Sale 🔥 40% Off',
    message: 'Exclusive Gujarat hotels sale! Get up to 40% off on hotels in Ahmedabad, Vadodara & Valsad. Use code: GUJARAT40. Valid till Feb 28.',
    time: '5 hours ago',
    read: false,
  },
  {
    id: '3',
    type: 'reminder',
    icon: 'alarm',
    iconColor: '#1a73e8',
    title: 'Trip Reminder',
    message: 'Your Goa Beach Vacation starts in 3 days! Don\'t forget to pack sunscreen and your swimwear. Check-in time: 2:00 PM.',
    time: '1 day ago',
    read: false,
  },
  {
    id: '4',
    type: 'review',
    icon: 'star',
    iconColor: '#FFB800',
    title: 'Rate Your Stay',
    message: 'How was your experience at The Oberoi, Mumbai? Share your review and help other travellers make better choices!',
    time: '2 days ago',
    read: true,
  },
  {
    id: '5',
    type: 'offer',
    icon: 'gift',
    iconColor: '#e91e63',
    title: 'Weekend Getaway Deal',
    message: 'Planning a weekend trip? Book a 2-night stay at any Sayaji Hotel and get complimentary breakfast for ₹4,999. Limited rooms!',
    time: '3 days ago',
    read: true,
  },
  {
    id: '6',
    type: 'ai',
    icon: 'sparkles',
    iconColor: '#7c4dff',
    title: 'AI Trip Planner is Live! 🤖',
    message: 'Our new AI-powered trip planner is here! Get personalized itineraries for any Indian destination in seconds. Try it now!',
    time: '4 days ago',
    read: true,
  },
  {
    id: '7',
    type: 'booking',
    icon: 'information-circle',
    iconColor: '#00a680',
    title: 'Price Drop Alert',
    message: 'Great news! ITC Narmada Ahmedabad dropped from ₹12,500 to ₹9,800/night for your selected dates. Book now before prices go up!',
    time: '5 days ago',
    read: true,
  },
  {
    id: '8',
    type: 'system',
    icon: 'shield-checkmark',
    iconColor: '#4caf50',
    title: 'Account Secured',
    message: 'Your account password was updated successfully. If you didn\'t make this change, contact support immediately.',
    time: '1 week ago',
    read: true,
  },
  {
    id: '9',
    type: 'offer',
    icon: 'airplane',
    iconColor: '#2196f3',
    title: 'Monsoon Special Packages',
    message: 'Explore Kerala backwaters, Coorg coffee plantations, and Meghalaya waterfalls with our monsoon packages starting at ₹15,999.',
    time: '1 week ago',
    read: true,
  },
  {
    id: '10',
    type: 'reminder',
    icon: 'card',
    iconColor: '#ff5722',
    title: 'Payment Successful',
    message: '₹28,000 paid via UPI for booking at Taj Lake Palace. Transaction ID: TXN892347. GST Invoice has been mailed.',
    time: '2 weeks ago',
    read: true,
  },
];

export default function NotificationsScreen({ navigation }) {
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleNotificationPress = (notification) => {
    setNotifications(prev =>
      prev.map(n => n.id === notification.id ? { ...n, read: true } : n)
    );

    if (notification.type === 'ai') {
      navigation.navigate('AITripPlanner');
    } else if (notification.type === 'offer') {
      navigation.navigate('Search');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Notifications</Text>
          {unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadBadgeText}>{unreadCount}</Text>
            </View>
          )}
        </View>
        {unreadCount > 0 ? (
          <TouchableOpacity onPress={markAllRead}>
            <Text style={styles.markAllText}>Mark all read</Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: 80 }} />
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContent}>
        {/* Unread section */}
        {notifications.filter(n => !n.read).length > 0 && (
          <>
            <Text style={styles.sectionLabel}>NEW</Text>
            {notifications.filter(n => !n.read).map(notification => (
              <TouchableOpacity
                key={notification.id}
                style={[styles.notificationCard, styles.unreadCard]}
                onPress={() => handleNotificationPress(notification)}
                activeOpacity={0.7}
              >
                <View style={[styles.iconBox, { backgroundColor: notification.iconColor + '15' }]}>
                  <Ionicons name={notification.icon} size={22} color={notification.iconColor} />
                </View>
                <View style={styles.notifContent}>
                  <View style={styles.notifHeader}>
                    <Text style={styles.notifTitle}>{notification.title}</Text>
                    <View style={styles.unreadDot} />
                  </View>
                  <Text style={styles.notifMessage} numberOfLines={3}>{notification.message}</Text>
                  <Text style={styles.notifTime}>{notification.time}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </>
        )}

        {/* Read section */}
        {notifications.filter(n => n.read).length > 0 && (
          <>
            <Text style={styles.sectionLabel}>EARLIER</Text>
            {notifications.filter(n => n.read).map(notification => (
              <TouchableOpacity
                key={notification.id}
                style={styles.notificationCard}
                onPress={() => handleNotificationPress(notification)}
                activeOpacity={0.7}
              >
                <View style={[styles.iconBox, { backgroundColor: notification.iconColor + '10' }]}>
                  <Ionicons name={notification.icon} size={22} color={notification.iconColor + '99'} />
                </View>
                <View style={styles.notifContent}>
                  <Text style={[styles.notifTitle, { color: '#666' }]}>{notification.title}</Text>
                  <Text style={[styles.notifMessage, { color: '#999' }]} numberOfLines={2}>{notification.message}</Text>
                  <Text style={styles.notifTime}>{notification.time}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </>
        )}

        <View style={{ height: 30 }} />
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
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  unreadBadge: {
    backgroundColor: '#ff4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  unreadBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  markAllText: {
    fontSize: 13,
    color: '#00a680',
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#999',
    letterSpacing: 1,
    marginBottom: 12,
    marginTop: 8,
  },
  notificationCard: {
    flexDirection: 'row',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  unreadCard: {
    backgroundColor: '#f0faf8',
    borderColor: '#d0ece5',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notifContent: {
    flex: 1,
  },
  notifHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  notifTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a1a',
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00a680',
    marginLeft: 8,
  },
  notifMessage: {
    fontSize: 13,
    color: '#555',
    lineHeight: 19,
    marginTop: 4,
  },
  notifTime: {
    fontSize: 11,
    color: '#bbb',
    marginTop: 6,
  },
});
