# Simple WhatsApp AI Bot (`aptdev.cc`)

بوت واتساب ذكي لخدمة عملاء ومبيعات شركة **aptdev.cc**، مبني بـ **Node.js + Express** مع **WhatsApp Cloud API الرسمي** وقاعدة بيانات **SQLite** مدمجة بدون أي اعتماديات خارجية معقدة.

## المزايا
- **حفظ المحادثات والطلبات في SQLite** (`data/bot.sqlite`): لا يضيع سياق العميل عند إعادة تشغيل الخادم.
- **اقتناص وحفظ طلبات العملاء تلقائياً (Lead Capture)**: عبر Function Calling من Gemini لحفظ اسم العميل ونوع الخدمة وملخص المشروع في قاعدة البيانات وإرسال إشعار فوري (`ADMIN_WHATSAPP_NUMBER` أو `LEAD_WEBHOOK_URL`).
- **دعم الرسائل الصوتية والصور (Multimodal)**: تنزيل الرسائل الصوتية والصور من WhatsApp Media API وتمريرها إلى Gemini لفهمها والرد عليها.
- **أزرار ترحيبية تفاعلية + التحويل لموظف بشري (Human Handoff)**: أزرار سريعة لاختيار الخدمة أو طلب التحدث مع مختص، مع إيقاف البوت مؤقتاً لهذا العميل (وإمكانية العودة للبوت بكتابة `عودة للبوت`).
- **تجميع الرسائل المتلاحقة (Debouncing)**: انتظار 2 ثانية لدمج الرسائل السريعة المتتالية من نفس العميل في رد واحد متماسك.
- **التحقق الأمني وتقسيم الردود الطويلة**: التحقق من توقيع `x-hub-signature-256`، منع تكرار `message.id`، وتقسيم الرسائل الأطول من 4096 حرفاً.

## هيكل المشروع
- `src/server.js`: نقطة تشغيل الخادم.
- `src/app.js`: مسارات Express (`GET /`, `GET /webhook`, `POST /webhook`, `GET /leads`)، التجميع، الأزرار التفاعلية، والتحويل لموظف.
- `src/whatsapp.js`: إرسال النصوص والأزرار التفاعلية، تعليم القراءة، وتنزيل الوسائط من WhatsApp Cloud API.
- `src/ai.js`: الاتصال بواجهة Gemini (مع دعم الصوت/الصور وأداة `save_project_lead`) أو OpenAI.
- `src/storage.js`: قاعدة بيانات SQLite لحفظ المحادثات والطلبات وحالات التحويل لموظف.
- `src/config.js`: قراءة الإعدادات من `.env` وملف المعلومات.
- `knowledge/business-info.txt`: معلومات شركة **aptdev.cc** التي يعتمد عليها الذكاء الاصطناعي في الرد.

## خطوات التشغيل

### 1. تثبيت الاعتماديات
```bash
cd whatsapp-bot
npm install
```

### 2. إعداد ملف البيئة `.env`
انسخ `.sample.env` إلى `.env`:
```bash
cp .sample.env .env
```
ثم عبّئ القيم الأساسية في `.env`:
- `WHATSAPP_ACCESS_TOKEN`: التوكن من Meta Developers.
- `WHATSAPP_VERIFY_TOKEN`: كلمة سر تختارها أنت لربط الـ Webhook.
- `WHATSAPP_APP_SECRET`: مفتاح App Secret من إعدادات تطبيقك في Meta.
- `AI_PROVIDER`: `gemini` (افتراضي) أو `openai`.
- `AI_API_KEY`: مفتاح API الخاص بمزود الذكاء الاصطناعي.
- `AI_MODEL`: اسم النموذج (مثل `gemini-3.5-flash-lite` أو `gpt-4o-mini`).
- خيارات إضافية مفيدة:
  - `ADMIN_WHATSAPP_NUMBER`: رقم واتسابك لاستلام إشعار فوري عند تسجيل طلب عميل جديد.
  - `LEAD_WEBHOOK_URL`: رابط Webhook خارجي (مثل Make / Zapier / n8n) لإرسال بيانات الطلب إليه.
  - `ADMIN_TOKEN`: كلمة سر لاستعراض الطلبات عبر `GET /leads` مع هيدر `Authorization: Bearer <ADMIN_TOKEN>`.

### 3. تشغيل البوت والاختبارات
```bash
npm start
npm test
```

