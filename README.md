# React Native Feather Toast

Lightweight in-app toast messages for React Native. Feather Toast uses React Native's `Animated` API and has no native module of its own. Version 1.1 is tested against Expo SDK 58 and React Native 0.88, including Expo Web.

## Install

For Expo, install the library and let Expo select matching versions of its native peer dependencies:

```sh
npx expo install react-native-feather-toast react-native-svg react-native-safe-area-context
```

For bare React Native, install those three packages with your package manager and follow the two peer libraries' native setup instructions if they aren't installed already.

## Show a toast

Mount one `ToastRoot` after your navigation or screen content, inside a `SafeAreaProvider`. Reuse your app's existing provider if it has one. Put the host in the full-screen container, outside any `SafeAreaView` that has already applied padding, so insets aren't counted twice.

```tsx
import { Slot } from 'expo-router';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ToastRoot } from 'react-native-feather-toast';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        <Slot />
        <ToastRoot />
      </View>
    </SafeAreaProvider>
  );
}
```

Call `showToast` from anywhere after the host has mounted:

```tsx
import { showToast } from 'react-native-feather-toast';

showToast({
  title: 'Changes saved',
  description: 'Your activity is up to date.',
  type: 'success',
  duration: 3000,
  position: 'top',
});
```

| Option | Default | Notes |
| --- | --- | --- |
| `title` | Required | Main message |
| `description` | None | Extra detail |
| `type` | `info` | `success`, `error`, `warning`, or `info` |
| `duration` | `3000` | Milliseconds before the toast starts to dismiss |
| `position` | `top` | `top` or `bottom`, relative to the host's bounds and current safe-area insets |

The latest message replaces the previous message in that host. Users can also dismiss it with the close button. Screen readers are notified on native platforms and via a live region on web. If the app has no safe-area provider, the host still works but only uses its default padding.

## Modals and native stack screens

A root-level toast cannot draw above a React Native `Modal` or a separate native screen presentation. Mount a host inside that surface when it needs to show toasts. Only the most recently mounted active host receives new messages. Use `active={visible}` for a mounted modal or `active={isFocused}` for a kept-alive native screen. When that host closes, new messages go back to the next active host.

```tsx
<Modal visible={visible} onRequestClose={close}>
  <SafeAreaProvider>
    <View style={{ flex: 1 }}>
      <ModalContent />
      <ToastRoot active={visible} />
    </View>
  </SafeAreaProvider>
</Modal>
```

## Development

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm pack --dry-run
```

See the [Expo example](example/) to run the packed package on web, iOS, and Android. GitHub Actions publishes version tags matching `package.json` using npm trusted publishing.

Package metadata lists the license as ISC.
