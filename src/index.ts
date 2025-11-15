import { NativeModules } from "react-native";

const { AyansNativeModule } = NativeModules;

export async function multiply(a: number, b: number): Promise<number> {
  // Native module returns a Promise (as per our native implementation)
  return await AyansNativeModule.multiply(a, b);
}
