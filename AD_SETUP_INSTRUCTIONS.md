# TetrAD - Ad Implementation Setup Guide

## Overview
Your game now has ad integration ready! Follow these steps to activate ads and start earning revenue.

---

## Step 1: Sign Up for Google AdSense

1. **Visit**: https://adsense.google.com
2. **Sign up** with your Google account
3. **Fill out the application**:
   - Website URL: You can use a placeholder or your portfolio site
   - Tell them you're developing a desktop game application
4. **Wait for approval** (usually 1-3 days)

---

## Step 2: Get Your Publisher ID

Once approved, you'll receive a **Publisher ID** that looks like:
```
ca-pub-1234567890123456
```

---

## Step 3: Update Your Code

Replace `ca-pub-XXXXXXXXXXXXXXXX` with your actual Publisher ID in these files:

### File 1: `src/components/AdBanner/AdBanner.js`
```javascript
// Line 15 - Replace XXXXXXXXXXXXXXXX with your ID
script.setAttribute('data-ad-client', 'ca-pub-YOUR_ACTUAL_ID_HERE');

// Line 31 - Replace XXXXXXXXXXXXXXXX with your ID
data-ad-client="ca-pub-YOUR_ACTUAL_ID_HERE"
```

### File 2: `src/components/AdBanner/InterstitialAd.js`
```javascript
// Line 42 - Replace XXXXXXXXXXXXXXXX with your ID
data-ad-client="ca-pub-YOUR_ACTUAL_ID_HERE"
```

---

## Step 4: Create Ad Units in AdSense Dashboard

1. Go to AdSense Dashboard → **Ads** → **By ad unit**
2. Click **"Create ad unit"**

### Create Banner Ad:
- **Name**: "TetrAD Game Banner"
- **Type**: Display ads
- **Size**: Responsive
- Copy the **ad slot ID** (looks like: 1234567890)
- Replace `slot="game-banner"` in AdBanner.js with your slot ID

### Create Interstitial Ad:
- **Name**: "TetrAD Interstitial"
- **Type**: Display ads
- **Size**: Responsive or Interstitial
- Copy the **ad slot ID**
- Replace `INTERSTITIAL_SLOT_ID` in InterstitialAd.js with your slot ID

---

## Step 5: Test Your Ads

### Enable Test Mode (During Development):
AdSense automatically shows test ads until your site is verified.

### What You'll See:
- **Banner Ad**: Shows at the bottom of the game screen
- **Interstitial Ad**: Pops up every 3 games with a 5-second countdown

---

## Current Ad Placements

### 1. Banner Ad (Bottom of Game Screen)
- **Location**: Below the game grid
- **Format**: Horizontal responsive banner
- **Always visible** during gameplay

### 2. Interstitial Ad (Full Screen)
- **Location**: Overlays entire screen
- **Triggers**: Every 3rd game over (Classic mode only)
- **Countdown**: 5 seconds before user can skip
- **User friendly**: Can be closed after countdown

---

## Revenue Expectations (Desktop Game)

### Conservative Estimates:
- **100 daily users**: $1-3/day
- **500 daily users**: $5-15/day
- **1,000 daily users**: $10-30/day
- **5,000 daily users**: $50-150/day

*Note: Desktop CPMs are lower than mobile (typically $0.50-$2 per 1000 impressions)*

---

## Best Practices

### ✅ DO:
- Keep ads non-intrusive
- Show interstitials at natural break points (game over)
- Test ad placements regularly
- Monitor AdSense performance dashboard

### ❌ DON'T:
- Click your own ads (instant ban)
- Encourage users to click ads
- Place too many ads (hurts user experience)
- Use deceptive ad placements

---

## Alternative: Remove Ads (Premium Version)

You can offer a **"Remove Ads"** option:

1. Add an in-app purchase button
2. Save preference to localStorage
3. Conditionally render ad components:

```javascript
{!isPremiumUser && <AdBanner />}
```

Suggested price: **$2.99 - $4.99** for permanent ad removal

---

## Troubleshooting

### Ads Not Showing?
1. ✅ Check if Publisher ID is correct
2. ✅ Wait 24-48 hours after AdSense approval
3. ✅ Verify ad slot IDs are correct
4. ✅ Check browser console for errors
5. ✅ Disable ad blockers during testing

### "Ad slot not found" Error?
- Make sure you created the ad unit in AdSense dashboard
- Copy the correct slot ID
- Wait a few minutes for AdSense to propagate changes

### No Revenue?
- It takes time to build up impressions
- Desktop game ads pay less than web/mobile
- Focus on growing your user base first

---

## Next Steps for Higher Revenue

### Consider Converting to Mobile App:
Mobile games earn **5-10x more** from ads!

**Options:**
1. **React Native** - Full mobile rewrite (best performance)
2. **Capacitor** - Wrap existing React code (faster)

**Mobile Revenue Example:**
- 1,000 daily users: **$75-150/day** (vs $10-30 on desktop)
- Better ad networks available (Unity Ads, ironSource, AppLovin)
- Rewarded video ads earn even more

---

## Support

If you need help:
1. Check AdSense Help Center: https://support.google.com/adsense
2. AdSense Community Forum
3. Review Google AdSense policies: https://support.google.com/adsense/answer/48182

---

## Important Legal Notes

### Include in Your Game:
1. **Privacy Policy** - Required by AdSense
2. **Terms of Service**
3. Disclose that you use ads for monetization

You can use free generators for these documents.

---

## Summary

✅ **Ad components created** and integrated
✅ **Banner ad** at bottom of game
✅ **Interstitial ad** every 3 games
✅ **Non-intrusive** design
✅ **Ready to activate** once you get AdSense approval

**Your game is now monetization-ready!** 🎉

Just replace the placeholder IDs with your real AdSense credentials and you're good to go!
