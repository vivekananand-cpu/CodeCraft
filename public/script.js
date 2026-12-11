import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-analytics.js";
import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp,
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDmH8rgfmJJJW-oqzjojSkKd9lmHyO188o",
    authDomain: "codecraft-99fdb.firebaseapp.com",
    projectId: "codecraft-99fdb",
    storageBucket: "codecraft-99fdb.firebasestorage.app",
    messagingSenderId: "930718866398",
    appId: "1:930718866398:web:b1685f284dbe65f65e5b4f",
    measurementId: "G-ZQZGG4D22G",
};

// Initialize Firebase & Firestore
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const registrationsRef = collection(db, "registrations");

// HTML elements
const demoForm = document.getElementById("demoForm");
const studentName = document.getElementById("studentName");
const studentEmail = document.getElementById("studentEmail");
const studentPhone = document.getElementById("studentPhone");
const courseSelect = document.getElementById("courseSelect");
const formatSelect = document.getElementById("formatSelect");
const studentGoal = document.getElementById("studentGoal");
const submitDemoBtn = document.getElementById("submitDemoBtn");

const nameErrorEl = document.getElementById("studentNameError");
const emailErrorEl = document.getElementById("studentEmailError");
const phoneErrorEl = document.getElementById("studentPhoneError");
const formErrorBanner = document.getElementById("formErrorBanner");

const formSuccess = document.getElementById("formSuccess");
const confirmName = document.getElementById("confirmName");
const confirmSummary = document.getElementById("confirmSummary");
const confirmMeta = document.getElementById("confirmMeta");
const resetFormBtn = document.getElementById("resetFormBtn");
const toastAlert = document.getElementById("toastAlert");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_ALLOWED_REGEX = /^[+\d\s().-]+$/;

let toastTimer = null;

function showToast(text, isError = false) {
    if (!toastAlert) return;
    clearTimeout(toastTimer);
    toastAlert.textContent = text;
    toastAlert.classList.toggle("error", isError);
    toastAlert.removeAttribute("hidden");

    toastTimer = setTimeout(() => {
        toastAlert.setAttribute("hidden", "");
    }, 4500);
}

function setFieldError(inputEl, errorEl, message) {
    const hasError = Boolean(message);
    inputEl?.classList.toggle("input-error", hasError);
    inputEl?.setAttribute("aria-invalid", String(hasError));
    if (errorEl) errorEl.textContent = message || "";
}

function showFormError(message) {
    if (!formErrorBanner) return;
    if (message) {
        formErrorBanner.textContent = message;
        formErrorBanner.removeAttribute("hidden");
    } else {
        formErrorBanner.textContent = "";
        formErrorBanner.setAttribute("hidden", "");
    }
}

function validateForm() {
    const nameVal = studentName.value.trim();
    const emailVal = studentEmail.value.trim();
    const phoneVal = studentPhone.value.trim();
    const digitsOnly = phoneVal.replace(/\D/g, "");

    let firstInvalid = null;

    if (!nameVal) {
        setFieldError(studentName, nameErrorEl, "Please enter your name.");
        firstInvalid = firstInvalid || studentName;
    } else if (nameVal.length < 2) {
        setFieldError(studentName, nameErrorEl, "Name must be at least 2 characters.");
        firstInvalid = firstInvalid || studentName;
    } else {
        setFieldError(studentName, nameErrorEl, "");
    }

    if (!emailVal) {
        setFieldError(studentEmail, emailErrorEl, "Please enter your email address.");
        firstInvalid = firstInvalid || studentEmail;
    } else if (!EMAIL_REGEX.test(emailVal)) {
        setFieldError(studentEmail, emailErrorEl, "Please enter a valid email (e.g., name@example.com).");
        firstInvalid = firstInvalid || studentEmail;
    } else {
        setFieldError(studentEmail, emailErrorEl, "");
    }

    if (!phoneVal) {
        setFieldError(studentPhone, phoneErrorEl, "Please enter your phone or WhatsApp number.");
        firstInvalid = firstInvalid || studentPhone;
    } else if (!PHONE_ALLOWED_REGEX.test(phoneVal) || digitsOnly.length < 7 || digitsOnly.length > 15) {
        setFieldError(studentPhone, phoneErrorEl, "Please enter a valid phone number (7–15 digits).");
        firstInvalid = firstInvalid || studentPhone;
    } else {
        setFieldError(studentPhone, phoneErrorEl, "");
    }

    if (firstInvalid) {
        firstInvalid.focus();
        return null;
    }

    return {
        name: nameVal,
        email: emailVal,
        phone: phoneVal,
        classId: courseSelect.value.trim(),
        format: formatSelect.value.trim(),
        goal: studentGoal?.value.trim() || "",
    };
}

function resetDemoFormUI() {
    demoForm?.reset();
    setFieldError(studentName, nameErrorEl, "");
    setFieldError(studentEmail, emailErrorEl, "");
    setFieldError(studentPhone, phoneErrorEl, "");
    showFormError("");
}

function showSuccessUI({ name, email, phone, classId, format }, refId) {
    if (confirmName) confirmName.textContent = name;
    if (confirmSummary) {
        confirmSummary.textContent = `Your free 30-minute demo request for "${classId}" (${format}) has been saved. We'll reach out via ${email} or ${phone}.`;
    }
    if (confirmMeta) {
        confirmMeta.textContent = `Reference ID: ${refId}`;
        confirmMeta.removeAttribute("hidden");
    }

    demoForm?.setAttribute("hidden", "");
    formSuccess?.removeAttribute("hidden");
    showToast("✓ Registration successful! Your demo request is booked.");
}

async function registerStudent(payload) {
    const docRef = await addDoc(registrationsRef, {
        studentName: payload.name,
        email: payload.email,
        phone: payload.phone,
        classId: payload.classId,
        preferedFormat: payload.format,
        goal: payload.goal,
        registeredAt: serverTimestamp(),
        status: "pending",
    });
    return docRef.id;
}

// Clear individual field errors as soon as the user types
[
    [studentName, nameErrorEl],
    [studentEmail, emailErrorEl],
    [studentPhone, phoneErrorEl],
].forEach(([inputEl, errorEl]) => {
    inputEl?.addEventListener("input", () => {
        setFieldError(inputEl, errorEl, "");
        showFormError("");
    });
});

demoForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    showFormError("");

    const payload = validateForm();
    if (!payload) {
        showToast("Please fix the highlighted form fields.", true);
        return;
    }

    const originalBtnText = submitDemoBtn.textContent;
    submitDemoBtn.disabled = true;
    submitDemoBtn.textContent = "Submitting Request...";

    try {
        const refId = await registerStudent(payload);
        resetDemoFormUI();
        showSuccessUI(payload, refId);
    } catch (error) {
        console.error("Error adding registration:", error);
        showFormError("Could not submit right now. Please check your connection or Firestore rules and try again.");
        showToast("Submission failed. Please try again.", true);
    } finally {
        submitDemoBtn.disabled = false;
        submitDemoBtn.textContent = originalBtnText;
    }
});

resetFormBtn?.addEventListener("click", () => {
    resetDemoFormUI();
    formSuccess?.setAttribute("hidden", "");
    demoForm?.removeAttribute("hidden");
    studentName?.focus();
});
