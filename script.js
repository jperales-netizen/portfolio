const themeButton = document.querySelector("#theme-toggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

if (themeButton) {
    themeButton.textContent =
        document.body.classList.contains("dark-mode")
        ? "Light Mode" : "Dark Mode";

    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");

        themeButton.textContent = isDark
            ? "Light Mode" : "Dark Mode";

        localStorage.setItem("theme", isDark ? "dark" : "light");
    });
}
const form = document.getElementById("contact-form");

if (form) {
const fields = ["name", "email", "subject", "message"];

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let firstInvalid = null;

    fields.forEach(function(id) {
        const field = document.getElementById(id);
        const error = document.getElementById(id + "-error");

        field.setCustomValidity("");

        if (!field.value.trim()) {
            error.textContent = "This field is required.";
        } else if (!field.checkValidity()) {
            error.textContent = "Please enter a valid value.";
        } else {
            error.textContent = "";
        }

        const invalid = error.textContent !== "";
        field.setAttribute("aria-invalid", String(invalid));

        if (invalid && !firstInvalid) {
            firstInvalid = field;
        }
    });

    if (firstInvalid) {
        firstInvalid.focus();
    } else {
        document.getElementById("form-status").textContent =
            "Form validated successfully. Message not sent.";
    }
});
fields.forEach(function(id) {
    const field = document.getElementById(id);
    const error = document.getElementById(id + "-error");

    field.addEventListener("input", function() {
        if (field.value.trim() && field.checkValidity()) {
            error.textContent = "";
            field.setAttribute("aria-invalid", "false");
        }

        document.getElementById("form-status").textContent = "";
    });
});
}
// GitHub API
const githubProfile = document.querySelector("#github-profile");

if (githubProfile) {
    fetch("https://api.github.com/users/jperales-netizen")
        .then(response => {
            if (!response.ok) {
                throw new Error("Unable to load GitHub profile");
            }
            return response.json();
        })
        .then(data => {
            githubProfile.innerHTML = `
                <img src="${data.avatar_url}"
                     alt="My GitHub profile picture"
                     width="100"
                     style="border-radius: 50%;">

                <h3>${data.login}</h3>

                <p>Public repositories: ${data.public_repos}</p>
                <p>Followers: ${data.followers}</p>
                <p>Following: ${data.following}</p>

                <a href="${data.html_url}"
                   target="_blank"
                   rel="noopener noreferrer">
                    View My GitHub
                </a>
            `;
        })
        .catch(error => {
            githubProfile.textContent =
                "Unable to load GitHub profile. Please try again later.";

            console.error(error);
        });
}