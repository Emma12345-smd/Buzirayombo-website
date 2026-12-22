// ===================================
// BUZIRAYOMBO SECONDARY SCHOOL
// JAVASCRIPT FUNCTIONALITY
// ===================================


// GET HTML ELEMENTS
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const contactForm = document.getElementById("contactForm");
const logoutBtn = document.getElementById("logoutBtn");


// STORAGE KEYS
const USERS_KEY = "buzirayombo_users";
const SESSION_KEY = "buzirayombo_session";


// GET REGISTERED USERS
function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}


// SAVE USERS
function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}


// ===================================
// REGISTER FUNCTION
// ===================================

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = registerForm.querySelector(
        'input[type="text"]'
    ).value.trim();

    const email = registerForm.querySelector(
        'input[type="email"]'
    ).value.trim().toLowerCase();

    const password = registerForm.querySelector(
        'input[type="password"]'
    ).value;

    let users = getUsers();

    // CHECK EXISTING EMAIL
    const existingUser = users.find(
        user => user.email === email
    );

    if (existingUser) {
        alert("This email is already registered!");
        return;
    }

    // CREATE NEW USER
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    saveUsers(users);

    alert("Registration successful!");

    registerForm.reset();

});


// ===================================
// LOGIN FUNCTION
// ===================================

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = loginForm.querySelector(
        'input[type="email"]'
    ).value.trim().toLowerCase();

    const password = loginForm.querySelector(
        'input[type="password"]'
    ).value;

    const users = getUsers();

    const user = users.find(
        user =>
            user.email === email &&
            user.password === password
    );

    if (user) {

        localStorage.setItem(
            SESSION_KEY,
            JSON.stringify({
                id: user.id,
                name: user.name,
                email: user.email
            })
        );

        alert("Welcome " + user.name + "!");

        loginForm.reset();

    } else {

        alert("Invalid email or password!");

    }

});


// ===================================
// LOGOUT FUNCTION
// ===================================

logoutBtn.addEventListener("click", function() {

    const session = localStorage.getItem(SESSION_KEY);

    if (!session) {
        alert("You are not logged in!");
        return;
    }

    localStorage.removeItem(SESSION_KEY);

    alert("You have successfully logged out!");

});


// ===================================
// CONTACT FORM
// ===================================

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for contacting Buzirayombo Secondary School!");

    contactForm.reset();

});


// ===================================
// CHECK LOGIN STATUS
// ===================================

function checkLoginStatus() {

    const session = localStorage.getItem(SESSION_KEY);

    if (session) {

        const user = JSON.parse(session);

        console.log("Logged in as: " + user.name);

    } else {

        console.log("No user is currently logged in.");

    }

}

checkLoginStatus();

// THREE LINE MENU
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");
});

// CLOSE MENU AFTER CLICKING A LINK
const navLinks = navMenu.querySelectorAll("a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.classList.remove("active");
    });
});
