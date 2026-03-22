function toggleMenu() {
    var nav = document.getElementById("nav");
    if (nav.style.display === "flex") {
        nav.style.display = "none";
    } else {
        nav.style.display = "flex";
    }
}

function showMessage() {
    alert("Welcome to UrbanX Brand 🔥");
}

function submitForm() {
    alert("Message Sent Successfully ✅");
    return false;
}