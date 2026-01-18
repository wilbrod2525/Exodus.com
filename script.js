// ADMIN LOGIN //
document.addEventListener("DOMContentLoaded", () => {
const ADMIN_USERNANE = "admin"; // change to your desired username
const ADMIN_PASSWORD = "1234"; // change to a secure password
const loginSection = document.getElementById("adminLoginSection");
const adminPanel = document.getElementById("adminPanel");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const loginStatus = document.getElementById("loginStatus");
if
(localStorage.getItem("admin LoggedIn") === "true") {adminPanel();}
loginBtn.addEventListener("click", () => {
    const user =
    document.getElementById("adminUser").value;
    const pass = 
    document.getElementsById("adminPass").value;
    if (user === 
        ADMIN_USERNANE && pass === ADMIN_PASSWORD) {
            localStorage.setItem("adminLogIn", "true");
            adminPanel();
        } else {loginStatus.textContent = "Invalid credentials❌";
            loginStatus.style.color = "red";}
});
logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("adminLoggedIn");
    adminPanel.style.display = "none";
    loginSection.style.display = "block";
});
function adminPanel() {
    loginSection.style.display = "none";
    adminPanel.style.display = "block";
}
const directorImg = document.getElementById("#director img");
const uploadDirectorInput = document.getElementById("uploadDirector");
const uploadDirectorBtn = document.getElementById("uploadDirectorBtn");
uploadDirectorBtn.addEventListener("click", async () => {
    const file =
    uploadDirectorInput.files[0];
    if (!file) return
    alert("select a director image");
    const storageRef = ref(storage, 'director/director.jpg');
    await
    uploadBytes(storageRef, file);
    const url = await
    getDownloadURL(storageRef);
    // update image on the page instantly
    directorImg.src = url;
    alert("Director image updated✅");
});
});
//IMAGE GALLERY + ADMIN UPLOAD (Firebase)
import { ref, uploadBytes, getDownloadURL }
from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";
import { collection, addDoc, getDocs }
from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
const uploadInput = document.getElementById("uploadImage");
const uploadBtn = document.getElementById("uploadBtn");
const gallery = document.getElementById("publicGallery");
// Upload image to firebase
uploadBtn.addEventListener("click",async () => {
    const file =
    uploadInput.files[0];
    if (!file) return
    alert("select an image");
    const storageRef = ref(storage, 'gallery/$ {file.name}');
    await
    uploadBytes(storageRef,file);
    const url = await
    getDownloadURL(storageRef);
    await
    addDoc(collection(db, "gallery"), {
        imageUrl: url,
        createAt: Date.now() });
        alert("Upload successful✅");
        loadGallery();
});
//load gallery for visitors
async function loadGallery() {
    gallery.innerHTML = "";
    const querySnapshot = await getDocs(collection(db, "gallery"));
    querySnapshot.forEach(doc => {
        const img = document.createElement("img");
        img.src = 
        doc.data().imageUrl;
        img.classList.add("gallery-img");
        gallery.appendChild(img); 
    });
    attachLightbox(); //reattach lightbox clickevents
}
loadGallery();
// LIGHTBOX FOR GALLERY
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
function attachLightbox() {
    const images = document.getElementById("gallery-img");
    images.forEach(img => {
        img.addEventListener("click", () => {
            lightbox.style.display = "flex";
            lightboxImg.src = img.src;
        });
    });
}
lightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
});
//VIDEO AUTO PLAY/ PAUSE
const videos = document.getElementById("school-video");
const observer = neww 
IntersectionObserver(entries => {
    entries.forEach(entry => {
        if
        (entry.isIntersecting) {
            entry.target.play();} else{
                entry.target.pause();
            }
    });
}, {threshold: 0.6});
videos.forEach(video => observer.observe(video));
//CONTACT FROM VALIDATION
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const message = document.getElementById("message").value.trim()
    if (!name || !message) { status.textContent = "Please fill all fields❌"; status.style.color = "red";
        return;
    }
    status.textContent = "Message sent successfully✅";
    status.style.color = "green";
    form.reset();
});
//DONATION BUTTONS
document.getElementById("donateBank").addEventListener("click", () => {
    alert("Bank Transfer Details:\nBank: Centenary Bank\nAccount Name: Adrine Arinaitwe\nAccount Number: 3205194551");
});
document.getElementById("donateMobile").addEventListener("click", () => {
    alert("Mobile Money Details:\nProvider: MTN\nNumber: +256782418308");
});