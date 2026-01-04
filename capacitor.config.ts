import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.marksentry.app',
  appName: 'Marks Entry',
  webDir: 'dist',
  server: {
    url: 'https://class-test-marks.web.app', // Firebase hosting URL
    cleartext: false
  },
  ios: {
    contentInset: 'always'
  }
};

export default config;