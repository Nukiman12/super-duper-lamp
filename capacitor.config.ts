import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.onlinelibrary.app',
  appName: 'OnlineLibrary',
  webDir: 'dist/client',
  bundledWebRuntime: false,
  server: {
    androidScheme: 'https'
  }
};

export default config;

