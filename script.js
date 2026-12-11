import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-analytics.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDmH8rgfmJJJW-oqzjojSkKd9lmHyO188o",
    authDomain: "codecraft-99fdb.firebaseapp.com",
    projectId: "codecraft-99fdb",
    storageBucket: "codecraft-99fdb.firebasestorage.app",
    messagingSenderId: "930718866398",
    appId: "1:930718866398:web:b1685f284dbe65f65e5b4f",
    measurementId: "G-ZQZGG4D22G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// 3. Collection reference
const registrations = collection(db, "registrations");

// 4. HTML elements
const demoForm = document.getElementById("demoForm");
const userId = document.getElementById("userId");
const studentName = document.getElementById("studentName");
const studentEmail = document.getElementById("studentEmail");
const studentPhone = document.getElementById("studentPhone");

const courseSelect = document.getElementById('courseSelect')

// Display status messages
function showMessage(text) {
    message.textContent = text;
}

// 5. INSERT AND UPDATE DATA
demoForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = studentName.value.trim();
    const email = studentEmail.value.trim();
    const classId = courseSelect.value.trim();
    registerStudent(name, email, classId)

});

async function registerStudent(studentName, email, classId) {
    try {
        // addDoc auto-generates a unique Document ID in the 'registrations' collection
        const docRef = await addDoc(collection(db, "registrations"), {
            studentName: studentName,
            email: email,
            classId: classId,
            bookingDate: new Date(bookingDateString), // Date of the no-cost trial class
            registeredAt: serverTimestamp(),          // Secure, server-generated timestamp
            status: "pending"                         // Default status
        });

        console.log("Registration successful! Document ID:", docRef.id);
        return docRef.id;
    } catch (error) {
        console.error("Error adding registration: ", error);
        throw error;
    }
}

// 6. FETCH AND DISPLAY DATA
async function fetchUsers() {
    userTable.replaceChildren();

    try {
        const snapshot = await getDocs(usersCollection);

        if (snapshot.empty) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 3;
            cell.textContent = "No users found.";

            row.appendChild(cell);
            userTable.appendChild(row);
            return;
        }

        snapshot.forEach((documentSnapshot) => {
            const data = documentSnapshot.data();
            const id = documentSnapshot.id;

            const row = document.createElement("tr");

            const nameCell = document.createElement("td");
            nameCell.textContent = data.name || "";

            const emailCell = document.createElement("td");
            emailCell.textContent = data.email || "";

            const actionCell = document.createElement("td");

            // Edit button
            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.className = "edit-btn";

            editButton.addEventListener("click", () => {
                editUser(id, data);
            });

            // Delete button
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", () => {
                deleteUser(id);
            });

            actionCell.append(editButton, deleteButton);

            row.append(nameCell, emailCell, actionCell);
            userTable.appendChild(row);
        });

    } catch (error) {
        console.error("Fetch error:", error);
        showMessage("Unable to fetch users: " + error.message);
    }
}

// 7. EDIT DATA
function editUser(id, data) {
    userId.value = id;
    nameInput.value = data.name || "";
    emailInput.value = data.email || "";

    saveBtn.textContent = "Update User";
    cancelBtn.hidden = false;

    nameInput.focus();
}

// 8. DELETE DATA
async function deleteUser(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this user?"
    );

    if (!confirmed) return;

    try {
        await deleteDoc(doc(db, "users", id));

        showMessage("User deleted successfully!");

        await fetchUsers();

    } catch (error) {
        console.error("Delete error:", error);
        showMessage("Delete failed: " + error.message);
    }
}

// 9. RESET FORM
function resetForm() {
    userForm.reset();

    userId.value = "";
    saveBtn.textContent = "Add User";
    cancelBtn.hidden = true;
}

cancelBtn.addEventListener("click", resetForm);

// 10. Load records when website opens
fetchUsers();
