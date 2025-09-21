// components/TicketCard.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TicketCard = ({ ticket, onPress }) => {
  const getStatusInfo = (status) => {
    switch (status) {
      case 'pending':
        return {
          label: 'Pending',
          backgroundColor: '#FFF3E0',
          color: '#F57C00',
        };
      case 'in_progress':
        return {
          label: 'In Progress',
          backgroundColor: '#E3F2FD',
          color: '#1976D2',
        };
      case 'resolved':
        return {
          label: 'Resolved',
          backgroundColor: '#E8F5E8',
          color: '#388E3C',
        };
      default:
        return {
          label: 'Unknown',
          backgroundColor: '#F5F5F5',
          color: '#757575',
        };
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  const statusInfo = getStatusInfo(ticket.status);

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.content}>
        {/* Left side - Icon and Details */}
        <View style={styles.leftContent}>
          <View style={[styles.iconContainer, { backgroundColor: ticket.iconBgColor }]}>
            <Ionicons 
              name={ticket.iconName} 
              size={24} 
              color={ticket.iconColor} 
            />
          </View>
          
          <View style={styles.details}>
            <Text style={styles.title}>{ticket.title}</Text>
            <Text style={styles.submittedText}>
              Submitted: {formatDate(ticket.submittedDate)}
            </Text>
            <View style={styles.locationContainer}>
              <Ionicons name="location-outline" size={14} color="#666666" />
              <Text style={styles.location}>{ticket.location}</Text>
            </View>
          </View>
        </View>

        {/* Right side - Status and Image */}
        <View style={styles.rightContent}>
          <View 
            style={[
              styles.statusBadge,
              { backgroundColor: statusInfo.backgroundColor }
            ]}
          >
            <Text style={[styles.statusText, { color: statusInfo.color }]}>
              {statusInfo.label}
            </Text>
          </View>
          
          {ticket.image && (
            <Image source={ticket.image} style={styles.ticketImage} />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  leftContent: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  submittedText: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 6,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  location: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 4,
    flex: 1,
  },
  rightContent: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    minHeight: 80,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-end',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  ticketImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginTop: 8,
  },
});

export default TicketCard;