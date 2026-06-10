// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBk2fii7WJbvRpwCFzn6gi7E7d4AC4ADT0",
    authDomain: "practiceapp-bf81d.firebaseapp.com",
    projectId: "practiceapp-bf81d",
    storageBucket: "practiceapp-bf81d.firebasestorage.app",
    messagingSenderId: "55351649451",
    appId: "1:55351649451:web:94c0bb9f0850b599d3c3ee",
    measurementId: "G-2ZM40GJYEB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize analytics only if supported (web environment)
let analytics: any;
isSupported().then(supported => {
    if (supported) {
        analytics = getAnalytics(app);
    }
});
