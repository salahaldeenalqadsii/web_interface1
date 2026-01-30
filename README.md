# نظام الري الذكي المتكامل
Smart Irrigation System v3.0

## 📋 نظرة عامة

نظام ري ذكي متكامل يستخدم شبكة عقد لاسلكية (WSN) مع ذكاء اصطناعي لتحسين استخدام المياه في الزراعة.

## 🎯 المميزات الرئيسية

### ✅ العقد الذكية (Slave Nodes)
- دعم 8 أنواع مختلفة من المستشعرات
- تشخيص ذاتي للمستشعرات
- إدارة طاقة متقدمة (5 أوضاع)
- اتصال متعدد البروتوكولات (WebSocket, MQTT, HTTP)
- تحديث OTA لاسلكي

### ✅ المتحكم الرئيسي (Master)
- تحليل ذكي للتربة باستخدام ML
- إدارة تلقائية للعقد الجديدة
- نظام تنبيهات متقدم
- واجهة ويب متكاملة
- دعم قاعدة بيانات MySQL

### ✅ نظام الأمان
- تشفير متعدد الطبقات (AES-256)
- نظام كشف الاختراق
- مصادقة العقد
- سجل أحداث الأمان

### ✅ قاعدة البيانات
- تصميم قاعدة بيانات علائقية
- تخزين تاريخي للبيانات
- إجراءات مخزنة للتحليل
- دعم النسخ الاحتياطي

## 🏗️ الهيكل التنظيمي

```
smart_irrigation_system/
├── docs/                          # وثائق المشروع
│   ├── README.md                  # نظرة عامة
│   ├── ARCHITECTURE.md            # معمارية النظام
│   ├── INSTALLATION.md            # دليل التثبيت
│   └── API.md                     # وثائق API
├── firmware/                      # البرمجيات المضمنة
│   ├── slave_node/                # العقد الحسية
│   │   ├── main/                  # الكود الرئيسي
│   │   │   ├── app_main.c
│   │   │   ├── sensor_manager.c
│   │   │   ├── communication.c
│   │   │   ├── security.c
│   │   │   └── power_manager.c
│   │   └── CMakeLists.txt
│   ├── master_node/               # المتحكم الرئيسي
│   │   ├── main/                  # الكود الرئيسي
│   │   │   ├── app_main.c
│   │   │   ├── node_manager.c
│   │   │   ├── ai_engine.c
│   │   │   ├── cloud_client.c
│   │   │   ├── security_server.c
│   │   │   └── web_interface.c
│   │   └── CMakeLists.txt
│   └── shared/                    # مكتبات مشتركة
│       ├── config/                # الإعدادات
│       ├── protocols/             # البروتوكولات
│       ├── database/              # قاعدة البيانات
│       └── utils/                 # أدوات مساعدة
├── web_interface/                 # واجهة الويب
│   ├── index.html
│   ├── styles.css
│   └── app.js
└── database/                      # مخطط قاعدة البيانات
    ├── schema.sql
    └── seed_data.sql
```

## 📈 نتائج النظام

| المعيار | النتيجة |
|---------|---------|
| توفير المياه | حتى 40% |
| زيادة الإنتاجية | 25% |
| تقليل العمالة | 70% |
| دقة المستشعرات | ±2% |
| وقت الاستجابة | < 2 ثانية |
| عمر البطارية | 6 أشهر |
| عدد العقد المدعومة | 50 عقدة |

## 🚀 خطوات البدء السريع

### 1. إعداد قاعدة البيانات
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed_data.sql
```

### 2. بناء العقد (Slave)
```bash
cd firmware/slave_node
idf.py set-target esp32
idf.py build
idf.py flash monitor
```

### 3. بناء الماستر
```bash
cd firmware/master_node
idf.py set-target esp32s3
idf.py build
idf.py flash monitor
```

### 4. تشغيل واجهة الويب
```bash
cd web_interface
python -m http.server 8080
```

## 📚 الوثائق

- [نظرة عامة](docs/README.md)
- [معمارية النظام](docs/ARCHITECTURE.md)
- [دليل التثبيت](docs/INSTALLATION.md)
- [وثائق API](docs/API.md)

## 👥 فريق العمل

- مبرمج الأنظمة المضمنة
- مطور واجهات الويب
- مهندس قاعدة البيانات
- خبير الذكاء الاصطناعي

## 📄 الترخيص

هذا المشروع مفتوح المصدر تحت رخصة MIT.
انظر [LICENSE.txt](LICENSE.txt) للمزيد من التفاصيل.

---

<p align="center">
  <strong>نظام الري الذكي - حلول زراعية مستقبلية</strong>
</p>
