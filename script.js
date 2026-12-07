
// =====================================
// FOODSHARE - COMPLETE JAVASCRIPT
// =====================================


// 1. MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});


// =====================================



// =====================================


// =====================================
// 6. FOOD DONATION FORM
// =====================================

const donationForm =
    document.getElementById("donationForm");

const foodContainer =
    document.getElementById("foodContainer");


donationForm.addEventListener("submit", async function(e) {

    e.preventDefault();


    // GET FORM DATA

    const donor = document.getElementById("donorName").value.trim();

    const food = document.getElementById("foodName").value.trim();

    const quantity = document.getElementById("quantity").value;

    const location = document.getElementById("location").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const expiry = document.getElementById("expiry").value;

    const description =
        document.getElementById("description").value.trim();


    // VALIDATION

    if (
        !donor ||
        !food ||
        !location ||
        !phone ||
        Number(quantity) <= 0 ||
        !expiry
    ) {

        alert("Please fill all required fields correctly.");

        return;

    }


    if (new Date(expiry) <= new Date()) {

        alert("Please select a future expiry date.");

        return;

    }


    // CREATE FOOD CARD

    const card = document.createElement("div");

    card.className = "food-card";


    // FOOD IMAGE

    const image = document.createElement("img");

    image.src =
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700";

    image.alt = "Donated food";


    // FOOD INFORMATION

    const info = document.createElement("div");

    info.className = "food-info";


    const title = document.createElement("h3");

    title.textContent = food;

    info.appendChild(title);


    // FOOD DETAILS

    const details = [

        "Donor: " + donor,

        "Quantity: " + quantity + " meals",

        "Location: " + location,

        "Contact: " + phone,

        "Available Until: " +
        new Date(expiry).toLocaleString(),

        "Description: " + description

    ];


    details.forEach(detail => {

        const p = document.createElement("p");

        p.textContent = detail;

        info.appendChild(p);

    });


    // AVAILABILITY STATUS

    const tag = document.createElement("span");

    tag.className = "available-tag";

    tag.textContent = "Available";

    info.appendChild(tag);


    // ADD CARD TO WEBSITE

    card.appendChild(image);

    card.appendChild(info);

    foodContainer.prepend(card);


    // =================================
    // 7. DONATION SUCCESS NOTIFICATION
    // =================================

    alert(
        "Congratulations! Your food donation has been placed successfully!"
    );


    // BROWSER NOTIFICATION

    if (settings.donationUpdates) {

        if (
            "Notification" in window &&
            Notification.permission === "granted"
        ) {

            showNotification(

                "FoodShare - Donation Successful!",

                "Your donation of " + food +
                " (" + quantity +
                " meals) has been successfully submitted. Thank you for helping others!"

            );

        }

    }


    // NEW FOOD NOTIFICATION

    if (settings.newFood) {

        if (
            "Notification" in window &&
            Notification.permission === "granted"
        ) {

            showNotification(

                "New Food Available!",

                food + " has been added to FoodShare."

            );

        }

    }


    // RESET DONATION FORM

    donationForm.reset();

});


// =====================================

// =====================================
// CONTACT FORM - WHATSAPP & GMAIL
// =====================================

// IMPORTANT: Replace these with your real details

const FOODSHARE_WHATSAPP = "919719332008";
const FOODSHARE_EMAIL = "your-krishnapanwar221@gmail.com";

const contactForm = document.getElementById("contactForm");

const whatsappBtn = document.getElementById("whatsappBtn");
const gmailBtn = document.getElementById("gmailBtn");

const contactStatus = document.getElementById("contactStatus");


// GET CONTACT FORM DATA

function getContactData() {

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return null;
    }

    return {
        name: document.getElementById("contactName").value.trim(),
        email: document.getElementById("contactEmail").value.trim(),
        phone: document.getElementById("contactPhone").value.trim(),
        subject: document.getElementById("contactSubject").value.trim(),
        message: document.getElementById("contactMessage").value.trim()
    };

}


// SEND MESSAGE THROUGH WHATSAPP

whatsappBtn.addEventListener("click", function() {

    const data = getContactData();

    if (!data) return;

    const message =
`Hello FoodShare!

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Subject: ${data.subject}

Message:
${data.message}

Thank you!`;

    const whatsappURL =
        "https://wa.me/" +
        FOODSHARE_WHATSAPP +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

    contactStatus.textContent =
        "WhatsApp opened. Please press Send to deliver your message.";

});


// SEND MESSAGE THROUGH GMAIL

gmailBtn.addEventListener("click", function() {

    const data = getContactData();

    if (!data) return;

    const subject = encodeURIComponent(data.subject);

    const body = encodeURIComponent(
`Hello FoodShare Team,

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}

Message:
${data.message}

Thank you!`
    );

    const gmailURL =
        "https://mail.google.com/mail/?view=cm&fs=1&to=" +
        encodeURIComponent(FOODSHARE_EMAIL) +
        "&su=" + subject +
        "&body=" + body;

    window.open(gmailURL, "_blank");

    contactStatus.textContent =
        "Gmail opened. Please press Send to deliver your message.";

});



// =====================================
// 9. WELCOME MESSAGE IN CONSOLE
// =====================================

console.log(
    "FoodShare Website JavaScript Loaded Successfully!"
);
