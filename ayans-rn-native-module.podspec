Pod::Spec.new do |s|
  s.name = 'ayans-rn-native-module'
  s.version = '0.0.1'
  s.summary = 'React Native native module (Java + Swift)'
  s.homepage = 'https://example.com'
  s.license = { :type => 'MIT' }
  s.authors = { 'Your Name' => 'you@example.com' }
  s.platform = :ios, '11.0'
  s.source = { :git => 'https://github.com/you/ayans-rn-native-module.git', :tag => s.version.to_s }
  s.source_files = 'ios/**/*.{h,m,swift}'
  s.preserve_paths = 'ios/*'
  s.dependency 'React'
end