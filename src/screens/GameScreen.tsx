import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useGameStore } from '../store/gameStore';
import CharacterCreationModal from '../components/CharacterCreationModal';
import StatsBars from '../components/StatsBars';

const GameScreen: React.FC = () => {
  const {
    character,
    gameStarted,
    createCharacter,
    advanceAge,
    triggerRandomEvent,
    resetGame,
  } = useGameStore();
  const [showCreation, setShowCreation] = useState(!gameStarted);

  const handleCreateCharacter = (name: string, gender: string) => {
    createCharacter(name, gender);
    setShowCreation(false);
  };

  const handleNextYear = () => {
    if (character.age >= 120) {
      Alert.alert('Game Over', 'Your life has ended. Start a new game?', [
        { text: 'Cancel', onPress: () => {} },
        { text: 'New Game', onPress: resetGame },
      ]);
      return;
    }
    advanceAge();
    triggerRandomEvent();
  };

  if (showCreation) {
    return (
      <CharacterCreationModal onConfirm={handleCreateCharacter} />
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{character.name}</Text>
        <Text style={styles.age}>{character.age} years old</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Life Stats</Text>
        <StatsBars stats={character.stats} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Finance</Text>
        <Text style={[styles.stat, { color: character.wealth >= 0 ? '#4CAF50' : '#F44336' }]}>
          Balance: R {character.wealth.toLocaleString()}
        </Text>
        <Text style={[styles.stat, { color: character.debt > 0 ? '#F44336' : '#4CAF50' }]}>
          Debt: R {character.debt.toLocaleString()}
        </Text>
      </View>

      {character.career && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Career</Text>
          <Text style={styles.stat}>{character.career.name}</Text>
          <Text style={styles.stat}>Salary: R {character.career.salary.toLocaleString()}/year</Text>
        </View>
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.primaryButton} onPress={handleNextYear}>
          <Text style={styles.buttonText}>Next Year</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton} onPress={() => setShowCreation(true)}>
          <Text style={styles.buttonText}>New Game</Text>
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
  header: {
    alignItems: 'center',
    marginBottom: 24,
    backgroundColor: '#FFD700',
    padding: 16,
    borderRadius: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  age: {
    fontSize: 18,
    color: '#666',
    marginTop: 4,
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
    fontSize: 14,
    marginBottom: 8,
    color: '#666',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
    marginBottom: 20,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#FFD700',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#333',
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

export default GameScreen;
