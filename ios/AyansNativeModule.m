#import "AyansNativeModule.h"

@implementation AyansNativeModule

RCT_EXPORT_MODULE(AyansNativeModule);

RCT_EXPORT_METHOD(multiply:(nonnull NSNumber *)a
                  b:(nonnull NSNumber *)b
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
  @try {
    NSInteger res = [a integerValue] * [b integerValue];
    resolve(@(res));
  } @catch (NSException *exception) {
    reject(@"ERR", exception.reason, nil);
  }
}

+ (BOOL)requiresMainQueueSetup
{
  return NO;
}

@end
