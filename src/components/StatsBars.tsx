import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { CharacterStats } from '../types/game';

interface StatsBarsProps {
  stats: CharacterStats;
}

const StatsBars: React.FC<StatsBarsProps> = ({ stats }) => {
  const renderStatBar = (label: string, value: number, color: string) => (
    <View key={label} style={styles.statRow}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.barContainer}>
        <View
          style={[
            styles.bar,
            {
              width: `${Math.min(value, 100)}%`,
              backgroundColor: color,
            },
          ]}
        />
      </View>
      <Text style={styles.value}>{Math.round(value)}</Text>
    </View>
  );

  return (
    <View>
      {renderStatBar('Health', stats.health, '#4CAF50')}
      {renderStatBar('Happiness', stats.happiness, '#FFD700')}
      {renderStatBar('Stress', stats.stress, '#F44336')}
      {renderStatBar('Intelligence', stats.intelligence, '#2196F3')}
      {renderStatBar('Charisma', stats.charisma, '#9C27B0')}
      {renderStatBar('Work Ethic', stats.workEthic, '#FF9800')}
    </View>
  );
};

const styles = StyleSheet.create({
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    width: 100,
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  barContainer: {
    flex: 1,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginHorizontal: 8,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    borderRadius: 4,
  },
  value: {
    width: 40,
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'right',
  },
});

export default StatsBars;
