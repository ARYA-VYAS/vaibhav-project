import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    content: `By downloading, installing, or using the Travel Agency India mobile application ("App"), you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use the App.\n\nThese Terms constitute a legally binding agreement between you ("User") and Travel Agency India Pvt. Ltd. ("Company"), a company registered under the laws of India with CIN: U74999HR2024PTC012345.`,
  },
  {
    title: '2. Services Offered',
    content: `The App provides the following services across India:\n\n• Hotel search and booking\n• Travel experience discovery\n• Trip planning and itinerary management\n• Travel reviews and recommendations\n• Price comparison across hotels\n• Cab, flight, and train booking redirects\n\nAll bookings are subject to availability and the specific terms of the hotel or service provider.`,
  },
  {
    title: '3. User Account & Registration',
    content: `• You must be at least 18 years of age to create an account.\n• You are responsible for maintaining the confidentiality of your login credentials.\n• You agree to provide accurate, current, and complete information during registration.\n• One person may maintain only one account.\n• You are responsible for all activity under your account.\n• We reserve the right to suspend or terminate accounts that violate these Terms.`,
  },
  {
    title: '4. Booking & Payment',
    content: `• All prices are displayed in Indian Rupees (₹/INR) and include applicable GST.\n• Payment can be made via UPI, Credit/Debit Cards (Visa, Mastercard, RuPay), Net Banking, and digital wallets.\n• A booking is confirmed only after successful payment and receipt of confirmation.\n• Prices are subject to change without prior notice until a booking is confirmed.\n• GST invoices will be provided for all bookings as per Indian tax regulations.`,
  },
  {
    title: '5. Cancellation & Refund Policy',
    content: `• Free cancellation is available up to 24 hours before check-in for most hotels.\n• Cancellation within 24 hours of check-in may attract charges of up to 100% of the first night's tariff.\n• Refunds will be processed within 5-7 business days to the original payment method.\n• UPI refunds are typically processed within 48 hours.\n• No-show (failure to check-in without cancellation) is non-refundable.\n• Refund timelines are subject to the respective bank's processing times.\n• Any disputes regarding refunds must be raised within 30 days of the booking date.`,
  },
  {
    title: '6. User Conduct',
    content: `Users agree not to:\n\n• Use the App for any unlawful purpose\n• Post false, misleading, or defamatory reviews\n• Attempt to hack, reverse engineer, or compromise the App's security\n• Use automated bots or scrapers to access the App\n• Impersonate other users or entities\n• Share booking confirmations with unauthorized parties\n• Engage in fraudulent or misleading transactions`,
  },
  {
    title: '7. Reviews & Content',
    content: `• Users may post reviews, photos, and tips about hotels and experiences.\n• Reviews must be honest, relevant, and based on personal experience.\n• We reserve the right to remove reviews that are offensive, defamatory, or violate community guidelines.\n• By posting content, you grant us a non-exclusive, royalty-free license to use, display, and distribute the content.\n• You retain ownership of your content.`,
  },
  {
    title: '8. Intellectual Property',
    content: `• All content, design, logos, and trademarks in the App are owned by Travel Agency India Pvt. Ltd.\n• Users may not copy, modify, distribute, or create derivative works without written permission.\n• The "Travel Agency India" name and logo are registered trademarks.`,
  },
  {
    title: '9. Limitation of Liability',
    content: `• The Company acts as an intermediary between users and hotels/service providers.\n• We are not responsible for the quality, safety, or legality of hotels listed on the platform.\n• Our maximum liability shall not exceed the amount paid by the user for the specific booking in question.\n• We shall not be liable for any indirect, incidental, or consequential damages.\n• Force majeure events (natural disasters, pandemics, government actions) relieve the Company of liability.`,
  },
  {
    title: '10. Dispute Resolution',
    content: `• Any disputes arising from the use of the App shall be governed by the laws of India.\n• Disputes shall first be resolved through mediation.\n• If mediation fails, disputes shall be subject to the exclusive jurisdiction of courts in Gurugram, Haryana, India.\n• Users may also file complaints with the Consumer Disputes Redressal Commission as per the Consumer Protection Act, 2019.`,
  },
  {
    title: '11. Amendments',
    content: `• We reserve the right to modify these Terms at any time.\n• Users will be notified of significant changes via email or in-app notification.\n• Continued use of the App after changes constitutes acceptance of the revised Terms.\n• The latest version of Terms is always available within the App.`,
  },
  {
    title: '12. Contact Information',
    content: `For any queries regarding these Terms & Conditions:\n\n📧 Email: legal@travelagency.in\n📞 Phone: 1800-123-4567 (Toll-free)\n🏢 Address: Tower B, 5th Floor, Cyber Hub, DLF Phase 2, Gurugram, Haryana 122002, India\n\nGrievance Officer: Mr. Rahul Sharma\nEmail: grievance@travelagency.in`,
  },
];

export default function TermsConditionsScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Terms & Conditions</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Last Updated */}
        <View style={styles.updateBanner}>
          <Ionicons name="document-text" size={20} color="#00a680" />
          <Text style={styles.updateText}>Last Updated: 1 January 2026</Text>
        </View>

        <Text style={styles.intro}>
          Welcome to Travel Agency India. Please read these Terms and Conditions carefully before using our services. These terms apply to all users of the Travel Agency India mobile application.
        </Text>

        {/* Sections */}
        {SECTIONS.map((section, index) => (
          <View key={index} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionContent}>{section.content}</Text>
          </View>
        ))}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © 2026 Travel Agency India Pvt. Ltd. All rights reserved.
          </Text>
          <Text style={styles.footerText}>
            Registered under the Companies Act, 2013
          </Text>
        </View>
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
    padding: 20,
    paddingBottom: 40,
  },
  updateBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0faf8',
    padding: 12,
    borderRadius: 10,
    gap: 8,
    marginBottom: 16,
  },
  updateText: {
    fontSize: 13,
    color: '#00a680',
    fontWeight: '600',
  },
  intro: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 10,
  },
  sectionContent: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    marginTop: 16,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});
