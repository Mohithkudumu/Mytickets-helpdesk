// app/index.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';
//import myImage from '../assets/images/pothole.jpg';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import TicketCard from '../components/TicketCard';
import FilterTabs from '../components/FilterTabs';
import SearchBar from '../components/SearchBar';

export default function MyTicketsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [tickets, setTickets] = useState<any[]>([]);
  const [filteredTickets, setFilteredTickets] = useState<any[]>([]);

  // Sample data - replace with your API call
  const mockTickets = [
    {
      id: 1,
      title: 'Pothole on Main Street',
      category: 'POTHOLE',
      status: 'pending',
      submittedDate: '2025-20-09',
      location: 'Near City Park, Sector 12',
      image: require('../assets/images/pothole.jpg'), // Commented out to avoid errors
      iconName: 'construct',
      iconBgColor: '#E3F2FD',
      iconColor: '#2196F3',
    },
    {
      id: 2,
      title: 'Streetlight Outage',
      category: 'STREETLIGHT',
      status: 'in_progress',
      submittedDate: '2025-15-08',
      location: 'Gandhi Road, Crossing',
      image: require('../assets/images/streetlight.jpg'),
      iconName: 'bulb',
      iconBgColor: '#FFF3E0',
      iconColor: '#FF9800',
    },
    {
      id: 3,
      title: 'Garbage Overflowing',
      category: 'GARBAGE',
      status: 'resolved',
      submittedDate: '2025-14-02',
      location: 'Market Street Bin',
      image: require('../assets/images/garbage.jpg'),
      iconName: 'trash',
      iconBgColor: '#E8F5E8',
      iconColor: '#4CAF50',
    },
  ];

  useEffect(() => {
    // Simulate API call
    setTickets(mockTickets);
    setFilteredTickets(mockTickets);
  }, []);

  useEffect(() => {
    filterTickets();
  }, [activeTab, searchQuery, tickets]);

  const filterTickets = () => {
    let filtered = [...tickets];

    // Filter by tab
    if (activeTab !== 'All') {
      const statusMap = {
        'Pending': 'pending',
        'In Progress': 'in_progress',
        'Resolved': 'resolved',
      };
      filtered = filtered.filter(ticket => ticket.status === statusMap[activeTab as keyof typeof statusMap]);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(ticket =>
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredTickets(filtered);
  };

  const handleTicketPress = (ticket: any) => {
    router.push({
      pathname: '/ticket-details',
      params: { ticketId: ticket.id, ticketData: JSON.stringify(ticket) }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.placeholder} />
        <Text style={styles.headerTitle}>My Tickets</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Your reported issues and their current status.
      </Text>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <SearchBar 
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search by keyword, location..."
          inputStyle={{ fontSize: 16 }}
        />
      </View>

      {/* Filter Tabs */}
      <FilterTabs 
        activeTab={activeTab}
        onTabPress={setActiveTab}
        tabs={['All', 'Pending', 'In Progress', 'Resolved']}
      />

      {/* Tickets List */}
      <ScrollView 
        style={styles.ticketsList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.ticketsContainer}
      >
        {filteredTickets.length > 0 ? (
          filteredTickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onPress={() => handleTicketPress(ticket)}
            />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="document-text-outline" size={64} color="#CCCCCC" />
            <Text style={styles.emptyStateText}>No tickets found</Text>
            <Text style={styles.emptyStateSubtext}>
              {searchQuery ? 'Try adjusting your search' : 'Start by reporting an issue'}
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity 
        style={styles.fab}
        onPress={() => router.push('/report-issue')}
      >
        <Ionicons name="add" size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000000',
  },
  placeholder: {
    width: 40,
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  // ADDED STYLE FOR PADDING AROUND THE SEARCH BAR
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 20, // Add space between search and filter tabs
    
  },
  ticketsList: {
    flex: 1,
  },
  ticketsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100, // Space for FAB
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#666666',
    marginTop: 8,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
});