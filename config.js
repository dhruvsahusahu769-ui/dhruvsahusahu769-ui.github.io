// Paste your Firebase web app config here (Firebase console > Project settings > Your apps > Web app).
// These values are not secret. Keep the names exactly as they are.
window.BR_FIREBASE={
  apiKey:"YOUR_API_KEY",
  authDomain:"YOUR_PROJECT_ID.firebaseapp.com",
  projectId:"YOUR_PROJECT_ID",
  appId:"YOUR_APP_ID"
};

// Visitor counter (optional). Sign up free at goatcounter.com, then put your site code here, e.g. "myrainradar".
// Leave it empty to switch counting off.
window.BR_STATS={goatcounter:""};

// Contact and Discuss section. Fill what you want to show, leave the rest empty.
// whatsapp: number with country code (digits only is fine). telegram / instagram: username without @.
// community: up to 5 group or channel links. Each link must start with https://
window.BR_CONTACT={
  email:"",
  whatsapp:"",
  phone:"",
  telegram:"",
  instagram:"",
  community:[
    // {name:"WhatsApp group", url:"https://chat.whatsapp.com/XXXX"},
    // {name:"Telegram group", url:"https://t.me/XXXX"}
  ]
};

// The public https link of your app. Used by "Share this app" (WhatsApp, Telegram, Instagram and more).
window.BR_APP={url:""};
