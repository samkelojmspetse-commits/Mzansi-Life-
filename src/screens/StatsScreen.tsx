import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useGameStore } from '../store/gameStore';
import StatsBars from '../components/StatsBars';

const StatsScreen: React.FC = () => {
  const character = useGameStore(state => state.character);
  const lastEventLog = useGameStore(state => state.lastEventLog);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Character Overview</Text>
        <Text style={styles.stat}>Name: {character.name}</Text>
        <Text style={styles.stat}>Age: {character.age}</Text>
        <Text style={styles.stat}>Gender: {character.gender}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>All Stats</Text>
        <StatsBars stats={character.stats} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Relationships ({character.relationships.length})</Text>
        {character.relationships.length === 0 ? (
          <Text style={styles.emptyText}>No relationships yet</Text>
        ) : (
          character.relationships.map(rel => (
            <Text key={rel.id} style={styles.stat}>
              {rel.name} ({rel.type}) - Happiness: {rel.happiness}%
            </Text>
          ))
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Children ({character.children.length})</Text>
        {character.children.length === 0 ? (
          <Text style={styles.emptyText}>No children yet</Text>
        ) : (
          character.children.map(child => (
            <Text key={child.id} style={styles.stat}>
              {child.name} - Age {child.age}
            </Text>
          ))
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Events</Text>
        {lastEventLog.length === 0 ? (
          <Text style={styles.emptyText}>No events yet</Text>
        ) : (
          lastEventLog.map(event => (
            <View key={event.id} style={styles.eventItem}>
              <Text style={styles.eventTitle}>{event.title}</Text>
              <Text style={styles.eventDesc}>{event.description}</Text>
              <Text style={styles.eventAge}>Age: {event.age}</Text>
            </View>
          ))
        )}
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
    fontSize: 14,
    marginBottom: 8,
    color: '#666',
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
  eventItem: {
    borderLeftWidth: 4,
    borderLeftColor: '#FFD700',
    paddingLeft: 12,
    marginBottom: 12,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  eventDesc: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  eventAge: {
    fontSize: 11,
    color: '#999',
    marginTop: 4,
  },
});

export default StatsScreen;
