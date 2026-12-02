
function openLogin() {
    document.getElementById("loginPopup").style.display = "flex";
}

function closeLogin() {
    document.getElementById("loginPopup").style.display = "none";
}

function loginUser() {
    window.location.href = "dashboard.html";
    return false;
}

function showRegister() {
    document.getElementById("loginPopup").style.display = "none";
    document.getElementById("registerPopup").style.display = "flex";
}

function closeRegister() {
    document.getElementById("registerPopup").style.display = "none";
}

function showLogin() {
    document.getElementById("registerPopup").style.display = "none";
    document.getElementById("loginPopup").style.display = "flex";
}
function logoutUser() {
    window.location.href = "home.html";
}


function registerUser(event) {

    event.preventDefault();

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let phone = document.getElementById("regPhone").value;

    let password = document.getElementById("regPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return false;
    }

    let user = {
        name: name,
        email: email,
        phone: phone
    };

    localStorage.setItem("pawhomeUser", JSON.stringify(user));

    alert("Registration successful!");

    window.location.assign("home.html#login");

    return false;
}

function sendMessage() {
    document.getElementById("successMessage").innerHTML =
        "Thank you for contacting PawHome! Your message has been received. 💜";

    return false;
}


// Pet Information

let pets = {
    buddy: {
        name: "Buddy",
        image: "images/pic1.jpg",
        breed: "Golden Retriever",
        age: "3 Months",
        gender: "Male",
        health: "Vaccinated",
        status: "Available",
        description: "Buddy is a friendly and playful puppy. He loves playing and spending time with people."
    },

    coco: {
            name: "Coco",
            image: "images/pic2.jpg",
            breed: "Beagle",
            age: "4 Months",
            gender: "Female",
            health: "Vaccinated",
            status: "Available",
            description: "Coco is an energetic and friendly puppy who loves playing outdoors."
        },

    charlie: {
        name: "Charlie",
        image: "images/pic3.jpg",
        breed: "Pomeranian",
        age: "3 Months",
        gender: "Male",
        health: "Vaccinated",
        status: "Available",
        description: "Charlie is a small and playful puppy with a cheerful personality."
        },

     max: {
        name: "Max",
        image: "images/pic4.jpg",
        breed: "Labrador",
        age: "5 Months",
        gender: "Male",
        health: "Vaccinated",
        status: "Available",
        description: "Max is a loving and intelligent puppy who enjoys being around people."
        }, 

    milo: {
        name: "Milo",
        image: "images/pic5.jpg",
        breed: "Persian Cat",
        age: "2 Months",
        gender: "Male",
        health: "Healthy",
        status: "Available",
        description: "Milo is a cute and gentle kitten who loves cuddles and peaceful surroundings."
    },

    luna: {
        name: "Luna",
        image: "images/pic6.jpg",
        breed: "Domestic Cat",
        age: "3 Months",
        gender: "Female",
        health: "Healthy",
        status: "Available",
        description: "Luna is a sweet little cat who enjoys relaxing and playing with toys."
    },  

    snowy: {
        name: "Snowy",
        image: "images/pic7.jpg",
        breed: "Holland Lop Rabbit",
        age: "2 Months",
        gender: "Female",
        health: "Healthy",
        status: "Available",
        description: "A soft and adorable bunny who enjoys gentle attention and fresh vegetables."
    },

    kiwi: {
        name: "Kiwi",
        image: "images/pic8.jpg",
        breed: "Budgerigar Parrot",
        age: "5 Months",
        gender: "Male",
        health: "Healthy",
        status: "Available",
        description: "A cheerful little bird who loves chirping and interacting with people."
    }
};


// Display Selected Pet

let selectedPet = "";

function loadPetDetails() {

    let petId = localStorage.getItem("selectedPet");

    let pet = pets[petId];

    if (!pet) {
    document.getElementById("petName").innerText = "Pet not found";
    document.getElementById("petDescription").innerText =
        "Please go back to the dashboard and select a pet.";
    return;
}
    selectedPet = pet.name;

    document.getElementById("petImage").src = pet.image;
    document.getElementById("petName").innerText = pet.name;
    document.getElementById("petBreed").innerText = pet.breed;
    document.getElementById("petAge").innerText = pet.age;
    document.getElementById("petGender").innerText = pet.gender;
    document.getElementById("petHealth").innerText = pet.health;
    document.getElementById("petStatus").innerText = pet.status;
    document.getElementById("petDescription").innerText = pet.description;
}


// Adoption Popup

function openAdoption() {
    document.getElementById("adoptionPopup").style.display = "flex";
}

function closeAdoption() {
    document.getElementById("adoptionPopup").style.display = "none";
}


// Confirm Adoption

function confirmAdoption() {

    document.getElementById("adoptionPopup").style.display = "none";

    document.getElementById("successText").innerText =
        "Thank you for choosing " + selectedPet +
        "! Your adoption request has been submitted. We will contact you soon.";

    document.getElementById("successPopup").style.display = "flex";

    return false;
}


// Close Success Message

function closeSuccess() {
    document.getElementById("successPopup").style.display = "none";
}


// Load Pet Details When Page Opens

if (document.getElementById("petName")) {
    loadPetDetails();
}
function showPet(petId) {
    localStorage.setItem("selectedPet", petId);
    window.location.href = "view-detail.html";
}

function loadProfile() {

    let user = JSON.parse(localStorage.getItem("pawhomeUser"));

    if (!user) {
        alert("Please register first to view your profile.");
        window.location.href = "home.html";
        return;
    }

    document.getElementById("profileName").value = user.name;
    document.getElementById("profileEmail").value = user.email;
    document.getElementById("profilePhone").value = user.phone;
}


function updateProfile() {

    let user = {
        name: document.getElementById("profileName").value,
        email: document.getElementById("profileEmail").value,
        phone: document.getElementById("profilePhone").value
    };

    localStorage.setItem("pawhomeUser", JSON.stringify(user));

    alert("Your profile has been updated successfully!");

    return false;
}
window.addEventListener("load", function() {

    if (window.location.hash === "#login") {
        document.getElementById("registerPopup").style.display = "none";
        document.getElementById("loginPopup").style.display = "flex";
    }

});
