# `<Host matchContents>` runs past its parent instead of wrapping its content

A `Button` in a `<Host matchContents>` is as wide as its label on one line, however little room its parent gives it. React Native's own `Text` wraps at its parent's width instead. At large text sizes, ordinary button labels grow wider than a phone's screen, so the buttons run off it.

Versions: Expo SDK 58 (`expo` 58.1.0), React Native 0.88.1, `@expo/ui` 58.0.30, `expo-modules-core` 58.2.0. Seen on the iPhone 17 simulator (iOS 27.2) and the Pixel 9a emulator (Android 17).

## Steps

1. `npm install`
2. `npx expo run:ios` or `npx expo run:android`
3. Look at the five red boxes. Each is 200 points wide.

## Expected

The button in box 2 is as wide as its label, up to the 200 points its parent offers, and past that its label wraps, as the `Text` in box 1 does.

## Actual

- Box 2: the button is as wide as its label on one line, 284 points on iOS and 257 dp on Android, and runs past the box.
- `matchContents={{ vertical: true }}` takes the host's width from React Native instead, and is no substitute:
  - Box 3: the long label wraps inside the box, on both platforms.
  - Box 4: the short label hugs its button on iOS but stretches it to the box's full width on Android.
  - Box 5: in a row, which gives a host no width of its own, the two buttons collapse to slivers on iOS and draw nothing on Android.

So no `matchContents` setting gives a control that is as wide as its content up to its parent's width.

## Cause

`matchContents` measures the hosted content with no width limit and gives React Native that size as the view's width, so the width Yoga offers the host never reaches the content:

- iOS, `ios/HostView.swift`: `HostView.body` applies `.fixedSize(horizontal: props.matchContentsHorizontal, vertical: props.matchContentsVertical)`, so SwiftUI lays the content out at its ideal size, and `GeometryChangeModifier` hands that size to the shadow node with `setStyleSize`.
- Android, `android/src/main/java/expo/modules/ui/HostView.kt`: the content takes `Modifier.wrapContentWidth()`, and the layout's comment says "children measure at intrinsic size (the unbounded constraint comes from onMeasure's UNSPECIFIED)".

Both came with expo/expo#44642, "use intrinsic size for Host matchContents".
