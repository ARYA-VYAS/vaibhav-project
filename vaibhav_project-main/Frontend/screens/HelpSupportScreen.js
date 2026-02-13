import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const FAQ_DATA = [
  {
    id: '1',
    question: 'How do I book a hotel?',
    answer: 'Search for your destination, select a hotel, choose your dates and rooms, and proceed to payment. You\'ll receive a booking confirmation via email and SMS.',
  },
  {
    id: '2',
    question: 'What is the cancellation policy?',
    answer: 'Free cancellation is available up to 24 hours before check-in for most hotels. Some properties may have stricter policies. Check the hotel details page for specific cancellation terms.',
  },
  {
    id: '3',
    question: 'How can I modify my booking?',
    answer: 'Go to My Trips, select the booking you want to modify, and tap "Modify Booking". You can change dates, rooms, or guest count subject to availability.',
  },
  {
    id: '4',
    question: 'What payment methods are accepted?',
    answer: 'We accept UPI (Google Pay, PhonePe, Paytm, BHIM), Credit/Debit Cards (Visa, Mastercard, RuPay), Net Banking (all major Indian banks), and Wallets (Paytm, Amazon Pay, MobiKwik).',
  },
  {
    id: '5',
    question: 'How do I get a refund?',
    answer: 'Refunds are processed within 5-7 business days to your original payment method. For UPI payments, refunds typically arrive within 48 hours. For card/net banking, it may take up to 7 days.',
  },
  {
    id: '6',
    question: 'Is my payment information secure?',
    answer: 'Absolutely! We use 256-bit SSL encryption and comply with PCI DSS standards. Your payment data is tokenized and we never store your full card details. We also follow RBI guidelines for digital payments.',
  },
  {
    id: '7',
    question: 'Can I book for someone else?',
    answer: 'Yes, during booking you can enter the guest\'s name and details. The primary guest name on the booking must match the ID proof presented at the hotel.',
  },
  {
    id: '8',
    question: 'Do you offer group bookings?',
    answer: 'Yes! For groups of 5+ rooms, contact our support team for special group rates and customized packages. We also offer corporate tie-ups for business travel.',
  },
];

const CONTACT_OPTIONS = [
  {
    id: 'phone',
    icon: 'call-outline',
    title: 'Call Us',
    subtitle: 'Toll-free: 1800-123-4567',
    color: '#00a680',
    action: () => Linking.openURL('tel:18001234567'),
  },
  {
    id: 'whatsapp',
    icon: 'logo-whatsapp',
    title: 'WhatsApp',
    subtitle: '+91 98765 43210',
    color: '#25D366',
    action: () => Linking.openURL('https://wa.me/919876543210'),
  },
  {
    id: 'email',
    icon: 'mail-outline',
    title: 'Email Support',
    subtitle: 'support@travelagency.in',
    color: '#1a73e8',
    action: () => Linking.openURL('mailto:support@travelagency.in?subject=Help%20Request'),
  },
  {
    id: 'chat',
    icon: 'chatbubble-ellipses-outline',
    title: 'Live Chat',
    subtitle: 'Available 24/7',
    color: '#ff6f00',
    action: () => Alert.alert('Live Chat', 'Live chat feature will be available soon! Please use WhatsApp or call for immediate assistance.'),
  },
];

