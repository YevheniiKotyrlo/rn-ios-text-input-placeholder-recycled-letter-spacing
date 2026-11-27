# A TextInput's placeholder keeps the letterSpacing of the TextInput its view was recycled from (iOS, New Architecture)

React Native 0.88.1 from the reproducer template. `ReproducerApp/App.tsx` shows a code field with `letterSpacing: 8`
and a Next button; Next unmounts it and mounts a nickname field without `letterSpacing`, whose placeholder
`Your nickname` sits above a line of the same text, font and size with no letter spacing.

## Steps

1. `cd ReproducerApp && yarn install && cd ios && bundle install && bundle exec pod install && cd ..`
2. Open `ios/ReproducerApp.xcworkspace` in Xcode, set your development team and a bundle identifier of your own under
   Signing & Capabilities, connect an iPhone and run `yarn ios --mode Release --device`.
3. Tap Next.

Expected: the placeholder `Your nickname` is spaced like the line under it.

Actual: the placeholder's characters stand 8 pt further apart than the line's, as the code field's `letterSpacing: 8`
spaces them, so it is drawn nearly twice as wide (207 pt against 111 pt on an iPhone 12 Pro Max).
