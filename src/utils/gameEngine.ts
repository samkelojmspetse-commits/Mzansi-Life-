import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'mzansi_life_saves';

export const initializeGame = async () => {
  try {
    const savedData = await AsyncStorage.getItem(STORAGE_KEY);
    if (!savedData) {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    }
  } catch (error) {
    console.error('Error initializing game:', error);
  }
};

export const saveGame = async (gameName: string, gameData: any) => {
  try {
    const existingSaves = await AsyncStorage.getItem(STORAGE_KEY);
    const saves = existingSaves ? JSON.parse(existingSaves) : [];
    const save = {
      id: Date.now(),
      name: gameName,
      data: gameData,
      timestamp: new Date().toISOString(),
    };
    saves.push(save);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(saves));
  } catch (error) {
    console.error('Error saving game:', error);
  }
};

export const loadGame = async (saveId: number) => {
  try {
    const savedData = await AsyncStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const saves = JSON.parse(savedData);
      const save = saves.find((s: any) => s.id === saveId);
      return save?.data || null;
    }
  } catch (error) {
    console.error('Error loading game:', error);
  }
  return null;
};

export const getAllSaves = async () => {
  try {
    const savedData = await AsyncStorage.getItem(STORAGE_KEY);
    return savedData ? JSON.parse(savedData) : [];
  } catch (error) {
    console.error('Error retrieving saves:', error);
  }
  return [];
};
