// eslint-disable-next-line no-undef
importScripts(
  "https://www.gstatic.com/firebasejs/11.3.1/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/11.3.1/firebase-messaging-compat.js"
);


//----- zed config for development =================
const firebaseConfig = {
  apiKey: "AIzaSyB30puIk8mi2DeXzOkjZDodikm66-fOlfs",
  authDomain: "nice-house-of-plastics-82785.firebaseapp.com",
  projectId: "nice-house-of-plastics-82785",
  storageBucket: "nice-house-of-plastics-82785.firebasestorage.app",
  messagingSenderId: "565538252095",
  appId: "1:565538252095:web:337cd20fa72241a6679f8a",
  measurementId: "G-HLY66T0DZQ"
};

// eslint-disable-next-line no-undef
firebase.initializeApp(firebaseConfig);
// eslint-disable-next-line no-undef
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log(
    "[firebase-messaging-sw.js] Received background message ",
    payload
  );
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: "./logo.png"
  };

  // // by default if the payload comes with notification key inside firebase will trigger
  // // windows notification automatically but if so u have to remove self.registration
  // // to prevent double or twice notifications
  // // for more info read here
  // // https://stackoverflow.com/questions/66697332/firebase-web-push-notifications-is-triggered-twice-when-using-onbackgroundmessag

  // self.registration.showNotification(notificationTitle, notificationOptions);
});
