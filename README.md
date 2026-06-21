# EduSkills Academy — Mobile App

React Native (Expo) app for EduSkills Academy, Kumbakonam.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** (iOS App Store / Google Play) to preview on your phone.

## Where to edit things

- **All academy content** (programs, contact info, founder bio, form options):
  `src/data/academy.js` — edit text here, no screen code changes needed.
- **Colors / spacing / fonts**: `src/theme/theme.js`
- **Screens**: `src/screens/`
- **Navigation structure**: `src/navigation/`
- **Reusable UI pieces** (buttons, cards): `src/components/`
- **Placeholder logo**: `src/components/LogoMark.js` — swap for your real logo
  image (e.g. `<Image source={require("../assets/logo.png")} />`) and also
  update `app.json`'s `icon` / `splash` / `adaptiveIcon` paths and
  `src/assets/icon.png` once you have final artwork.

## Structure

```
App.js
app.json
src/
  assets/         placeholder icon
  components/     Screen, Card, Button, SectionHeader, LogoMark
  data/           academy.js (all editable content)
  navigation/     RootTabNavigator, ProgramsStackNavigator, navTheme
  screens/        Home, Programs (home/list/detail), Contact, About, Enroll
  theme/          theme.js (colors, spacing, typography)
  utils/          contactActions.js (call/whatsapp/email/maps helpers)
```

## Enroll form

Submits to your Formspree endpoint (`https://formspree.io/f/xqevzqgl`) via POST.
Shows a success screen on completion, and an inline error state (with phone
number as backup) if the request fails.

## Notes

- No fees or durations are shown anywhere — only "Contact us for fees & batch
  timing", as requested.
- Built with Expo SDK 51 managed workflow, React Navigation (bottom tabs +
  native stack), functional components + hooks, plain `StyleSheet`.

## Next steps (when you're ready)

- Swap in your real logo (update `LogoMark.js` and `app.json` icon paths).
- App Store / Google Play publishing — happy to help with `eas build` /
  `eas submit` setup whenever you're ready.
