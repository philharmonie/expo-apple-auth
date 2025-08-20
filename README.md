# Apple Authentication Issue Reproduction

This repository demonstrates an issue with `expo-apple-authentication` where `signInAsync` does not resolve properly.

## Issue Description

When using `AppleAuthentication.signInAsync()`, the promise does not resolve, causing the application to hang indefinitely.

## Setup

This minimal reproduction case follows the [official Expo Apple Authentication documentation](https://docs.expo.dev/versions/latest/sdk/apple-authentication/) exactly.

### Configuration

- **Package**: `expo-apple-authentication` (installed via `npx expo install expo-apple-authentication`)
- **app.json**: Configured with `usesAppleSignIn: true` and `expo-apple-authentication` plugin
- **Component**: Uses the official `AppleAuthenticationButton` component

### Environment

- Expo SDK: ~53.0.20
- React Native: 0.79.5
- Platform: iOS (Apple Authentication is iOS-only)

## How to Reproduce

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run on iOS device or simulator:
   ```bash
   npx expo run:ios
   ```
4. Press the "Sign in with Apple" button
5. Observe that:
   - The Apple Sign In modal appears
   - User can complete the authentication flow
   - However, `signInAsync` never resolves
   - The timeout (30 seconds) will trigger, demonstrating the issue

## Expected Behavior

According to the documentation, `signInAsync` should resolve with an `AppleAuthenticationCredential` object after successful authentication.

## Actual Behavior

`signInAsync` does not resolve, causing the application to hang. The promise remains pending indefinitely.

## Debug Output

The app includes extensive console logging to demonstrate the issue:

```javascript
console.log('Sign in button pressed')
console.log('About to call signInAsync...')
console.log('Waiting for signInAsync to resolve...')
// This next log never appears:
console.log('signInAsync resolved with credential:', credential)
```

## Code Implementation

The implementation follows the documentation exactly:

```javascript
const credential = await AppleAuthentication.signInAsync({
  requestedScopes: [
    AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
    AppleAuthentication.AppleAuthenticationScope.EMAIL,
  ],
})
```

## Additional Notes

- The `AppleAuthentication.isAvailableAsync()` method works correctly
- The `AppleAuthenticationButton` component renders and responds to taps correctly
- The Apple Sign In UI appears and functions normally
- Only the promise resolution is broken

This issue makes it impossible to handle successful authentication responses in production applications.
