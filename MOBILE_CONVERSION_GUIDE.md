# TetrAD - Mobile App Conversion Guide
## Converting Your Desktop Game to iOS & Android

Since your **end goal is iOS and Android app stores**, this guide will help you convert TetrAD into a mobile game!

---

## Why Mobile is Better for Revenue

### Desktop (Current):
- 1,000 daily users = **$10-30/day**
- Limited ad networks
- Lower engagement

### Mobile (Target):
- 1,000 daily users = **$75-150/day** (5-10x more!)
- Better ad networks (Unity Ads, ironSource, AppLovin)
- Rewarded video ads = highest revenue
- In-app purchases work better

---

## Option 1: Capacitor (Fastest - Recommended to Start)

**Pros:**
✅ Reuse 90% of your existing React code
✅ Fastest path to app stores (days, not weeks)
✅ Same codebase for iOS & Android
✅ Good for testing market fit

**Cons:**
❌ Slightly lower performance than native
❌ Larger app size
❌ Some native features require plugins

### Steps to Convert with Capacitor:

#### 1. Install Capacitor
```bash
npm install @capacitor/core @capacitor/cli
npx cap init

# App name: TetrAD
# Package ID: com.adgames.tetrad
```

#### 2. Add Platforms
```bash
npm install @capacitor/ios @capacitor/android
npx cap add ios
npx cap add android
```

#### 3. Build Your React App
```bash
npm run build
npx cap copy
```

#### 4. Open in Native IDEs
```bash
# For iOS (requires Mac):
npx cap open ios

# For Android:
npx cap open android
```

#### 5. Update Touch Controls
Replace HTML5 drag-drop with touch events in `PiecePreview.js`:

```javascript
// Add touch event handlers
const handleTouchStart = (e) => {
  e.preventDefault();
  const touch = e.touches[0];
  // Your drag logic
};

const handleTouchMove = (e) => {
  e.preventDefault();
  const touch = e.touches[0];
  // Your move logic
};

const handleTouchEnd = (e) => {
  e.preventDefault();
  // Your drop logic
};

// In JSX:
<div
  onTouchStart={handleTouchStart}
  onTouchMove={handleTouchMove}
  onTouchEnd={handleTouchEnd}
  draggable={false}
>
```

#### 6. Install Mobile Ad Plugin
```bash
npm install @capacitor-community/admob
npx cap sync
```

Update ads to use native AdMob:
```javascript
import { AdMob, BannerAdOptions, BannerAdSize } from '@capacitor-community/admob';

// Initialize
await AdMob.initialize({
  requestTrackingAuthorization: true,
});

// Show banner
const options: BannerAdOptions = {
  adId: 'ca-app-pub-xxxxx/yyyyy',
  adSize: BannerAdSize.BANNER,
  position: BannerAdPosition.BOTTOM_CENTER,
};
await AdMob.showBanner(options);
```

---

## Option 2: React Native (Best Long-Term)

**Pros:**
✅ Best performance
✅ Smaller app size
✅ Full native capabilities
✅ Industry standard

**Cons:**
❌ Requires rewriting most UI code
❌ Steeper learning curve
❌ Takes longer (2-4 weeks)

### Key Changes Needed:

#### 1. Replace Components
```javascript
// React Web → React Native
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// CSS Modules → StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
});

// HTML divs → View
<div> → <View>
<button> → <TouchableOpacity>
```

#### 2. Game Grid
```javascript
// Use FlatGrid for game board
import { FlatGrid } from 'react-native-super-grid';

<FlatGrid
  itemDimension={50}
  data={gridData}
  renderItem={({ item }) => <Cell cell={item} />}
/>
```

#### 3. Drag & Drop
```javascript
import { PanResponder } from 'react-native';

const panResponder = PanResponder.create({
  onStartShouldSetPanResponder: () => true,
  onPanResponderMove: (e, gestureState) => {
    // Handle drag
  },
  onPanResponderRelease: (e, gestureState) => {
    // Handle drop
  },
});
```

#### 4. Install Dependencies
```bash
npx react-native init TetrAD
cd TetrAD

# Install ad libraries
npm install react-native-google-mobile-ads
npm install @react-native-async-storage/async-storage

# iOS setup
cd ios && pod install && cd ..

# Run
npx react-native run-ios
npx react-native run-android
```

---

## Mobile Ads Implementation (Higher Revenue!)

### Best Mobile Ad Networks:

#### 1. **Google AdMob** (Start Here)
- Easy integration
- Available worldwide
- CPM: $1-10
```bash
npm install react-native-google-mobile-ads
```

#### 2. **Unity Ads** (Gaming Focused)
- Great for games
- Rewarded videos
- CPM: $5-15
```bash
npm install @unity-ads/react-native
```

#### 3. **ironSource** (Mediation - Best Revenue)
- Uses multiple ad networks
- Maximizes fill rate
- Recommended for scaling
```bash
npm install ironsource-mobile
```

### Mobile Ad Placements:

#### Banner Ad (Always Visible)
```javascript
<BannerAd
  unitId="ca-app-pub-xxxxx/yyyyy"
  size={BannerAdSize.BANNER}
/>
```

#### Interstitial (Between Games)
```javascript
const interstitial = InterstitialAd.createForAdRequest(
  'ca-app-pub-xxxxx/yyyyy'
);

// Show after game over
interstitial.show();
```

#### Rewarded Video (Best Revenue!)
```javascript
const rewarded = RewardedAd.createForAdRequest(
  'ca-app-pub-xxxxx/yyyyy'
);

// Offer: "Watch ad for extra moves"
rewarded.show();
```

