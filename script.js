
// Mobile Navigation
function toggleMenu() {
    document.getElementById("navLinks")
        .classList.toggle("active");
}

// Donation Counter
let donationCount = 0;

// Donation Form
document.getElementById("donationForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("donorName").value;
    const phone = document.getElementById("phone").value;
    const food = document.getElementById("foodName").value;
    const type = document.getElementById("foodType").value;
    const quantity = document.getElementById("quantity").value;
    const location = document.getElementById("location").value;

    const foodContainer = document.getElementById("foodContainer");

    const card = document.createElement("div");
    card.className = "food-card";

    card.innerHTML = `
        <div class="food-image">🍱</div>
        <h3>${escapeHTML(food)}</h3>
        <p>Quantity: ${Number(quantity)} People</p>
        <p>Location: ${escapeHTML(location)}</p>
        <p>Type: ${escapeHTML(type)}</p>
        <span class="status">Available</span>
    `;

    foodContainer.prepend(card);

    donationCount++;

    document.getElementById("donationCount").textContent =
        donationCount;

    document.getElementById("message").textContent =
        "Thank you " + name + "! Your donation has been added successfully ❤️";

    this.reset();
});

// Safe text insertion
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// Contact Form
document.getElementById("contactForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    alert("Thank you! Your message has been submitted.");

    this.reset();
});
