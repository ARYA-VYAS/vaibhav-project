import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const currencies = [
  { code: 'USD', name: 'Dollars', symbol: '$' },
  { code: 'CHF', name: 'Swiss Francs', symbol: 'CHF' },
  { code: 'AUD', name: 'Australian Dollars', symbol: 'A$' },
  { code: 'JPY', name: 'Japanese Yen', symbol: 'JP¥' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: 'CN¥' },
  { code: 'INR', name: 'Indian Rupees', symbol: '₹' },
];

const sampleTrips = [
  {
    id: '1',
    name: 'Goa Beach Vacation',
    dates: 'Jan 15 - Jan 20, 2026',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=200',
  },
  {
    id: '2',
    name: 'Mumbai Business Trip',
    dates: 'Feb 5 - Feb 8, 2026',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=200',
  },
];

export default function MyTripsScreen({ navigation }) {
  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('India');

  const currentCurrency = currencies.find(c => c.code === selectedCurrency);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My trips</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="search" size={24} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="notifications-outline" size={24} color="#333" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Currency Selector */}
        <TouchableOpacity 
          style={styles.currencySelector}
          onPress={() => setShowCurrencyPicker(!showCurrencyPicker)}
        >
          <View style={styles.currencyLeft}>
            <Text style={styles.currencyCode}>{currentCurrency?.symbol} {selectedCurrency}</Text>
          </View>
          <View style={styles.currencyRight}>
            <Text style={styles.countryText}>{selectedCountry}</Text>
            <Ionicons name="chevron-down" size={20} color="#333" />
          </View>
        </TouchableOpacity>

        {/* Currency Dropdown */}
        {showCurrencyPicker && (
          <View style={styles.currencyDropdown}>
            {currencies.map((currency) => (
              <TouchableOpacity
                key={currency.code}
                style={[
                  styles.currencyOption,
                  selectedCurrency === currency.code && styles.currencyOptionSelected,
                ]}
                onPress={() => {
                  setSelectedCurrency(currency.code);
                  setShowCurrencyPicker(false);
                }}
              >
                <Text style={styles.currencySymbol}>{currency.symbol}</Text>
                <Text style={styles.currencyName}>{currency.name}</Text>
                {selectedCurrency === currency.code && (
                  <Ionicons name="checkmark" size={20} color="#00a680" style={styles.checkIcon} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Trip Actions */}
        <View style={styles.tripActions}>
          <TouchableOpacity style={styles.tripAction}>
            <Ionicons name="eye-outline" size={22} color="#333" />
            <Text style={styles.tripActionText}>View my trips</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tripAction}>
            <Ionicons name="add-circle-outline" size={22} color="#333" />
            <Text style={styles.tripActionText}>Start a new trip</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tripAction}>
            <Ionicons name="sparkles-outline" size={22} color="#333" />
            <Text style={styles.tripActionText}>Create trip with AI</Text>
          </TouchableOpacity>
        </View>

        {/* Trips List */}
        <View style={styles.tripsSection}>
          <Text style={styles.sectionTitle}>Your Trips</Text>
          {sampleTrips.map((trip) => (
            <TouchableOpacity key={trip.id} style={styles.tripCard}>
              <Image source={{ uri: trip.image }} style={styles.tripImage} />
              <View style={styles.tripInfo}>
                <Text style={styles.tripName}>{trip.name}</Text>
                <Text style={styles.tripDates}>{trip.dates}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Empty state message */}
        {sampleTrips.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="airplane-outline" size={60} color="#ddd" />
            <Text style={styles.emptyStateText}>No trips yet</Text>
            <Text style={styles.emptyStateSubtext}>Start planning your next adventure!</Text>
          </View>
        )}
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
    justifyContent: 'space-between',
    alignItems: 'center',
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
  headerRight: {
    flexDirection: 'row',
  },
  headerButton: {
    marginLeft: 16,
  },
  currencySelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: 16,
    padding: 16,
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  currencyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencyCode: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  currencyRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryText: {
    fontSize: 16,
    color: '#333',
    marginRight: 8,
  },
  currencyDropdown: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    overflow: 'hidden',
  },
  currencyOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  currencyOptionSelected: {
    backgroundColor: '#e8f5e9',
    borderWidth: 2,
    borderColor: '#00a680',
    borderRadius: 8,
    margin: 4,
  },
  currencySymbol: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    width: 40,
  },
  currencyName: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  checkIcon: {
    marginLeft: 'auto',
  },
  tripActions: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  tripAction: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tripActionText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
  },
  tripsSection: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  tripCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  tripImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  tripInfo: {
    flex: 1,
    marginLeft: 12,
  },
  tripName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  tripDates: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#bbb',
    marginTop: 8,
  },
});
