# Portfolio Website

موقع portfolio احترافي مع أنيميشن حديثة وجذابة.

## المميزات

- ✨ تصميم حديث وجذاب
- 🎨 أنيميشن سلسة باستخدام Framer Motion
- 📱 متجاوب مع جميع الأجهزة
- 🌙 تصميم داكن احترافي
- ⚡ أداء عالي وسريع

## التقنيات المستخدمة

- React 18
- Framer Motion
- React Icons
- CSS3

## التثبيت والتشغيل

```bash
# تثبيت الحزم
npm install

# تشغيل المشروع في وضع التطوير
npm start

# بناء المشروع للإنتاج
npm run build
```

## البنية

```
portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Hero.js
│   │   ├── About.js
│   │   ├── Experience.js
│   │   ├── Skills.js
│   │   ├── Projects.js
│   │   ├── Education.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## الصور

تأكد من إضافة صورة الملف الشخصي في `public/pic.jpg`

## التخصيص

يمكنك تخصيص الألوان من خلال تعديل متغيرات CSS في `src/index.css`:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  --accent-color: #ec4899;
  /* ... */
}
```

## الرخصة

هذا المشروع مفتوح المصدر ومتاح للاستخدام الشخصي.
