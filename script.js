
// ========================================
// RUTHYESSENTIAL WEBSITE JAVASCRIPT
// FIREBASE AUTHENTICATION + FIRESTORE
// ========================================

// FIREBASE CONFIGURATION
const firebaseConfig = {
  apiKey: "AIzaSyCdBfNMXETcY-b6fLzRfRUfRlfwrnXnAOw",
  authDomain: "ruthyessential.firebaseapp.com",
  projectId: "ruthyessential",
  storageBucket: "ruthyessential.firebasestorage.app",
  messagingSenderId: "994800322278",
  appId: "1:994800322278:web:87fe24daf2ddd6757add27",
  measurementId: "G-0WE92NW1KT"
};

// INITIALIZE FIREBASE
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();

// ========================================
// WEBSITE ELEMENTS
// ========================================

const loginScreen = document.getElementById("loginScreen");
const siteContent = document.getElementById("siteContent");
const loginForm = document.getElementById("loginForm");
const loginFeedback = document.getElementById("loginFeedback");

const signupNameField = document.getElementById("signupNameField");
const signupName = document.getElementById("signupName");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginButton = document.getElementById("loginButton");
const formDescription = document.getElementById("formDescription");
const switchAuth = document.getElementById("switchAuth");
const switchText = document.getElementById("switchText");

let isSignup = false;

// ========================================
// SHOW WEBSITE
// ========================================

function showWebsite(user) {
  loginScreen.hidden = true;
  siteContent.hidden = false;

  const displayName =
    user.displayName || user.email.split("@")[0];

  document.getElementById("welcomeMessage").textContent =
    "Welcome, " + displayName + "!";

  window.scrollTo(0, 0);
}

// ========================================
// SHOW LOGIN
// ========================================

function showLogin() {
  siteContent.hidden = true;
  loginScreen.hidden = false;
}

// ========================================
// FIREBASE ERROR MESSAGES
// ========================================

function getErrorMessage(error) {
  const messages = {
    "auth/email-already-in-use":
      "This email already has an account. Please log in.",

    "auth/invalid-email":
      "Please enter a valid email address.",

    "auth/weak-password":
      "Your password must be at least 6 characters.",

    "auth/user-not-found":
      "No account was found with this email.",

    "auth/wrong-password":
      "Incorrect email or password.",

    "auth/invalid-credential":
      "Incorrect email or password.",

    "auth/too-many-requests":
      "Too many attempts. Please try again later.",

    "auth/network-request-failed":
      "Network error. Please check your internet connection.",

    "permission-denied":
      "Your account was created, but Firestore access was denied. Please check your database security rules.",

    "firestore/permission-denied":
      "Your account was created, but Firestore access was denied. Please check your database security rules."
  };

  return messages[error.code] ||
    "Something went wrong. Please try again.";
}

// ========================================
// SWITCH LOGIN AND SIGN-UP
// ========================================

switchAuth.addEventListener("click", function () {
  isSignup = !isSignup;

  signupNameField.hidden = !isSignup;
  signupName.required = isSignup;

  loginButton.textContent =
    isSignup ? "Create Account" : "Login";

  formDescription.textContent = isSignup
    ? "Create your Ruthyessential account."
    : "Welcome! Please log in to continue.";

  switchText.textContent = isSignup
    ? "Already have an account?"
    : "Don't have an account?";

  switchAuth.textContent =
    isSignup ? "Login" : "Create Account";

  loginFeedback.textContent = "";
});

// ========================================
// FIREBASE LOGIN AND REGISTRATION
// ========================================

loginForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const email = loginEmail.value.trim().toLowerCase();
  const password = loginPassword.value;

  loginButton.disabled = true;
  loginFeedback.textContent = "Please wait...";

  try {
    if (isSignup) {
      const name = signupName.value.trim();

      if (!name) {
        loginFeedback.textContent = "Please enter your name.";
        return;
      }

      // CREATE FIREBASE AUTH ACCOUNT
      const result = await auth.createUserWithEmailAndPassword(
        email,
        password
      );

      // SAVE CUSTOMER NAME TO AUTH PROFILE
      await result.user.updateProfile({
        displayName: name
      });

      // SAVE CUSTOMER DETAILS TO FIRESTORE
      await db.collection("users").doc(result.user.uid).set({
        name: name,
        email: email,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });

      loginFeedback.textContent =
        "Account created and customer details saved successfully!";

    } else {

      // LOGIN EXISTING USER
      await auth.signInWithEmailAndPassword(
        email,
        password
      );
    }

    loginForm.reset();

  } catch (error) {

    console.error("Firebase error:", error);
    loginFeedback.textContent = getErrorMessage(error);

  } finally {

    loginButton.disabled = false;
  }
});

// ========================================
// KEEP USER LOGGED IN
// ========================================

auth.onAuthStateChanged(function (user) {
  if (user) {
    showWebsite(user);
  } else {
    showLogin();
  }
});

// ========================================
// LOGOUT
// ========================================

document.getElementById("logoutButton")
  .addEventListener("click", async function () {

    try {
      await auth.signOut();

      loginForm.reset();
      loginFeedback.textContent = "";

      isSignup = false;

      signupNameField.hidden = true;
      signupName.required = false;

      loginButton.textContent = "Login";

      formDescription.textContent =
        "Welcome! Please log in to continue.";

      switchText.textContent = "Don't have an account?";
      switchAuth.textContent = "Create Account";

    } catch (error) {

      alert(getErrorMessage(error));
    }
  });

// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function () {
  navigation.classList.toggle("active");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", function () {
    navigation.classList.remove("active");
  });
});

// ========================================
// COPYRIGHT YEAR
// ========================================

document.getElementById("year").textContent =
  new Date().getFullYear();

// ========================================
// CONTACT FORM - WHATSAPP
// ========================================

document.getElementById("contactForm")
  .addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    const whatsappMessage =
      "Hello Ruthyessential!\n\n" +
      "Name: " + name + "\n" +
      "Email: " + email + "\n" +
      "Message: " + message;

    const whatsappURL =
      "https://wa.me/2348035853344?text=" +
      encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");
  });
