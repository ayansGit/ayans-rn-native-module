# ayans-rn-native-module

A simple example React Native native module implemented in **Java (Android)** and **Objective-C (iOS)**.  
This module exposes a sample function `multiply(a, b)` to demonstrate how to build and structure your own native modules.

This repository can be used as a template to create advanced React Native modules with native platform integrations.

---

## 🚀 Installation

Install the library into your React Native app:

```sh
npm install ayans-rn-native-module
```
# or
```sh
yarn add ayans-rn-native-module
```

React Native 0.60+ supports autolinking on both Android and iOS.
No manual linking required.

## 📱 Usage

```js
import { multiply } from 'ayans-rn-native-module';

const result = await multiply(6, 7);
console.log(result); // 42
```

## 🧩 API

multiply(a: number, b: number): Promise<number>

Multiplies two numbers using native code.

Example:

```js
const value = await multiply(10, 5);
console.log(value); // 50
```

## 📦 Supported Platforms

| Platform | Supported | Notes                      |
| -------- | --------- | -------------------------- |
| Android  | ✅         | Java implementation        |
| iOS      | ✅         | Objective-C implementation |
| Web      | ❌         | Not supported              |
| Windows  | ❌         | Not supported              |

## Android

Android native code is located in:

android/src/main/java/com/ayansnativemodule/

No additional setup is needed thanks to autolinking in React Native 0.60+.

## iOS

iOS native code is implemented in Objective-C:

ios/AyansNativeModule.h
ios/AyansNativeModule.m

Autolinking works via:

```sh
cd ios
pod install
```

## 📁 Project Structure

ayans-rn-native-module/
├── android/                     # Android native module (Java)
├── ios/                         # iOS native module (Objective-C)
├── src/                         # JavaScript/TypeScript entry point
├── example/                     # Example React Native app to test your module
├── ayans-rn-native-module.podspec
├── package.json
└── README.md

## Running the Example App

Install dependencies:

```sh
cd example
yarn install
```

iOS:

```sh
cd ios
pod install
cd ..
yarn ios
```

Android:

```sh
yarn android
```
## Development

### Build TypeScript

Build the module:

```sh
yarn build
```

This generates the compiled output in the lib/ directory as specified in tsconfig.json.

### Continuous Development

For auto-rebuild while coding:

```sh
yarn tsc --watch
```

## 📝 License

MIT © Ayan
