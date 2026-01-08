# 📧 دليل إعداد EmailJS لموقع EasyTech

## الخطوة 1️⃣: إنشاء حساب EmailJS

1. اذهب إلى [EmailJS.com](https://www.emailjs.com/)
2. اضغط على **"Sign Up"** لإنشاء حساب جديد
3. استخدم بريدك الإلكتروني أو حساب Google للتسجيل
4. قم بتفعيل حسابك من خلال البريد الإلكتروني

---

## الخطوة 2️⃣: إضافة خدمة البريد الإلكتروني

1. بعد تسجيل الدخول، اذهب إلى **"Email Services"**
2. اضغط على **"Add New Service"**
3. اختر **"Gmail"** (أو أي خدمة أخرى تستخدمها)
4. اتبع التعليمات لربط حسابك:
   - بالنسبة لـ Gmail:
     - اضغط على **"Connect Account"**
     - قم بتسجيل الدخول إلى Gmail: **sa.zizo123sa@gmail.com**
     - امنح الأذونات المطلوبة
5. انسخ **Service ID** وقم بحفظه

---

## الخطوة 3️⃣: إنشاء قالب البريد الإلكتروني

1. اذهب إلى **"Email Templates"**
2. اضغط على **"Create New Template"**
3. أعد تسمية القالب إلى: **"easytech_contact_form"**

### محتوى القالب:

**Subject (العنوان):**
```
رسالة جديدة من موقع EasyTech - {{subject}}
```

**Content (المحتوى):**
```html
<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
    <meta charset="UTF-8">
    <style>
        body {
            font-family: 'Arial', sans-serif;
            direction: rtl;
            text-align: right;
            background-color: #f4f4f4;
            padding: 20px;
        }
        .container {
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            max-width: 600px;
            margin: 0 auto;
        }
        .header {
            background: linear-gradient(135deg, #00b4d8, #0077b6);
            color: white;
            padding: 20px;
            border-radius: 10px 10px 0 0;
            margin: -30px -30px 20px -30px;
        }
        .field {
            margin-bottom: 20px;
            padding: 15px;
            background: #f8f9fa;
            border-right: 4px solid #00b4d8;
            border-radius: 5px;
        }
        .label {
            font-weight: bold;
            color: #0077b6;
            margin-bottom: 5px;
        }
        .value {
            color: #333;
            line-height: 1.6;
        }
        .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 2px solid #00b4d8;
            color: #666;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>رسالة جديدة من موقع EasyTech</h2>
        </div>

        <div class="field">
            <div class="label">الاسم:</div>
            <div class="value">{{from_name}}</div>
        </div>

        <div class="field">
            <div class="label">البريد الإلكتروني:</div>
            <div class="value">{{from_email}}</div>
        </div>

        <div class="field">
            <div class="label">رقم الهاتف:</div>
            <div class="value">{{phone}}</div>
        </div>

        <div class="field">
            <div class="label">الموضوع:</div>
            <div class="value">{{subject}}</div>
        </div>

        <div class="field">
            <div class="label">الرسالة:</div>
            <div class="value">{{message}}</div>
        </div>

        <div class="footer">
            <p><strong>EasyTech - Smart Tech, Simple Life</strong></p>
            <p>تم إرسال هذه الرسالة من نموذج الاتصال في موقع EasyTech</p>
        </div>
    </div>
</body>
</html>
```

4. في قسم **"Settings"**:
   - **To Email**: `sa.zizo123sa@gmail.com`
   - **From Name**: `EasyTech Contact Form`
   - **Reply To**: `{{from_email}}`

5. اضغط على **"Save"**
6. انسخ **Template ID** وقم بحفظه

---

## الخطوة 4️⃣: الحصول على Public Key

1. اذهب إلى **"Account"** → **"General"**
2. ابحث عن **"Public Key"** أو **"API Keys"**
3. انسخ **Public Key** الخاص بك

---

## الخطوة 5️⃣: تحديث ملف التكوين

افتح ملف `js/emailjs-config.js` وقم بتحديث المعلومات التالية:

```javascript
const EmailJSConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',        // ضع Public Key هنا
    serviceId: 'YOUR_SERVICE_ID',        // ضع Service ID هنا
    templateId: 'YOUR_TEMPLATE_ID',      // ضع Template ID هنا

    // ... باقي الكود
};
```

### مثال بعد التحديث:

```javascript
const EmailJSConfig = {
    publicKey: 'user_xYz123AbC456DeF',
    serviceId: 'service_gmail_123',
    templateId: 'template_easytech_001',

    // ... باقي الكود
};
```

---

## الخطوة 6️⃣: اختبار النموذج

1. افتح ملف `index.html` في المتصفح
2. انتقل إلى قسم **"تواصل معنا"**
3. املأ النموذج باستخدام بيانات اختبارية
4. اضغط على **"إرسال الرسالة"**
5. تحقق من بريدك الإلكتروني **sa.zizo123sa@gmail.com**

---

## 🎯 المتغيرات المستخدمة في القالب

تأكد من أن القالب يحتوي على هذه المتغيرات:

| المتغير | الوصف |
|---------|--------|
| `{{from_name}}` | اسم المرسل |
| `{{from_email}}` | البريد الإلكتروني للمرسل |
| `{{phone}}` | رقم الهاتف |
| `{{subject}}` | موضوع الرسالة |
| `{{message}}` | نص الرسالة |
| `{{to_email}}` | البريد الإلكتروني المستقبل (sa.zizo123sa@gmail.com) |

---

## ⚠️ ملاحظات مهمة

### 1. حد الرسائل المجانية
- الخطة المجانية في EmailJS تسمح بـ **200 رسالة شهرياً**
- إذا احتجت أكثر، يمكنك الترقية لخطة مدفوعة

### 2. أمان الـ Public Key
- الـ Public Key آمن للاستخدام في الكود الأمامي
- لا تقلق من ظهوره في الكود المصدري

### 3. فلترة الرسائل غير المرغوبة (Spam)
في لوحة تحكم EmailJS:
1. اذهب إلى **"Security"**
2. فعّل **"reCAPTCHA"** لمنع السبام (اختياري)

### 4. إضافة نطاق موقعك (Domain Whitelist)
1. في **"Security"** → **"Allowed Domains"**
2. أضف نطاق موقعك (مثال: `easytech.com`)
3. هذا يمنع استخدام المفاتيح من نطاقات أخرى

---

## 🔧 استكشاف الأخطاء

### خطأ: "Public key is required"
- تأكد من أنك نسخت Public Key بشكل صحيح
- تأكد من عدم وجود مسافات إضافية

### خطأ: "Service ID is invalid"
- تحقق من Service ID في لوحة تحكم EmailJS
- تأكد من أن الخدمة مفعلة ومتصلة بحسابك

### خطأ: "Template ID not found"
- تأكد من Template ID صحيح
- تحقق من أن القالب محفوظ ونشط

### لا تصل الرسائل
1. تحقق من مجلد **Spam/Junk** في بريدك
2. تأكد من أن البريد المستقبل صحيح في إعدادات القالب
3. راجع **EmailJS Dashboard** → **"History"** لرؤية سجل الرسائل

---

## 📱 معلومات إضافية

### الرد التلقائي (Auto-Reply)
يمكنك إنشاء قالب ثانٍ لإرسال رسالة تأكيد تلقائية للمرسل:

1. أنشئ قالباً جديداً باسم **"auto_reply"**
2. اجعل المحتوى:
```
شكراً لتواصلك مع EasyTech!

عزيزي {{from_name}}،

تلقينا رسالتك وسنتواصل معك في أقرب وقت ممكن.

مع تحيات،
فريق EasyTech
```

3. أضف هذا الكود في `emailjs-config.js`:
```javascript
// Send auto-reply
emailjs.send(this.serviceId, 'auto_reply_template_id', {
    to_email: formData.email,
    to_name: formData.name
});
```

---

## 📞 الدعم الفني

- **EmailJS Documentation**: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- **EmailJS Support**: support@emailjs.com
- **GitHub Issues**: إذا واجهت مشاكل في الموقع

---

## ✅ قائمة التحقق النهائية

- [ ] تم إنشاء حساب EmailJS
- [ ] تم ربط خدمة Gmail (sa.zizo123sa@gmail.com)
- [ ] تم إنشاء قالب البريد الإلكتروني
- [ ] تم نسخ Public Key
- [ ] تم نسخ Service ID
- [ ] تم نسخ Template ID
- [ ] تم تحديث ملف `emailjs-config.js`
- [ ] تم اختبار النموذج بنجاح
- [ ] تم استلام رسالة تجريبية في البريد

---

**🎉 مبروك! الآن موقع EasyTech جاهز لاستقبال رسائل العملاء!**
