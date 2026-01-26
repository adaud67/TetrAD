import { AdMob, BannerAdSize, BannerAdPosition } from '@capacitor-community/admob';

// Test Ad Unit IDs from Google
const TEST_IDS = {
  ios: {
    banner: 'ca-app-pub-3940256099942544/2934735716',
    interstitial: 'ca-app-pub-3940256099942544/4411468910',
    rewarded: 'ca-app-pub-3940256099942544/1712485313',
  },
  android: {
    banner: 'ca-app-pub-3940256099942544/6300978111',
    interstitial: 'ca-app-pub-3940256099942544/1033173712',
    rewarded: 'ca-app-pub-3940256099942544/5224354917',
  },
};

// Detect platform
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
const AD_IDS = isIOS ? TEST_IDS.ios : TEST_IDS.android;

let initialized = false;

export const initializeAdMob = async () => {
  if (initialized) return;

  try {
    await AdMob.initialize({
      requestTrackingAuthorization: true,
      testingDevices: ['SIMULATOR'],
      initializeForTesting: true,
    });
    initialized = true;
    console.log('AdMob initialized successfully');
  } catch (error) {
    console.error('AdMob initialization error:', error);
  }
};

export const showBannerAd = async () => {
  try {
    await initializeAdMob();

    await AdMob.showBanner({
      adId: AD_IDS.banner,
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: true,
    });
    console.log('Banner ad shown');
  } catch (error) {
    console.error('Banner ad error:', error);
  }
};

export const hideBannerAd = async () => {
  try {
    await AdMob.hideBanner();
  } catch (error) {
    console.error('Hide banner error:', error);
  }
};

export const prepareInterstitialAd = async () => {
  try {
    await initializeAdMob();

    await AdMob.prepareInterstitial({
      adId: AD_IDS.interstitial,
      isTesting: true,
    });
    console.log('Interstitial ad prepared');
    return true;
  } catch (error) {
    console.error('Prepare interstitial error:', error);
    return false;
  }
};

export const showInterstitialAd = async () => {
  try {
    await AdMob.showInterstitial();
    console.log('Interstitial ad shown');
    return true;
  } catch (error) {
    console.error('Show interstitial error:', error);
    return false;
  }
};

export const prepareRewardedAd = async () => {
  try {
    await initializeAdMob();

    await AdMob.prepareRewardVideoAd({
      adId: AD_IDS.rewarded,
      isTesting: true,
    });
    console.log('Rewarded ad prepared');
    return true;
  } catch (error) {
    console.error('Prepare rewarded error:', error);
    return false;
  }
};

export const showRewardedAd = async () => {
  try {
    const result = await AdMob.showRewardVideoAd();
    console.log('Rewarded ad result:', result);
    return result;
  } catch (error) {
    console.error('Show rewarded error:', error);
    return null;
  }
};
