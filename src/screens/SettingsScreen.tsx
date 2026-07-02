import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useGameStore } from '../store/gameStore';

const SettingsScreen: React.FC = () => {
  const { character, resetGame, saveName, setSaveName } = useGameStore();

  const handleReset = () => {
    Alert.alert(
      'Confirm Reset',
      'Are you sure you want to start a new game? This cannot be undone.',
      [
        { text: 'Cancel', onPress: () => {} },
        { text: 'Reset', onPress: resetGame, style: 'destructive' },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Game Information</Text>
        <Text style={styles.stat}>Save Name: {saveName}</Text>
        <Text style={styles.stat}>Current Character: {character.name}</Text>
        <Text style={styles.stat}>Age: {character.age}</Text>
        <Text style={styles.stat}>Playtime: ~{Math.ceil(character.age / 10)} hours</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Mzansi Life</Text>
        <Text style={styles.description}>
          Mzansi Life is a life simulation game inspired by BitLife, but uniquely tailored to the South African experience.
        </Text>
        <Text style={styles.stat}>Version: 0.1.0</Text>
        <Text style={styles.stat}>License: BSD 3-Clause</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Features</Text>
        <Text style={styles.feature}>✓ Character creation (age 0-120)</Text>
        <Text style={styles.feature}>✓ South African careers & education</Text>
        <Text style={styles.feature}>✓ Random life events</Text>
        <Text style={styles.feature}>✓ Relationship & family management</Text>
        <Text style={styles.feature}>✓ Business ventures</Text>
        <Text style={styles.feature}>✓ Provincial events (load-shedding, etc.)</Text>
        <Text style={styles.feature}>✓ Stats tracking</Text>
        <Text style={styles.feature}>✓ Offline gameplay</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>South African Context</Text>
        <Text style={styles.stat}>Provinces: Gauteng, KZN, Western Cape, Limpopo, Eastern Cape, Free State, Mpumalanga, North West, Northern Cape</Text>
        <Text style={styles.stat}>Cities: Johannesburg, Cape Town, Durban, Pretoria, Bloemfontein, Port Elizabeth</Text>
        <Text style={styles.stat}>Currency: South African Rand (R)</Text>
      </View>

      <View style={styles.section}>
        <TouchableOpacity style={styles.dangerButton} onPress={handleReset}>
          <Text style={styles.buttonText}>Start New Game</Text>
        </TouchableOpacity>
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
  stat: {
    fontSize: 13,
    marginBottom: 6,
    color: '#666',
  },
  description: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  feature: {
    fontSize: 13,
    marginBottom: 6,
    color: '#666',
  },
  dangerButton: {
    backgroundColor: '#F44336',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#FFF',
  },
});

export default SettingsScreen;
