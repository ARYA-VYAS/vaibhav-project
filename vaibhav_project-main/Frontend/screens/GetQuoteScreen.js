import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Generate dates for next 60 days
const generateDates = () => {
  const dates = [];
  const today = new Date();
  for (let i = 1; i <= 60; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(d);
  }
  return dates;
};

const formatDate = (date) => {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
};

const ADULT_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20];

export default function GetQuoteScreen({ navigation }) {
  const [formData, setFormData] = useState({
    goingTo: '',
    goingFrom: '',
    travelDate: null,
    noOfAdults: 2,
    name: '',
    number: '',
    email: '',
  });
  const [errors, setErrors] = useState({});
  const [showDateModal, setShowDateModal] = useState(false);
  const [showAdultsModal, setShowAdultsModal] = useState(false);
  const [generatedQuote, setGeneratedQuote] = useState(null);

  const dates = generateDates();

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'This field is required';
    if (!formData.number) newErrors.number = 'This field is required';
    if (!formData.email) newErrors.email = 'This field is required';
    if (!formData.goingTo) newErrors.goingTo = 'Please enter a destination';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generateRandomQuote = () => {
    const basePrice = Math.floor(Math.random() * 8000) + 3000; // ₹3000-₹11000 per person/day
    const numDays = Math.floor(Math.random() * 5) + 3; // 3-7 days
    const numAdults = formData.noOfAdults || 2;
    const accommodation = basePrice * numDays;
    const transport = Math.floor(Math.random() * 5000) + 2000;
    const meals = Math.floor(Math.random() * 800 + 500) * numDays;
    const activities = Math.floor(Math.random() * 3000) + 1000;
    const perPersonTotal = accommodation + transport + meals + activities;
    const subtotal = perPersonTotal * numAdults;
    const gst = Math.round(subtotal * 0.05);
    const total = subtotal + gst;

    return {
      destination: formData.goingTo || 'India',
      from: formData.goingFrom || 'Your City',
      duration: `${numDays} Days / ${numDays - 1} Nights`,
      travellers: numAdults,
      breakdown: [
        { label: `Accommodation (${numDays} nights × ₹${basePrice.toLocaleString()})`, amount: accommodation },
        { label: 'Transport & Transfers', amount: transport },
        { label: `Meals (${numDays} days)`, amount: meals },
        { label: 'Activities & Sightseeing', amount: activities },
      ],
      perPerson: perPersonTotal,
      subtotal,
      gst,
      total,
      validTill: (() => { const d = new Date(); d.setDate(d.getDate() + 7); return formatDate(d); })(),
    };
  };

  const handleSubmit = () => {
    if (validateForm()) {
      const quote = generateRandomQuote();
      setGeneratedQuote(quote);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Get Your Free Travel Quote</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Going To */}
          <View style={styles.inputContainer}>
            <TextInput
              style={[styles.input, errors.goingTo && styles.inputError]}
              placeholder="Where in India? (e.g. Goa, Rajasthan, Kerala)"
              placeholderTextColor="#999"
              value={formData.goingTo}
              onChangeText={(text) => setFormData({ ...formData, goingTo: text })}
            />
            {errors.goingTo && <Text style={styles.errorText}>{errors.goingTo}</Text>}
          </View>

          {/* Going From */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Your city (e.g. Mumbai, Delhi, Vadodara)"
              placeholderTextColor="#999"
              value={formData.goingFrom}
              onChangeText={(text) => setFormData({ ...formData, goingFrom: text })}
            />
          </View>

          {/* Travel Date & No. of Adults */}
          <View style={styles.rowContainer}>
            <View style={[styles.inputContainer, styles.halfInput]}>
              <TouchableOpacity style={styles.dateInput} onPress={() => setShowDateModal(true)}>
                <Text style={formData.travelDate ? styles.inputText : styles.placeholderText}>
                  {formData.travelDate ? formatDate(formData.travelDate) : 'Travel date'}
                </Text>
                <Ionicons name="calendar-outline" size={20} color="#00a680" />
              </TouchableOpacity>
            </View>
            <View style={[styles.inputContainer, styles.halfInput]}>
              <TouchableOpacity style={styles.selectInput} onPress={() => setShowAdultsModal(true)}>
                <Text style={styles.inputText}>
                  {formData.noOfAdults} Adult{formData.noOfAdults > 1 ? 's' : ''}
                </Text>
                <Ionicons name="chevron-down" size={20} color="#00a680" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Name */}
          <View style={styles.inputContainer}>
            <TextInput
              style={[styles.input, errors.name && styles.inputError]}
              placeholder="Enter name"
              placeholderTextColor="#999"
              value={formData.name}
              onChangeText={(text) => setFormData({ ...formData, name: text })}
            />
            {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
          </View>

          {/* Number */}
          <View style={styles.inputContainer}>
            <TextInput
              style={[styles.input, errors.number && styles.inputError]}
              placeholder="Enter number"
              placeholderTextColor="#999"
              keyboardType="phone-pad"
              value={formData.number}
              onChangeText={(text) => setFormData({ ...formData, number: text })}
            />
            {errors.number && <Text style={styles.errorText}>{errors.number}</Text>}
          </View>

          {/* Email */}
          <View style={styles.inputContainer}>
            <TextInput
              style={[styles.input, errors.email && styles.inputError]}
              placeholder="Enter email"
              placeholderTextColor="#999"
              keyboardType="email-address"
              autoCapitalize="none"
              value={formData.email}
              onChangeText={(text) => setFormData({ ...formData, email: text })}
            />
            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Ionicons name="sparkles" size={20} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.submitButtonText}>Generate Free Quote</Text>
          </TouchableOpacity>

          {/* Terms */}
          <Text style={styles.termsText}>
            By clicking submit, I agree to receive calls/texts by an automatic dialing system
          </Text>

          {/* Generated Quote Display */}
          {generatedQuote && (
            <View style={styles.quoteCard}>
              <View style={styles.quoteHeader}>
                <Text style={styles.quoteHeaderText}>✨ Your Travel Quote</Text>
                <TouchableOpacity onPress={() => setGeneratedQuote(null)}>
                  <Ionicons name="close-circle" size={24} color="#999" />
                </TouchableOpacity>
              </View>
              
              <View style={styles.quoteRoute}>
                <Text style={styles.quoteFrom}>{generatedQuote.from}</Text>
                <Ionicons name="airplane" size={18} color="#00a680" />
                <Text style={styles.quoteTo}>{generatedQuote.destination}</Text>
              </View>

              <View style={styles.quoteMeta}>
                <View style={styles.quoteMetaItem}>
                  <Ionicons name="calendar" size={16} color="#666" />
                  <Text style={styles.quoteMetaText}>{generatedQuote.duration}</Text>
                </View>
                <View style={styles.quoteMetaItem}>
                  <Ionicons name="people" size={16} color="#666" />
                  <Text style={styles.quoteMetaText}>{generatedQuote.travellers} Traveller{generatedQuote.travellers > 1 ? 's' : ''}</Text>
                </View>
              </View>

              <View style={styles.quoteBreakdown}>
                <Text style={styles.breakdownTitle}>Price Breakdown (per person)</Text>
                {generatedQuote.breakdown.map((item, idx) => (
                  <View key={idx} style={styles.breakdownRow}>
                    <Text style={styles.breakdownLabel}>{item.label}</Text>
                    <Text style={styles.breakdownAmount}>₹{item.amount.toLocaleString()}</Text>
                  </View>
                ))}
                <View style={styles.breakdownDivider} />
                <View style={styles.breakdownRow}>
                  <Text style={styles.breakdownLabel}>Per person subtotal</Text>
                  <Text style={styles.breakdownAmount}>₹{generatedQuote.perPerson.toLocaleString()}</Text>
                </View>
                <View style={styles.breakdownRow}>
                  <Text style={styles.breakdownLabel}>× {generatedQuote.travellers} traveller{generatedQuote.travellers > 1 ? 's' : ''}</Text>
                  <Text style={styles.breakdownAmount}>₹{generatedQuote.subtotal.toLocaleString()}</Text>
                </View>
                <View style={styles.breakdownRow}>
                  <Text style={styles.breakdownLabel}>GST (5%)</Text>
                  <Text style={styles.breakdownAmount}>₹{generatedQuote.gst.toLocaleString()}</Text>
                </View>
                <View style={styles.breakdownDivider} />
                <View style={styles.breakdownRow}>
                  <Text style={styles.totalLabel}>Total Estimated Cost</Text>
                  <Text style={styles.totalAmount}>₹{generatedQuote.total.toLocaleString()}</Text>
                </View>
              </View>

              <Text style={styles.quoteValid}>Quote valid till {generatedQuote.validTill}</Text>

              <TouchableOpacity style={styles.regenerateBtn} onPress={handleSubmit}>
                <Ionicons name="refresh" size={18} color="#00a680" />
                <Text style={styles.regenerateText}>Get Another Quote</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Date Picker Modal */}
      <Modal visible={showDateModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Travel Date</Text>
              <TouchableOpacity onPress={() => setShowDateModal(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.dateList}>
              {dates.map((date, idx) => {
                const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
                const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
                const isSelected = formData.travelDate && date.toDateString() === formData.travelDate.toDateString();
                return (
                  <TouchableOpacity
                    key={idx}
                    style={[styles.dateRow, isSelected && styles.dateRowSelected]}
                    onPress={() => {
                      setFormData({ ...formData, travelDate: date });
                      setShowDateModal(false);
                    }}
                  >
                    <View>
                      <Text style={[styles.dateRowText, isSelected && styles.dateRowTextSelected]}>
                        {dayNames[date.getDay()]}, {date.getDate()} {months[date.getMonth()]} {date.getFullYear()}
                      </Text>
                    </View>
                    {isSelected && <Ionicons name="checkmark-circle" size={22} color="#00a680" />}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Adults Picker Modal */}
      <Modal visible={showAdultsModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { maxHeight: 400 }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Number of Adults</Text>
              <TouchableOpacity onPress={() => setShowAdultsModal(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            <ScrollView>
              {ADULT_OPTIONS.map((num) => {
                const isSelected = formData.noOfAdults === num;
                return (
                  <TouchableOpacity
                    key={num}
                    style={[styles.dateRow, isSelected && styles.dateRowSelected]}
                    onPress={() => {
                      setFormData({ ...formData, noOfAdults: num });
                      setShowAdultsModal(false);
                    }}
                  >
                    <Text style={[styles.dateRowText, isSelected && styles.dateRowTextSelected]}>
                      {num} Adult{num > 1 ? 's' : ''}
                    </Text>
                    {isSelected && <Ionicons name="checkmark-circle" size={22} color="#00a680" />}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#00a680',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    marginRight: 12,
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  form: {
    padding: 20,
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  inputError: {
    borderColor: '#ff4444',
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  dateInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  selectInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  inputText: {
    fontSize: 16,
    color: '#333',
  },
  placeholderText: {
    fontSize: 16,
    color: '#999',
  },
  errorText: {
    color: '#ff4444',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  submitButton: {
    backgroundColor: '#ff9800',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  termsText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 18,
  },
  // Quote Card
  quoteCard: {
    marginTop: 24,
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  quoteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  quoteHeaderText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  quoteRoute: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 12,
  },
  quoteFrom: { fontSize: 16, fontWeight: '600', color: '#333' },
  quoteTo: { fontSize: 16, fontWeight: '600', color: '#00a680' },
  quoteMeta: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginBottom: 18,
  },
  quoteMetaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  quoteMetaText: { fontSize: 13, color: '#666' },
  quoteBreakdown: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
  breakdownTitle: { fontSize: 14, fontWeight: '700', color: '#333', marginBottom: 12 },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  breakdownLabel: { fontSize: 13, color: '#666', flex: 1 },
  breakdownAmount: { fontSize: 13, fontWeight: '600', color: '#333' },
  breakdownDivider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 8,
  },
  totalLabel: { fontSize: 16, fontWeight: 'bold', color: '#1a1a1a' },
  totalAmount: { fontSize: 16, fontWeight: 'bold', color: '#00a680' },
  quoteValid: {
    textAlign: 'center',
    fontSize: 12,
    color: '#999',
    marginTop: 14,
  },
  regenerateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#00a680',
    marginTop: 14,
    gap: 8,
  },
  regenerateText: { fontSize: 14, fontWeight: '600', color: '#00a680' },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  dateList: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 4,
  },
  dateRowSelected: {
    backgroundColor: '#f0faf8',
  },
  dateRowText: {
    fontSize: 15,
    color: '#333',
  },
  dateRowTextSelected: {
    color: '#00a680',
    fontWeight: '600',
  },
});