---

## Publishing to App Stores

### iOS App Store

#### Requirements:
- Mac computer (required)
- $99/year Apple Developer account
- Xcode (free)

#### Steps:
1. **Create App Store Connect listing**
   - Go to appstoreconnect.apple.com
   - Create new app
   - Fill out metadata

2. **Prepare Assets**
   - App icon (1024x1024px)
   - Screenshots (various iPhone sizes)
   - Privacy policy URL
   - App description

3. **Build & Submit**
```bash
# In Xcode:
Product → Archive
Window → Organizer → Distribute App
```

4. **Wait for Review** (1-3 days typically)

#### Tips:
- Test on real iPhone
- Follow Human Interface Guidelines
- No crashes allowed
- Clear privacy disclosures for ads

---

### Google Play Store

#### Requirements:
- $25 one-time fee
- Google Play Console account
- Any computer (Mac/Windows/Linux)

#### Steps:
1. **Create Play Console listing**
   - Go to play.google.com/console
   - Create new app
   - Fill out store listing

2. **Prepare Assets**
   - App icon (512x512px)
   - Feature graphic (1024x500px)
   - Screenshots
   - Privacy policy
   - Description

3. **Build & Upload**
```bash
# Generate signed APK/AAB
cd android
./gradlew bundleRelease

# Upload to Play Console
# Internal testing → Closed testing → Open testing → Production
```

4. **Wait for Review** (usually faster than iOS, hours to 1 day)

---

## Monetization Strategy for Mobile

### Recommended Setup:

#### 1. **Banner Ad** (Bottom of Screen)
- Always visible
- Low revenue but constant
- $0.50-$2 CPM

#### 2. **Interstitial Ad** (Every 3 Games)
- Full screen
- Higher CPM ($3-8)
- 5 second countdown

#### 3. **Rewarded Video** (Best Revenue!)
Offer players rewards for watching:
- "Continue game" after game over
- "Hint" for next move
- "Undo" last placement
- "Extra time" in timed mode

**Revenue:** $10-$30 CPM (10x better than banner!)

#### 4. **In-App Purchases**
- Remove ads: $2.99
- Unlock all story levels: $4.99
- Theme packs: $0.99 each
- "VIP Pass" subscription: $2.99/month

---

## Expected Mobile Revenue

### With 1,000 Daily Active Users:

**Ad Revenue (with rewarded videos):**
- Banner ads: ~$10/day
- Interstitials: ~$30/day
- Rewarded videos: ~$60/day
- **Total: $100/day** or **$3,000/month**

**In-App Purchases** (2% conversion):
- 20 users × $2.99 (remove ads) = $60/day
- **Total with IAP: $4,800/month**

### With 10,000 Daily Active Users:
- **~$48,000/month** 🎉

---

## Recommended Path Forward

### Phase 1: Quick Mobile Test (Capacitor) ⭐
**Timeline: 1-2 weeks**

1. Install Capacitor
2. Convert drag-drop to touch
3. Add mobile AdMob
4. Test on real devices
5. Submit to stores

**Goal:** Validate market fit quickly

### Phase 2: Optimize (If Successful)
**Timeline: 3-4 weeks**

1. Add rewarded video ads
2. Implement in-app purchases
3. A/B test ad placements
4. Add analytics (Firebase)
5. Optimize performance

### Phase 3: Scale (React Native Rewrite)
**Timeline: 4-6 weeks**

1. Rewrite in React Native
2. Better performance
3. Smaller app size
4. Advanced features
5. Better user experience

---

## What to Do Right Now

### Immediate Next Steps:

1. **✅ Finish Desktop Version** (for testing gameplay)
   - You're almost done!
   - Test all features work

2. **📱 Get Apple Developer Account** ($99/year)
   - Apply at developer.apple.com
   - Takes 1-2 days approval

3. **📱 Get Google Play Developer Account** ($25 one-time)
   - Apply at play.google.com/console

4. **🎨 Prepare Assets**
   - App icon
   - Screenshots
   - Privacy policy
   - App description

5. **🚀 Start Capacitor Conversion**
   - Follow Option 1 guide above
   - Should take 1-2 weeks

---

## Resources

### Learning:
- Capacitor Docs: https://capacitorjs.com
- React Native Docs: https://reactnative.dev
- AdMob Guide: https://admob.google.com

### Tools:
- App Icon Generator: https://appicon.co
- Screenshot Generator: https://screenshots.pro
- Privacy Policy Generator: https://www.freeprivacypolicy.com

### Communities:
- r/gamedev
- r/reactnative
- Capacitor Discord
- IndieHackers

---

## Cost Breakdown

### One-Time Costs:
- Apple Developer: $99/year
- Google Play Developer: $25 (one-time)
- **Total: $124** to publish on both stores

### Ongoing Costs:
- None! (if you do it yourself)

### Optional:
- App Store Optimization service: $50-200/month
- Professional app icon: $50-200
- Marketing: Variable

---

## Summary

✅ **Desktop version** serves as perfect prototype
✅ **Capacitor** = fastest path to mobile (1-2 weeks)
✅ **React Native** = best long-term solution (4-6 weeks)
✅ **Mobile ads** = 5-10x more revenue than desktop
✅ **Rewarded videos** = highest earning potential
✅ **Both app stores** = maximize reach

**Recommended:** Start with Capacitor, then optimize based on user feedback!

Your game is well-positioned for mobile success! 🎉📱
