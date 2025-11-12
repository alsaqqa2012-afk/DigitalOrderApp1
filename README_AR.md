# تطبيق الطلب الرقمي - Digital Order App

تطبيق native متكامل لمتجر الطلب الرقمي (digitalorder.store) يعمل على نظامي Android و iOS.

## 🎨 المميزات

### الوظائف الأساسية
- ✅ **الصفحة الرئيسية**: عرض المنتجات والعروض والتصنيفات
- ✅ **التصنيفات**: تصفح المنتجات حسب الفئات المختلفة
- ✅ **سلة التسوق**: إدارة المنتجات والكميات
- ✅ **الملف الشخصي**: إدارة الحساب والطلبات والمفضلة
- ✅ **تفاصيل المنتج**: عرض تفاصيل كاملة مع إمكانية الشراء
- ✅ **المدونة**: قراءة المقالات والمحتوى التعليمي
- ✅ **البحث**: البحث عن المنتجات
- ✅ **المفضلة**: حفظ المنتجات المفضلة
- ✅ **المشاركة**: مشاركة المنتجات والمقالات

### التصميم
- 🎨 **لوحة ألوان عصرية**: أزرق ملكي (#2563EB) كلون أساسي
- 🎨 **ألوان ثانوية جميلة**: أخضر زمردي وبرتقالي ذهبي
- 🎨 **واجهة مستخدم حديثة**: تصميم نظيف وسهل الاستخدام
- 🎨 **دعم اللغة العربية**: واجهة كاملة باللغة العربية
- 🎨 **تصميم متجاوب**: يعمل بشكل مثالي على جميع أحجام الشاشات

## 🛠 التقنيات المستخدمة

- **React Native 0.82.1**: إطار العمل الرئيسي
- **React Navigation**: للتنقل بين الشاشات
- **React Native Vector Icons**: للأيقونات
- **TypeScript**: للكتابة الآمنة
- **Axios**: للتواصل مع API

## 📱 الشاشات

1. **HomeScreen**: الصفحة الرئيسية
2. **CategoriesScreen**: شاشة التصنيفات
3. **CartScreen**: شاشة السلة
4. **ProfileScreen**: شاشة الملف الشخصي
5. **ProductDetailsScreen**: شاشة تفاصيل المنتج
6. **BlogScreen**: شاشة المدونة
7. **BlogDetailScreen**: شاشة تفاصيل المقالة

## 🚀 التثبيت والتشغيل

### المتطلبات الأساسية
- Node.js (v18 أو أحدث)
- npm أو pnpm أو yarn
- React Native CLI
- Android Studio (لتطوير Android)
- Xcode (لتطوير iOS - macOS فقط)

### خطوات التثبيت

1. **تثبيت المكتبات**
```bash
cd DigitalOrderApp
pnpm install
```

2. **تشغيل التطبيق على Android**
```bash
pnpm android
# أو
npx react-native run-android
```

3. **تشغيل التطبيق على iOS** (macOS فقط)
```bash
cd ios && pod install && cd ..
pnpm ios
# أو
npx react-native run-ios
```

## 📂 هيكل المشروع

```
DigitalOrderApp/
├── src/
│   ├── constants/
│   │   └── colors.js          # الألوان والثوابت
│   ├── navigation/
│   │   └── AppNavigator.js    # التنقل الرئيسي
│   ├── screens/
│   │   ├── HomeScreen.js
│   │   ├── CategoriesScreen.js
│   │   ├── CartScreen.js
│   │   ├── ProfileScreen.js
│   │   ├── ProductDetailsScreen.js
│   │   ├── BlogScreen.js
│   │   └── BlogDetailScreen.js
│   └── components/            # المكونات القابلة لإعادة الاستخدام
├── android/                   # ملفات Android
├── ios/                       # ملفات iOS
├── App.tsx                    # نقطة الدخول الرئيسية
└── package.json
```

## 🎨 لوحة الألوان

### الألوان الأساسية
- **Primary**: `#2563EB` (أزرق ملكي)
- **Secondary**: `#10B981` (أخضر زمردي)
- **Accent**: `#F59E0B` (برتقالي ذهبي)

### الألوان المحايدة
- **Background**: `#F9FAFB`
- **White**: `#FFFFFF`
- **Text Primary**: `#111827`
- **Text Secondary**: `#6B7280`

### ألوان الحالات
- **Success**: `#10B981`
- **Warning**: `#F59E0B`
- **Error**: `#EF4444`
- **Info**: `#3B82F6`

## 🔧 التخصيص

### تغيير الألوان
يمكنك تعديل الألوان من ملف `src/constants/colors.js`

### إضافة شاشات جديدة
1. إنشاء ملف الشاشة في `src/screens/`
2. إضافة الشاشة إلى `src/navigation/AppNavigator.js`

### التكامل مع API
يمكنك استبدال البيانات التجريبية بـ API حقيقي باستخدام Axios:

```javascript
import axios from 'axios';

const API_URL = 'https://digitalorder.store/api';

export const getProducts = async () => {
  const response = await axios.get(`${API_URL}/products`);
  return response.data;
};
```

## 📦 بناء التطبيق للإنتاج

### Android
```bash
cd android
./gradlew assembleRelease
```
الملف سيكون في: `android/app/build/outputs/apk/release/app-release.apk`

### iOS (macOS فقط)
1. افتح `ios/DigitalOrderApp.xcworkspace` في Xcode
2. اختر Product > Archive
3. اتبع خطوات النشر على App Store

## 📝 ملاحظات مهمة

### البيانات التجريبية
التطبيق حالياً يستخدم بيانات تجريبية (mock data). للتكامل مع الموقع الحقيقي:
1. تحتاج إلى API من موقع digitalorder.store
2. أو استخدام WebView لعرض الموقع مباشرة

### الأيقونات
تأكد من تثبيت الخطوط للأيقونات:
- **Android**: يتم تثبيتها تلقائياً
- **iOS**: قد تحتاج إلى تشغيل `pod install`

### الإشعارات Push
لإضافة الإشعارات، يمكن استخدام:
- Firebase Cloud Messaging (FCM)
- OneSignal
- AWS SNS

## 🔐 الأمان

- لا تقم بتضمين مفاتيح API في الكود
- استخدم متغيرات البيئة (Environment Variables)
- قم بتفعيل ProGuard/R8 لـ Android
- استخدم SSL Pinning للاتصالات الآمنة

## 📞 الدعم والتواصل

- **الموقع**: https://digitalorder.store
- **البريد الإلكتروني**: info@digitalorder.store

## 📄 الترخيص

هذا التطبيق مطور خصيصاً لموقع الطلب الرقمي (digitalorder.store).

---

تم التطوير بواسطة Manus AI 🤖
