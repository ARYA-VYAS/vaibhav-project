import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const SECTIONS = [
  {
    icon: 'information-circle-outline',
    title: '1. Information We Collect',
    content: `We collect the following types of information:\n\n**Personal Information:**\n• Full name, email address, and phone number during registration\n• Date of birth and gender (optional)\n• City and address for booking purposes\n• Government-issued ID (Aadhaar, PAN) for verification when required\n\n**Booking Information:**\n• Hotel booking history and preferences\n• Travel dates, destinations, and guest details\n• Payment method details (tokenized, never stored in full)\n\n**Technical Information:**\n• Device type, operating system, and app version\n• IP address and approximate location\n• App usage patterns and crash reports\n• Push notification tokens`,
  },
  {
    icon: 'shield-checkmark-outline',
    title: '2. How We Use Your Information',
    content: `Your information is used for:\n\n• Processing hotel bookings and payments\n• Sending booking confirmations, updates, and reminders\n• Personalizing hotel recommendations based on your preferences\n• Improving our services, features, and user experience\n• Communicating offers, deals, and travel inspiration (with your consent)\n• Fraud detection and prevention\n• Complying with legal requirements and government directives\n• Customer support and dispute resolution\n• Analytics to understand user behavior and improve the App`,
  },
  {
    icon: 'people-outline',
    title: '3. Information Sharing',
    content: `We may share your information with:\n\n• **Hotels & Service Providers:** Your booking details (name, dates, special requests) are shared with the hotel to fulfill your reservation.\n• **Payment Processors:** Encrypted payment data is shared with RBI-compliant payment gateways (Razorpay, CCAvenue) to process transactions.\n• **Legal Authorities:** When required by Indian law, court orders, or government agencies.\n• **Service Partners:** Trusted third parties who help us operate the App (analytics, cloud hosting, customer support) under strict data processing agreements.\n\nWe never sell your personal data to advertisers or third-party marketers.`,
  },
  {
    icon: 'lock-closed-outline',
    title: '4. Data Security',
    content: `We implement robust security measures:\n\n• 256-bit SSL/TLS encryption for all data in transit\n• AES-256 encryption for data at rest\n• PCI DSS Level 1 compliance for payment data\n• Regular security audits and penetration testing\n• Multi-factor authentication for sensitive operations\n• Data stored on secure servers within India (AWS Mumbai region)\n• Role-based access controls for employee data access\n• Automated threat monitoring and incident response\n\nDespite our best efforts, no method of transmission over the internet is 100% secure. We encourage users to protect their login credentials.`,
  },
  {
    icon: 'document-text-outline',
    title: '5. Your Rights Under DPDP Act',
    content: `Under India's Digital Personal Data Protection Act, 2023, you have the right to:\n\n• **Access:** Request a copy of the personal data we hold about you\n• **Correction:** Update or correct inaccurate personal data\n• **Erasure:** Request deletion of your personal data (subject to legal retention requirements)\n• **Portability:** Receive your data in a structured, machine-readable format\n• **Withdraw Consent:** Revoke consent for data processing at any time\n• **Nominate:** Appoint a nominee who can exercise your rights in case of death or incapacity\n• **Grievance Redressal:** File a complaint with our Grievance Officer or the Data Protection Board of India\n\nTo exercise these rights, contact our Data Protection Officer at dpo@travelagency.in`,
  },
  {
    icon: 'time-outline',
    title: '6. Data Retention',
    content: `• Active account data is retained as long as your account is active.\n• Booking records are retained for 8 years as per Indian tax and accounting regulations.\n• Payment records are retained for 10 years per RBI compliance requirements.\n• After account deletion, personal data is anonymized within 90 days.\n• Anonymized/aggregated data may be retained indefinitely for analytics.\n• Communication logs are retained for 3 years for dispute resolution.`,
  },
  {
    icon: 'notifications-outline',
    title: '7. Cookies & Tracking',
    content: `The App may use:\n\n• **Essential Cookies:** Required for app functionality (login sessions, preferences)\n• **Analytics Cookies:** To understand app usage and improve features (Google Analytics, Firebase)\n• **Push Notifications:** For booking reminders, offers, and travel updates (can be disabled in device settings)\n\nYou can manage cookie preferences in the App settings. Disabling essential cookies may affect App functionality.`,
  },
  {
    icon: 'globe-outline',
    title: '8. Cross-Border Data Transfer',
    content: `Your data is primarily stored and processed in India (AWS Mumbai region). In cases where data needs to be transferred outside India for cloud backup or service operations, we ensure:\n\n• Adequate data protection measures are in place\n• Standard contractual clauses are used\n• Compliance with DPDP Act provisions on cross-border data transfer\n• The receiving country provides adequate level of data protection`,
  },
  {
    icon: 'person-outline',
    title: '9. Children\'s Privacy',
    content: `• Our services are not directed at children under 18 years of age.\n• We do not knowingly collect personal data from children.\n• If we discover that a child's data has been collected without parental consent, we will delete it promptly.\n• Parents or guardians can contact us to request deletion of their child's data.`,
  },
  {
    icon: 'refresh-outline',
    title: '10. Changes to This Policy',
    content: `• We may update this Privacy Policy periodically.\n• Significant changes will be communicated via email and in-app notifications.\n• The latest version is always accessible within the App under Profile > Privacy Policy.\n• Continued use of the App after updates constitutes acceptance of the revised policy.`,
  },
];

