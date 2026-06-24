// ============================================================
// FIREBASE CONFIGURATION - HomeSer
// THAY THẾ CÁC GIÁ TRỊ DƯỚI ĐÂY BẰNG CONFIG FIREBASE CỦA BẠN
// ============================================================

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firebase Services
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

// ============================================================
// GOOGLE MAPS API KEY
// THAY THẾ BẰNG GOOGLE MAPS API KEY CỦA BẠN
// ============================================================
const GOOGLE_MAPS_API_KEY = "YOUR_GOOGLE_MAPS_API_KEY";

// ============================================================
// ADMIN EMAIL - Tài khoản admin
// ============================================================
const ADMIN_EMAIL = "admin@homeser.vn";