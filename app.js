let topBtn = document.getElementById("topBtn");

window.onscroll = function () {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

function scrollTopFn() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}
function openLightbox(src) {
    document.getElementById("lightbox-img").src = src;
    document.getElementById("lightbox").style.display = "flex";
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}
function filterEvents() {
    let keyword = document.getElementById("eventSearch").value.toLowerCase();
    let events = document.querySelectorAll(".event-item");

    events.forEach(e => {
        e.style.display = e.textContent.toLowerCase().includes(keyword) ? "block" : "none";
    });
}
function validateJoinForm() {
    let name = document.getElementById("joinName");
    let email = document.getElementById("joinEmail");

    if (!name.value.trim() || !email.value.trim()) {
        alert("Please fill in the required fields.");
        return false;
    }
    return true;
}
function validateContact() {
    let n = document.getElementById("cName").value.trim();
    let e = document.getElementById("cEmail").value.trim();
    let m = document.getElementById("cMsg").value.trim();

    if (!n || !e || !m) {
        alert("All fields are required.");
        return false;
    }
    return true;
}