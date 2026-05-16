// SIGNUP FUNCTION
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const user = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            password: document.getElementById("password").value,
            dob: document.getElementById("dob").value
        };

        localStorage.setItem("user", JSON.stringify(user));
        alert("Account created successfully!");
        window.location.href = "login.html";
    });
}


// LOGIN FUNCTION
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const savedUser = JSON.parse(localStorage.getItem("user"));
        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        if (savedUser && email === savedUser.email && password === savedUser.password) {
            alert("Login successful!");
            localStorage.setItem("loggedIn", "true");
            window.location.href = "profile.html";
        } else {
            alert("Incorrect email or password.");
        }
    });
}


// PROFILE PAGE DISPLAY
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profileDOB = document.getElementById("profileDOB");

if (profileName && profileEmail && profileDOB) {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("You must log in first.");
        window.location.href = "login.html";
    } else {
        profileName.textContent = user.name;
        profileEmail.textContent = user.email;
        profileDOB.textContent = user.dob;
    }
}


// LOGOUT BUTTON
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function() {
        localStorage.removeItem("loggedIn");
        alert("Logged out successfully.");
        window.location.href = "login.html";
    });
}


// EVENTS PAGE - Dynamic Rendering
const eventsContainer = document.getElementById("eventsContainer");

if (eventsContainer) {
    const events = [
        {
            title: "Workshop: Build Your Skills",
            date: "April 20, 2026",
            description: "A hands-on workshop to improve your technical and soft skills."
        },
        {
            title: "Career Fair 2026",
            date: "May 1, 2026",
            description: "Meet top employers and explore job opportunities."
        },
        {
            title: "Student Club Fair 2026",
            date: "May 12, 2026",
            description: "Explore all university clubs and join the ones you love."
        }
    ];

    events.forEach(event => {
        const card = document.createElement("div");
        card.classList.add("event-card");

        card.innerHTML = `
            <h3>${event.title}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button>View Details</button>
        `;

        eventsContainer.appendChild(card);
    });
}

// INTERNSHIPS PAGE - Dynamic Rendering
const internshipsContainer = document.getElementById("internshipsContainer");

if (internshipsContainer) {
    const internships = [
        {
            title: "Marketing Intern",
            company: "Aramco",
            duration: "3 months",
            description: "Assist in social media campaigns and content creation."
        },
        {
            title: "Software Development Intern",
            company: "Aramco",
            duration: "6 months",
            description: "Work with the development team on real-world projects."
        },
        {
            title: "HR Assistant Intern",
            company: "Aramco",
            duration: "2 months",
            description: "Support HR operations, recruitment, and employee engagement."
        }
    ];

    internships.forEach(intern => {
        const card = document.createElement("div");
        card.classList.add("internship-card");


            card.innerHTML = `
    <div class="internship-card-content">
        <div class="internship-text">
            <h3>${intern.title}</h3>
            <p><strong>Company:</strong> ${intern.company}</p>
            <p><strong>Duration:</strong> ${intern.duration}</p>
            <p>${intern.description}</p>
            <button>Apply</button>
        </div>

        <img src="assets/aramco.png" alt="Aramco Logo" class="internship-logo">
    </div>
`;



        internshipsContainer.appendChild(card);
    });
}

// RESOURCES PAGE - Dynamic Rendering
const resourcesContainer = document.getElementById("resourcesContainer");

if (resourcesContainer) {
    const resources = [
        {
            title: "Time Management Guide",
            description: "Learn how to manage your study schedule effectively.",
            link: "https://www.mindtools.com/pages/article/newHTE_00.htm"
        },
        {
            title: "Study Skills Handbook",
            description: "Improve your note-taking, reading, and exam preparation skills.",
            link: "https://www.skillsyouneed.com/learn/study-skills.html"
        },
        {
            title: "Free Online Courses",
            description: "Explore free courses to boost your academic and career skills.",
            link: "https://www.coursera.org"
        }
    ];

    resources.forEach(resource => {
        const card = document.createElement("div");
        card.classList.add("resource-card");

        card.innerHTML = `
            <h3>${resource.title}</h3>
            <p>${resource.description}</p>
            <a href="${resource.link}" target="_blank">Open Resource</a>
        `;

        resourcesContainer.appendChild(card);
    });
}

// BOOKING PAGE - Save Appointment
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const booking = {
            name: document.getElementById("studentName").value,
            email: document.getElementById("studentEmail").value,
            date: document.getElementById("appointmentDate").value,
            time: document.getElementById("appointmentTime").value,
            advisor: document.getElementById("advisor").value
        };

        // Save booking in localStorage
        localStorage.setItem("booking", JSON.stringify(booking));

        alert("Appointment booked successfully!");
        window.location.href = "profile.html";
    });
}
