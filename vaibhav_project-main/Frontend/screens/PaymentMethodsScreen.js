import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
  Modal,
  Dimensions,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const PAYMENT_OPTIONS = [
  {
    id: 'upi',
    title: 'UPI',
    subtitle: 'Google Pay, PhonePe, Paytm, BHIM',
    icon: 'phone-portrait-outline',
    color: '#5f259f',
  },
  {
    id: 'card',
    title: 'Credit / Debit Card',
    subtitle: 'Visa, Mastercard, RuPay',
    icon: 'card-outline',
    color: '#1a73e8',
  },
  {
    id: 'netbanking',
    title: 'Net Banking',
    subtitle: 'SBI, HDFC, ICICI, Kotak, Axis & more',
    icon: 'business-outline',
    color: '#0d47a1',
  },
];

const BANKS = [
  'State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Kotak Mahindra Bank',
  'Axis Bank', 'Punjab National Bank', 'Bank of Baroda', 'Union Bank',
  'Canara Bank', 'Bank of India', 'IndusInd Bank', 'Yes Bank',
];

export default function PaymentMethodsScreen({ navigation }) {
  const [savedUPI, setSavedUPI] = useState([]);
  const [savedCards, setSavedCards] = useState([]);
  const [showUPIModal, setShowUPIModal] = useState(false);
  const [showCardModal, setShowCardModal] = useState(false);
  const [showBankModal, setShowBankModal] = useState(false);
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');

  const handleAddUPI = () => {
    if (!upiId.includes('@')) {
      Alert.alert('Invalid UPI ID', 'Please enter a valid UPI ID (e.g. name@upi)');
      return;
    }
    setSavedUPI((prev) => [...prev, { id: Date.now().toString(), upiId }]);
    setUpiId('');
    setShowUPIModal(false);
    Alert.alert('UPI Added ✅', `${upiId} has been added successfully.`);
  };

  const handleAddCard = () => {
    if (cardNumber.replace(/\s/g, '').length < 16) {
      Alert.alert('Invalid Card', 'Please enter a valid 16-digit card number.');
      return;
    }
    if (!cardName.trim()) {
      Alert.alert('Required', 'Please enter the cardholder name.');
      return;
    }
    const masked = '•••• •••• •••• ' + cardNumber.replace(/\s/g, '').slice(-4);
    setSavedCards((prev) => [...prev, { id: Date.now().toString(), masked, name: cardName }]);
    setCardNumber('');
    setCardName('');
    setCardExpiry('');
    setShowCardModal(false);
    Alert.alert('Card Added ✅', 'Your card has been saved securely.');
  };

  const handleSelectBank = (bank) => {
    setShowBankModal(false);
    Alert.alert('Net Banking', `${bank} selected. You will be redirected to your bank's portal during payment.`);
  };

  const handlePaymentOption = (id) => {
    switch (id) {
      case 'upi':
        setShowUPIModal(true);
        break;
      case 'card':
        setShowCardModal(true);
        break;
      case 'netbanking':
        setShowBankModal(true);
        break;
    }
  };

  const removeUPI = (id) => {
    Alert.alert('Remove UPI', 'Remove this UPI ID?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => setSavedUPI(prev => prev.filter(u => u.id !== id)) },
    ]);
  };

  const removeCard = (id) => {
    Alert.alert('Remove Card', 'Remove this card?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => setSavedCards(prev => prev.filter(c => c.id !== id)) },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment Methods</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Payment Options */}
        <Text style={styles.sectionTitle}>ADD PAYMENT METHOD</Text>
        {PAYMENT_OPTIONS.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={styles.optionCard}
            onPress={() => handlePaymentOption(option.id)}
            activeOpacity={0.7}
          >
            <View style={[styles.optionIcon, { backgroundColor: option.color + '15' }]}>
              <Ionicons name={option.icon} size={24} color={option.color} />
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>{option.title}</Text>
              <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
            </View>
            <Ionicons name="add-circle-outline" size={24} color="#00a680" />
          </TouchableOpacity>
        ))}

        {/* Saved UPI IDs */}
        {savedUPI.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { marginTop: 28 }]}>SAVED UPI IDs</Text>
            {savedUPI.map((item) => (
              <View key={item.id} style={styles.savedItem}>
                <Ionicons name="phone-portrait-outline" size={20} color="#5f259f" />
                <Text style={styles.savedText}>{item.upiId}</Text>
                <TouchableOpacity onPress={() => removeUPI(item.id)}>
                  <Ionicons name="trash-outline" size={20} color="#ff4444" />
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}

        {/* Saved Cards */}
        {savedCards.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { marginTop: 28 }]}>SAVED CARDS</Text>
            {savedCards.map((item) => (
              <View key={item.id} style={styles.savedItem}>
                <Ionicons name="card-outline" size={20} color="#1a73e8" />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.savedText}>{item.masked}</Text>
                  <Text style={{ fontSize: 12, color: '#999' }}>{item.name}</Text>
                </View>
                <TouchableOpacity onPress={() => removeCard(item.id)}>
                  <Ionicons name="trash-outline" size={20} color="#ff4444" />
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}

        {/* Security Note */}
        <View style={styles.securityNote}>
          <Ionicons name="shield-checkmark" size={20} color="#00a680" />
          <Text style={styles.securityText}>
            Your payment information is secured with 256-bit encryption. We comply with RBI guidelines and PCI DSS standards for safe transactions.
          </Text>
        </View>
      </ScrollView>

      {/* UPI Modal */}
      <Modal visible={showUPIModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add UPI ID</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="yourname@upi"
              value={upiId}
              onChangeText={setUpiId}
              autoCapitalize="none"
              placeholderTextColor="#bbb"
            />
            <Text style={styles.modalHint}>Examples: name@oksbi, name@okicici, name@paytm</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.modalCancelBtn} onPress={() => setShowUPIModal(false)}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalSaveBtn} onPress={handleAddUPI}>
                <Text style={styles.modalSaveText}>Add UPI</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Card Modal */}
      <Modal visible={showCardModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Card</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Card Number"
              value={cardNumber}
              onChangeText={(t) => setCardNumber(t.replace(/[^0-9\s]/g, '').slice(0, 19))}
              keyboardType="numeric"
              maxLength={19}
              placeholderTextColor="#bbb"
            />
            <TextInput
              style={styles.modalInput}
              placeholder="Cardholder Name"
              value={cardName}
              onChangeText={setCardName}
              placeholderTextColor="#bbb"
            />
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TextInput
                style={[styles.modalInput, { flex: 1 }]}
                placeholder="MM/YY"
                value={cardExpiry}
                onChangeText={setCardExpiry}
                keyboardType="numeric"
                maxLength={5}
                placeholderTextColor="#bbb"
              />
              <TextInput
                style={[styles.modalInput, { flex: 1 }]}
                placeholder="CVV"
                keyboardType="numeric"
                maxLength={3}
                secureTextEntry
                placeholderTextColor="#bbb"
              />
            </View>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.modalCancelBtn} onPress={() => setShowCardModal(false)}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalSaveBtn} onPress={handleAddCard}>
                <Text style={styles.modalSaveText}>Save Card</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Bank Modal */}
      <Modal visible={showBankModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { maxHeight: '70%' }]}>
            <Text style={styles.modalTitle}>Select Bank</Text>
            <ScrollView showsVerticalScrollIndicator={false}>
              {BANKS.map((bank) => (
                <TouchableOpacity
                  key={bank}
                  style={styles.bankItem}
                  onPress={() => handleSelectBank(bank)}
                >
                  <Ionicons name="business-outline" size={20} color="#0d47a1" />
                  <Text style={styles.bankText}>{bank}</Text>
                  <Ionicons name="chevron-forward" size={18} color="#999" />
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity
              style={[styles.modalCancelBtn, { alignSelf: 'center', marginTop: 12 }]}
              onPress={() => setShowBankModal(false)}
            >
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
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
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#999',
    letterSpacing: 1,
    marginBottom: 14,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  optionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  optionSubtitle: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  savedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
    gap: 12,
  },
  savedText: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#f0faf8',
    borderRadius: 12,
    padding: 16,
    marginTop: 30,
    gap: 10,
  },
  securityText: {
    flex: 1,
    fontSize: 13,
    color: '#666',
    lineHeight: 19,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 18,
  },
  modalInput: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e8e8e8',
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 15,
    color: '#333',
    marginBottom: 12,
  },
  modalHint: {
    fontSize: 12,
    color: '#999',
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  modalCancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  modalCancelText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#666',
  },
  modalSaveBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#00a680',
    alignItems: 'center',
  },
  modalSaveText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },
  bankItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    gap: 12,
  },
  bankText: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
});
