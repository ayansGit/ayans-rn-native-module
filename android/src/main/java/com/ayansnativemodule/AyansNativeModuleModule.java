package com.ayansnativemodule;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;

import javax.annotation.Nonnull;

public class AyansNativeModuleModule extends ReactContextBaseJavaModule {
    public AyansNativeModuleModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Nonnull
    @Override
    public String getName() {
        return "AyansNativeModule";
    }

    @ReactMethod
    public void multiply(int a, int b, Promise promise) {
        try {
            int res = a * b;
            promise.resolve(res);
        } catch (Exception e) {
            promise.reject("ERR", e);
        }
    }
}
