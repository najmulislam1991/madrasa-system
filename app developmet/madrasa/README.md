# মাদরাসা ভর্তি ব্যবস্থাপনা সিস্টেম
## জামিয়া হাসানিয়া কওমিয়া ও এতিমখানা

---

## 📁 প্রজেক্ট স্ট্রাকচার

```
madrasa/
├── backend/
│   ├── controllers/
│   │   ├── studentController.js
│   │   ├── exportController.js
│   │   └── settingsController.js
│   ├── models/
│   │   ├── Student.js
│   │   └── Settings.js
│   ├── routes/
│   │   ├── students.js
│   │   ├── export.js
│   │   └── settings.js
│   ├── uploads/           (auto-created)
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Layout.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── SplashScreen.jsx
    │   │   └── MasjidLogo.jsx
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   ├── Admission.jsx
    │   │   ├── Students.jsx
    │   │   ├── Reports.jsx
    │   │   ├── Settings.jsx
    │   │   └── About.jsx
    │   ├── services/
    │   │   ├── api.js
    │   │   └── constants.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## ⚙️ লোকাল সেটআপ (কম্পিউটারে চালানো)

### প্রয়োজনীয় সফটওয়্যার
- Node.js v18+ (https://nodejs.org)
- MongoDB Community (https://www.mongodb.com/try/download/community)
- Git

### ধাপ ১: MongoDB চালু করুন
```bash
# Windows
net start MongoDB

# Mac/Linux
sudo systemctl start mongod
# অথবা
mongod --dbpath /data/db
```

### ধাপ ২: Backend চালু করুন
```bash
cd madrasa/backend
npm install

# .env ফাইল তৈরি করুন
cp .env.example .env
# .env ফাইলে:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/madrasa

npm run dev
# সার্ভার চলবে: http://localhost:5000
```

### ধাপ ৩: Frontend চালু করুন
```bash
cd madrasa/frontend
npm install
npm run dev
# অ্যাপ চলবে: http://localhost:5173
```

---

## 🌐 ফ্রি অনলাইন ডিপ্লয়

### Backend → Render.com

1. https://render.com এ অ্যাকাউন্ট তৈরি করুন
2. "New Web Service" ক্লিক করুন
3. GitHub রিপো কানেক্ট করুন
4. সেটিংস:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
5. Environment Variables যোগ করুন:
   - `MONGODB_URI` = MongoDB Atlas connection string
   - `PORT` = 5000

### MongoDB → MongoDB Atlas (ফ্রি)

1. https://www.mongodb.com/cloud/atlas এ অ্যাকাউন্ট তৈরি করুন
2. ফ্রি M0 ক্লাস্টার তৈরি করুন
3. Connection string কপি করুন
4. Render এর `MONGODB_URI` এ পেস্ট করুন

### Frontend → Vercel.com

1. https://vercel.com এ অ্যাকাউন্ট তৈরি করুন
2. GitHub রিপো ইম্পোর্ট করুন
3. সেটিংস:
   - **Root Directory:** `frontend`
   - **Framework:** Vite
4. Environment Variables:
   - `VITE_API_URL` = https://your-backend.onrender.com/api

---

## 📱 ফিচার সমূহ

✅ স্প্ল্যাশ স্ক্রিন (৩ সেকেন্ড)  
✅ হোম ড্যাশবোর্ড (পরিসংখ্যান কার্ড)  
✅ নতুন ছাত্র ভর্তি ফর্ম (ছবি সহ)  
✅ ছাত্র ম্যানেজমেন্ট (দেখুন / সম্পাদনা / মুছুন)  
✅ ফিল্টার ও সার্চ  
✅ Excel (.xlsx) রিপোর্ট ডাউনলোড  
✅ Word (.docx) রিপোর্ট ডাউনলোড  
✅ সেটিংস পেজ  
✅ আমাদের সম্পর্কে পেজ  
✅ মোবাইল রেসপন্সিভ ডিজাইন  
✅ বাংলা ভাষা সম্পূর্ণ  

---

## 🔌 API এন্ডপয়েন্ট

| Method | URL | বিবরণ |
|--------|-----|--------|
| GET | /api/students | সকল ছাত্র |
| GET | /api/students/stats | পরিসংখ্যান |
| GET | /api/students/:id | একজন ছাত্র |
| POST | /api/students | নতুন ছাত্র |
| PUT | /api/students/:id | আপডেট |
| DELETE | /api/students/:id | মুছুন |
| GET | /api/export/excel | Excel ডাউনলোড |
| GET | /api/export/word | Word ডাউনলোড |
| GET | /api/settings | সেটিংস দেখুন |
| PUT | /api/settings | সেটিংস আপডেট |
