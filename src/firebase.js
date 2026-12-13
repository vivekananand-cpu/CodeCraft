import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";
import { COURSES } from "./data/courses";

// Firebase web config (these values are public identifiers, not secrets).
const firebaseConfig = {
  apiKey: "AIzaSyDmH8rgfmJJJW-oqzjojSkKd9lmHyO188o",
  authDomain: "codecraft-99fdb.firebaseapp.com",
  projectId: "codecraft-99fdb",
  storageBucket: "codecraft-99fdb.firebasestorage.app",
  messagingSenderId: "930718866398",
  appId: "1:930718866398:web:b1685f284dbe65f65e5b4f",
  measurementId: "G-ZQZGG4D22G",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const registrationsRef = collection(db, "registrations");
const coursesRef = collection(db, "courses");

isSupported()
  .then((ok) => ok && getAnalytics(app))
  .catch(() => {});

/**
 * Load courses from the Firestore "courses" collection.
 * Each doc = one course (doc ID is used as the course id if no `id` field).
 * Sorted by numeric `order`; docs with `active: false` are hidden.
 * Falls back to the local COURSES list on error / empty collection.
 */
export async function loadCourses() {
  try {
    const snapshot = await getDocs(coursesRef);
    const list = snapshot.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .filter((c) => c.active !== false)
      .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));

    if (!list.length) {
      console.warn("No courses found in Firestore; using local fallback.");
      return COURSES;
    }
    return list;
  } catch (error) {
    console.error("Error loading courses from Firestore:", error);
    return COURSES;
  }
}

export async function registerStudent(payload) {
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
