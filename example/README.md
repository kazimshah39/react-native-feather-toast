# Expo compatibility example

From the library root, test the exact packed build rather than importing source:

```sh
npm pack
cd example
npm install --no-save --package-lock=false ../react-native-feather-toast-1.1.0.tgz
npx expo install --check
npm run export
npm start
```

In Expo Go or a mobile-width web browser: show each of the four types, check top and bottom positioning and wrapping, tap behind a toast, dismiss manually and by timeout, and open and close the activity modal. A modal toast must appear once inside the modal and disappear when the modal closes. On native, also check landscape, system bars, keyboard, and the system's reduced-motion setting.
