function showProduct(name, price) {
    document.getElementById("popup").style.display = "block";
    document.getElementById("pname").innerText = name;
    document.getElementById("pprice").innerText = price;
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

function addToCart() {
    alert("Added to Cart 🛒");
}