export default function PrivacyPolicyScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Banner */}
        <View style={styles.banner}>
          <Ionicons name="shield-checkmark" size={40} color="#00a680" />
          <Text style={styles.bannerTitle}>Your Privacy Matters</Text>
          <Text style={styles.bannerSubtitle}>
            We are committed to protecting your personal data in compliance with India's Digital Personal Data Protection Act, 2023.
          </Text>
        </View>

        {/* Last Updated */}
        <View style={styles.updateRow}>
          <Ionicons name="calendar-outline" size={16} color="#666" />
          <Text style={styles.updateText}>Effective Date: 1 January 2026 | Last Updated: 1 January 2026</Text>
        </View>

        {/* Sections */}
        {SECTIONS.map((section, index) => (
          <View key={index} style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name={section.icon} size={22} color="#00a680" />
              <Text style={styles.sectionTitle}>{section.title}</Text>
            </View>
            <Text style={styles.sectionContent}>{section.content}</Text>
          </View>
        ))}

        {/* Contact DPO */}
        <View style={styles.dpoCard}>
          <Text style={styles.dpoTitle}>Data Protection Officer</Text>
          <Text style={styles.dpoName}>Ms. Priya Mehta</Text>
          <TouchableOpacity onPress={() => Linking.openURL('mailto:dpo@travelagency.in')}>
            <Text style={styles.dpoEmail}>📧 dpo@travelagency.in</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => Linking.openURL('tel:18001234567')}>
            <Text style={styles.dpoPhone}>📞 1800-123-4567 (Toll-free)</Text>
          </TouchableOpacity>
          <Text style={styles.dpoAddress}>
            🏢 Tower B, 5th Floor, Cyber Hub,{'\n'}DLF Phase 2, Gurugram, Haryana 122002
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © 2026 Travel Agency India Pvt. Ltd.
          </Text>
          <Text style={styles.footerText}>
            Compliant with DPDP Act, 2023 | IT Act, 2000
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
    paddingBottom: 40,
  },
  banner: {
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 24,
    backgroundColor: '#f0faf8',
  },
  bannerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 12,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  updateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 6,
  },
  updateText: {
    fontSize: 12,
    color: '#666',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    flex: 1,
  },
  sectionContent: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
    marginLeft: 32,
  },
  dpoCard: {
    marginHorizontal: 20,
    marginTop: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e8e8e8',
  },
  dpoTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#999',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  dpoName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  dpoEmail: {
    fontSize: 14,
    color: '#1a73e8',
    marginBottom: 4,
  },
  dpoPhone: {
    fontSize: 14,
    color: '#1a73e8',
    marginBottom: 4,
  },
  dpoAddress: {
    fontSize: 13,
    color: '#666',
    lineHeight: 19,
    marginTop: 6,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    marginTop: 24,
    marginHorizontal: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});
