# دليل النشر والتطوير - Digital Order App

## 📱 نشر التطبيق على المتاجر

### 1. نشر تطبيق Android على Google Play Store

#### الخطوات الأساسية:

**أ. إنشاء مفتاح التوقيع (Signing Key)**

```bash
cd android/app
keytool -genkeypair -v -storetype PKCS12 -keystore digitalorder-release.keystore -alias digitalorder -keyalg RSA -keysize 2048 -validity 10000
```

احفظ المعلومات التالية بشكل آمن:
- Keystore password
- Key password
- Alias name

**ب. تكوين Gradle للتوقيع**

أضف إلى `android/gradle.properties`:
```properties
DIGITALORDER_UPLOAD_STORE_FILE=digitalorder-release.keystore
DIGITALORDER_UPLOAD_KEY_ALIAS=digitalorder
DIGITALORDER_UPLOAD_STORE_PASSWORD=your_store_password
DIGITALORDER_UPLOAD_KEY_PASSWORD=your_key_password
```

عدل `android/app/build.gradle`:
```gradle
android {
    ...
    signingConfigs {
        release {
            if (project.hasProperty('DIGITALORDER_UPLOAD_STORE_FILE')) {
                storeFile file(DIGITALORDER_UPLOAD_STORE_FILE)
                storePassword DIGITALORDER_UPLOAD_STORE_PASSWORD
                keyAlias DIGITALORDER_UPLOAD_KEY_ALIAS
                keyPassword DIGITALORDER_UPLOAD_KEY_PASSWORD
            }
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile("proguard-android.txt"), "proguard-rules.pro"
        }
    }
}
```

**ج. بناء APK/AAB للإنتاج**

```bash
cd android
./gradlew bundleRelease  # لإنشاء AAB (مفضل)
# أو
./gradlew assembleRelease  # لإنشاء APK
```

الملفات ستكون في:
- AAB: `android/app/build/outputs/bundle/release/app-release.aab`
- APK: `android/app/build/outputs/apk/release/app-release.apk`

**د. إنشاء حساب Google Play Console**

1. اذهب إلى https://play.google.com/console
2. أنشئ حساب مطور (رسوم لمرة واحدة: $25)
3. أنشئ تطبيق جديد

**هـ. رفع التطبيق**

1. املأ معلومات التطبيق:
   - اسم التطبيق: الطلب الرقمي
   - الوصف القصير والطويل
   - لقطات الشاشة (8 على الأقل)
   - أيقونة التطبيق (512x512 px)
   - صورة مميزة (1024x500 px)

2. قم برفع ملف AAB
3. املأ استبيان المحتوى
4. حدد السعر والتوزيع
5. أرسل للمراجعة

**و. معلومات مهمة للنشر**

- **Package Name**: `com.digitalorder.store` (يجب أن يكون فريداً)
- **Version Code**: يزداد مع كل تحديث
- **Version Name**: 1.0.0
- **Target SDK**: 34 (Android 14)
- **Min SDK**: 21 (Android 5.0)

---

### 2. نشر تطبيق iOS على App Store

#### المتطلبات:
- جهاز Mac مع Xcode
- حساب Apple Developer ($99/سنة)

#### الخطوات الأساسية:

**أ. إعداد حساب Apple Developer**

1. اذهب إلى https://developer.apple.com
2. سجل كمطور (رسوم سنوية: $99)
3. أنشئ App ID للتطبيق

**ب. إعداد المشروع في Xcode**

```bash
cd ios
pod install
open DigitalOrderApp.xcworkspace
```

في Xcode:
1. اختر Target > DigitalOrderApp
2. General > Identity:
   - Bundle Identifier: `com.digitalorder.store`
   - Version: 1.0.0
   - Build: 1

3. Signing & Capabilities:
   - اختر Team الخاص بك
   - فعّل Automatically manage signing

**ج. إنشاء App في App Store Connect**

1. اذهب إلى https://appstoreconnect.apple.com
2. My Apps > + > New App
3. املأ المعلومات:
   - Platform: iOS
   - Name: الطلب الرقمي
   - Primary Language: Arabic
   - Bundle ID: com.digitalorder.store
   - SKU: DIGITALORDER001

**د. بناء ورفع التطبيق**

في Xcode:
1. اختر Generic iOS Device
2. Product > Archive
3. بعد انتهاء الأرشفة، سيفتح Organizer
4. اختر Distribute App > App Store Connect
5. اتبع الخطوات لرفع التطبيق

**هـ. إكمال معلومات App Store**

في App Store Connect:
1. املأ معلومات التطبيق:
   - الوصف
   - الكلمات المفتاحية
   - لقطات الشاشة (مطلوب لأحجام مختلفة)
   - أيقونة التطبيق (1024x1024 px)
   - فئة التطبيق: Shopping
   - تصنيف المحتوى

2. معلومات الإصدار:
   - اختر البناء المرفوع
   - ملاحظات الإصدار

3. أرسل للمراجعة

**و. معلومات مهمة للنشر**

- **Bundle ID**: `com.digitalorder.store`
- **Version**: 1.0.0
- **Build Number**: يزداد مع كل رفع
- **Deployment Target**: iOS 13.0+
- **Supported Devices**: iPhone & iPad

---

## 🔧 التحسينات قبل النشر

### 1. تحسين الأداء

**تقليل حجم التطبيق:**

