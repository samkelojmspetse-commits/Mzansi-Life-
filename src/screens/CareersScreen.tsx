import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useGameStore } from '../store/gameStore';
import { CAREERS } from '../data/careers';

const CareersScreen: React.FC = () => {
  const character = useGameStore(state => state.character);
  const availableCareers = CAREERS.filter(c => c.startAge <= character.age && c.startAge >= 18);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Current Career</Text>
        {character.career ? (
          <View style={styles.careerCard}>
            <Text style={styles.careerName}>{character.career.name}</Text>
            <Text style={styles.careerSalary}>R {character.career.salary.toLocaleString()}/year</Text>
            <Text style={styles.careerDesc}>{character.career.description}</Text>
          </View>
        ) : (
          <Text style={styles.emptyText}>No career chosen yet</Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Available Careers</Text>
        {availableCareers.length === 0 ? (
          <Text style={styles.emptyText}>
            No careers available at age {character.age}. Complete your education first!
          </Text>
        ) : (
          availableCareers.map(career => (
            <View key={career.id} style={styles.careerItem}>
              <Text style={styles.careerItemName}>{career.name}</Text>
              <Text style={styles.careerItemDetail}>Starting Salary: R {career.salary.toLocaleString()}</Text>
              <Text style={styles.careerItemDetail}>Min Age: {career.startAge}</Text>
              {career.educationRequired && (
                <Text style={styles.careerItemDetail}>Requires: {career.educationRequired}</Text>
              )}
              <Text style={styles.careerItemDesc}>{career.description}</Text>
            </View>
          ))
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>South African Economy</Text>
        <Text style={styles.stat}>🏭 Mining & Engineering - High demand, excellent salaries</Text>
        <Text style={styles.stat}>🏥 Healthcare - Critical shortage, growing opportunities</Text>
        <Text style={styles.stat}>💻 Tech & IT - Booming sector, competitive pay</Text>
        <Text style={styles.stat}>📚 Education - Stable, government support</Text>
        <Text style={styles.stat}>⚖️ Law - Professional, prestige-based</Text>
        <Text style={styles.stat}>🌾 Agriculture - Seasonal, investment required</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 16,
  },
  section: {
    backgroundColor: '#FFF',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  careerCard: {
    backgroundColor: '#FFD700',
    padding: 12,
    borderRadius: 8,
  },
  careerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  careerSalary: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
    marginTop: 4,
  },
  careerDesc: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
  },
  careerItem: {
    backgroundColor: '#F9F9F9',
    padding: 12,
    marginBottom: 10,
    borderRadius: 6,
    borderLeftWidth: 4,
    borderLeftColor: '#FFD700',
  },
  careerItemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  careerItemDetail: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  careerItemDesc: {
    fontSize: 11,
    color: '#999',
    marginTop: 8,
    fontStyle: 'italic',
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
  stat: {
    fontSize: 13,
    marginBottom: 8,
    color: '#666',
  },
});

export default CareersScreen;
