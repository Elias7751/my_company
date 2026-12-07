# النشر عبر Portainer

يحتوي `docker-compose.yml` على خدمتين منفصلتين:

- الموقع: المنفذ `3000` افتراضياً.
- بوت واتساب: المنفذ `8080` افتراضياً، ومسار Webhook هو `/webhook`.

تُحفظ بيانات لوحة الموقع وقاعدة بيانات البوت في Docker volumes مستقلة، وتُبنى صورة كل خدمة من Dockerfile الخاص بها.

## النشر من Git

1. ادفع آخر التغييرات إلى GitHub، واجعل المستودع متاحاً لخادم Portainer. إذا كان خاصاً، أضف بيانات Git في Portainer.
2. افتح **Portainer → Stacks → Add stack** واختر **Git Repository**.
3. أدخل رابط المستودع `https://github.com/Elias7751/my_company.git` والفرع `main`، وحدد `docker-compose.yml` كملف Compose.
4. أضف متغيرات البيئة في قسم **Environment variables** قبل النشر:

| المتغير | مطلوب | الاستخدام |
| --- | --- | --- |
| `ADMIN_PASSWORD` | نعم | كلمة مرور دخول لوحة إدارة الموقع |
| `WHATSAPP_ACCESS_TOKEN` | نعم | رمز الوصول من Meta WhatsApp Cloud API |
| `WHATSAPP_VERIFY_TOKEN` | نعم | رمز التحقق الذي تختاره وتدخله أيضاً في إعداد Webhook في Meta |
| `WHATSAPP_APP_SECRET` | نعم | App Secret من تطبيق Meta للتحقق من توقيع Webhook |
| `AI_API_KEY` | نعم | مفتاح Gemini أو المزود المحدد في `AI_PROVIDER` |
| `AI_PROVIDER` | لا | `gemini` افتراضياً؛ استخدم `openai` لمزود OpenAI متوافق |
| `AI_MODEL` | لا | افتراضي `gemini-3.5-flash-lite` |
| `WHATSAPP_API_VERSION` | لا | افتراضي `v22.0` |
| `BOT_ADMIN_TOKEN` | لا | حماية endpoint عرض الطلبات `GET /leads` |
| `ADMIN_WHATSAPP_NUMBER` | لا | رقم استقبال تنبيهات العملاء |
| `LEAD_WEBHOOK_URL` | لا | Webhook اختياري لإرسال العملاء المحتملين |
| `WEB_PORT` | لا | منفذ الموقع على الخادم، افتراضياً `3000` |
| `BOT_PORT` | لا | منفذ البوت على الخادم، افتراضياً `8080` |

استخدم أسراراً قوية، ولا تضع قيم المفاتيح داخل Git أو ملف Compose. بعد إدخال المتغيرات اضغط **Deploy the stack** وانتظر اكتمال البناء.

## إعداد Meta Webhook

اجعل المنفذ `8080` متاحاً عبر HTTPS باستخدام reverse proxy مثل Nginx Proxy Manager أو Traefik، ثم أدخل عنواناً عاماً بالشكل `https://your-domain.example/webhook` في إعداد Webhooks لدى Meta. أدخل قيمة `WHATSAPP_VERIFY_TOKEN` نفسها. استخدم عنوان HTTPS عاماً؛ Meta لا يصل إلى `localhost` أو عنوان داخلي خاص.

## بعد النشر

- افتح الموقع عبر `http://SERVER_IP:3000` أو المنفذ الذي حددته.
- افحص حالة البوت عبر `http://SERVER_IP:8080/`، وتكون الاستجابة JSON بحالة `ok`.
- احتفظ بالـ volumes `website_content` و`whatsapp_bot_data` عند تحديث الـ Stack؛ حذفها يمسح بيانات الموقع والبوت.
- عند تعديل الكود، ادفع التغييرات إلى GitHub ثم استخدم **Pull and redeploy** في Portainer.