Android (`android/app/build.gradle`):
```gradle
android {
    ...
    buildTypes {
        release {
            minifyEnabled true
            shrinkResources true
        }
    }
    
    splits {
        abi {
            enable true
            reset()
            include "armeabi-v7a", "arm64-v8a", "x86", "x86_64"
            universalApk false
        }
    }
}
```

iOS (في Xcode):
- Build Settings > Optimization Level > Fastest, Smallest
- فعّل Bitcode

**تحسين الصور:**
```bash
# ضغط الصور
npm install -g imagemin-cli
imagemin src/assets/images/* --out-dir=src/assets/images/optimized
```

### 2. إضافة الأيقونات والشاشات

**إنشاء أيقونات التطبيق:**

استخدم أداة مثل:
- https://appicon.co
- https://makeappicon.com

رفع صورة 1024x1024 px وستحصل على جميع الأحجام المطلوبة.

**شاشة البداية (Splash Screen):**

Android: عدل `android/app/src/main/res/drawable/launch_screen.xml`
iOS: عدل `ios/DigitalOrderApp/LaunchScreen.storyboard`

### 3. إضافة التحليلات (Analytics)

**Firebase Analytics:**

```bash
npm install @react-native-firebase/app @react-native-firebase/analytics
```

**Google Analytics:**

```bash
npm install react-native-google-analytics-bridge
```

### 4. إضافة Crash Reporting

**Firebase Crashlytics:**

```bash
npm install @react-native-firebase/crashlytics
```

**Sentry:**

```bash
npm install @sentry/react-native
npx @sentry/wizard -i reactNative -p ios android
```

---

## 🔐 الأمان والخصوصية

### 1. سياسة الخصوصية

يجب إنشاء صفحة سياسة خصوصية تتضمن:
- البيانات التي يتم جمعها
- كيفية استخدام البيانات
- مشاركة البيانات مع أطراف ثالثة
- حقوق المستخدم

رابط مثال: https://digitalorder.store/privacy-policy

### 2. شروط الاستخدام

رابط: https://digitalorder.store/terms-of-service

### 3. حماية البيانات

```javascript
// استخدام AsyncStorage للبيانات الحساسة
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';

// حفظ بيانات آمنة
await Keychain.setGenericPassword('username', 'password');
```

---

## 📊 المراقبة والصيانة

### 1. تتبع الأخطاء

- راقب تقارير الأعطال في Google Play Console
- راقب تقارير الأعطال في App Store Connect
- استخدم Firebase Crashlytics أو Sentry

### 2. التحديثات

**تحديث الإصدار:**

1. زيادة رقم الإصدار في:
   - `android/app/build.gradle`: `versionCode` و `versionName`
   - `ios/DigitalOrderApp/Info.plist`: `CFBundleShortVersionString` و `CFBundleVersion`

2. بناء ورفع النسخة الجديدة

### 3. الاستجابة للمراجعات

- راقب تقييمات المستخدمين
- رد على المراجعات السلبية
- أصلح المشاكل المبلغ عنها

---

## 🚀 التكامل المستمر (CI/CD)

### استخدام GitHub Actions

إنشاء `.github/workflows/android.yml`:

```yaml
name: Android Build

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Set up JDK 17
      uses: actions/setup-java@v2
      with:
        java-version: '17'
    - name: Install dependencies
      run: npm install
    - name: Build Android
      run: cd android && ./gradlew assembleRelease
```

### استخدام Fastlane

```bash
# تثبيت Fastlane
gem install fastlane

# إعداد Fastlane
cd android
fastlane init

cd ../ios
fastlane init
```

---

## 📝 قائمة التحقق قبل النشر

### Android
- [ ] تم اختبار التطبيق على أجهزة مختلفة
- [ ] تم إنشاء مفتاح التوقيع وحفظه بأمان
- [ ] تم تحديث رقم الإصدار
- [ ] تم تحسين حجم APK/AAB
- [ ] تم إضافة جميع الأذونات المطلوبة
- [ ] تم اختبار التطبيق في وضع Release
- [ ] تم إعداد لقطات الشاشة
- [ ] تم كتابة الوصف بالعربية والإنجليزية
- [ ] تم إعداد سياسة الخصوصية

### iOS
- [ ] تم اختبار التطبيق على أجهزة مختلفة
- [ ] تم إعداد Provisioning Profile
- [ ] تم تحديث رقم الإصدار
- [ ] تم اختبار التطبيق في وضع Release
- [ ] تم إعداد لقطات الشاشة لجميع الأحجام
- [ ] تم كتابة الوصف بالعربية والإنجليزية
- [ ] تم إعداد سياسة الخصوصية
- [ ] تم اجتياز اختبار TestFlight

---

## 🆘 حل المشاكل الشائعة

### مشكلة: فشل البناء على Android

**الحل:**
```bash
cd android
./gradlew clean
cd ..
rm -rf node_modules
npm install
cd android
./gradlew assembleRelease
```

### مشكلة: فشل البناء على iOS

**الحل:**
```bash
cd ios
pod deintegrate
pod install
cd ..
npm start -- --reset-cache
```

### مشكلة: رفض التطبيق من المتجر

**الأسباب الشائعة:**
- عدم وجود سياسة خصوصية
- استخدام أذونات غير ضرورية
- محتوى غير مناسب
- أخطاء في الوصف أو لقطات الشاشة

---

## 📞 الدعم

للمساعدة في النشر أو حل المشاكل:
- **البريد الإلكتروني**: info@digitalorder.store
- **الموقع**: https://digitalorder.store

---

تم إعداد هذا الدليل بواسطة Manus AI 🤖