export default function HelpSupportScreen({ navigation }) {
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [feedbackText, setFeedbackText] = useState('');

  const toggleFAQ = (id) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  const handleFeedback = () => {
    if (!feedbackText.trim()) {
      Alert.alert('Empty Feedback', 'Please write your feedback before submitting.');
      return;
    }
    Alert.alert(
      'Thank You! 🙏',
      'Your feedback has been submitted. Our team will review it and get back to you if needed.',
      [{ text: 'OK', onPress: () => setFeedbackText('') }]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Hero */}
        <View style={styles.heroSection}>
          <Ionicons name="help-buoy" size={48} color="#00a680" />
          <Text style={styles.heroTitle}>How can we help you?</Text>
          <Text style={styles.heroSubtitle}>Find answers to common questions or reach out to our support team</Text>
        </View>

        {/* Contact Options */}
        <Text style={styles.sectionTitle}>CONTACT US</Text>
        <View style={styles.contactGrid}>
          {CONTACT_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.contactCard}
              onPress={option.action}
              activeOpacity={0.7}
            >
              <View style={[styles.contactIconBg, { backgroundColor: option.color + '15' }]}>
                <Ionicons name={option.icon} size={24} color={option.color} />
              </View>
              <Text style={styles.contactTitle}>{option.title}</Text>
              <Text style={styles.contactSubtitle}>{option.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* FAQ */}
        <Text style={[styles.sectionTitle, { marginTop: 28 }]}>FREQUENTLY ASKED QUESTIONS</Text>
        {FAQ_DATA.map((faq) => (
          <TouchableOpacity
            key={faq.id}
            style={styles.faqCard}
            onPress={() => toggleFAQ(faq.id)}
            activeOpacity={0.7}
          >
            <View style={styles.faqHeader}>
              <View style={styles.faqQIcon}>
                <Text style={styles.faqQText}>Q</Text>
              </View>
              <Text style={styles.faqQuestion}>{faq.question}</Text>
              <Ionicons
                name={expandedFAQ === faq.id ? 'chevron-up' : 'chevron-down'}
                size={20}
                color="#999"
              />
            </View>
            {expandedFAQ === faq.id && (
              <View style={styles.faqAnswer}>
                <Text style={styles.faqAnswerText}>{faq.answer}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}

        {/* Feedback */}
        <Text style={[styles.sectionTitle, { marginTop: 28 }]}>SEND US FEEDBACK</Text>
        <View style={styles.feedbackCard}>
          <TextInput
            style={styles.feedbackInput}
            placeholder="Tell us how we can improve..."
            value={feedbackText}
            onChangeText={setFeedbackText}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            placeholderTextColor="#bbb"
          />
          <TouchableOpacity style={styles.feedbackBtn} onPress={handleFeedback}>
            <Ionicons name="send" size={18} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.feedbackBtnText}>Submit Feedback</Text>
          </TouchableOpacity>
        </View>

        {/* Office Info */}
        <View style={styles.officeCard}>
          <Ionicons name="business" size={22} color="#00a680" />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.officeTitle}>Travel Agency India Pvt. Ltd.</Text>
            <Text style={styles.officeText}>Registered Office: Tower B, 5th Floor{'\n'}Cyber Hub, DLF Phase 2{'\n'}Gurugram, Haryana 122002{'\n'}India</Text>
            <Text style={[styles.officeText, { marginTop: 6 }]}>CIN: U74999HR2024PTC012345{'\n'}GSTIN: 06AABCT1234P1ZQ</Text>
          </View>
        </View>

        <View style={{ height: 40 }} />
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
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 24,
    backgroundColor: '#f0faf8',
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 12,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#999',
    letterSpacing: 1,
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 14,
  },
  contactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 14,
    gap: 10,
  },
  contactCard: {
    width: '47%',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  contactIconBg: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  contactTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  contactSubtitle: {
    fontSize: 11,
    color: '#888',
    marginTop: 3,
    textAlign: 'center',
  },
  faqCard: {
    marginHorizontal: 20,
    marginBottom: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    overflow: 'hidden',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 10,
  },
  faqQIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#00a680',
    justifyContent: 'center',
    alignItems: 'center',
  },
  faqQText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  faqQuestion: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  faqAnswer: {
    paddingHorizontal: 14,
    paddingBottom: 14,
    paddingTop: 0,
    marginLeft: 38,
  },
  faqAnswerText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
  feedbackCard: {
    marginHorizontal: 20,
  },
  feedbackInput: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e8e8e8',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#333',
    minHeight: 100,
    marginBottom: 12,
  },
  feedbackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00a680',
    paddingVertical: 14,
    borderRadius: 12,
  },
  feedbackBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  officeCard: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 28,
    backgroundColor: '#f8f9fa',
    borderRadius: 14,
    padding: 16,
  },
  officeTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  officeText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 19,
  },
});
