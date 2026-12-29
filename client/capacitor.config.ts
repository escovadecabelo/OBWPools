import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.obwpools.app',
  appName: 'OBW Pools',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    Camera: {
      permissionsType: 'prompt'
    },
    Geolocation: {
      permissionsType: 'prompt'
    }
  }
};

export default config;
