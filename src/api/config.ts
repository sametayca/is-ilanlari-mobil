import Constants from 'expo-constants';
import { Platform } from 'react-native';

const API_PORT = 3000;

/**
 * API, Expo geliştirme sunucusuyla aynı bilgisayarda çalıştığı için adresi ondan
 * türetiyoruz; böylece gerçek telefonda IP adresini elle yazmak gerekmez.
 * EXPO_PUBLIC_API_URL verilirse her zaman o kullanılır.
 */
function resolveApiUrl(): string {
  const override = process.env.EXPO_PUBLIC_API_URL;
  if (override) return override.replace(/\/+$/, '');

  const devHost = Constants.expoConfig?.hostUri?.split(':')[0];
  const isLocal = !devHost || devHost === 'localhost' || devHost === '127.0.0.1';
  // Android emülatöründe localhost emülatörün kendisidir; bilgisayar 10.0.2.2'dir.
  const localHost = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
  return `http://${isLocal ? localHost : devHost}:${API_PORT}`;
}

export const API_URL = resolveApiUrl();
