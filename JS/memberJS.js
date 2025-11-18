document.getElementById("membership-form").addEventListener("submit", function(e) {
    e.preventDefault();

    // Get form values
    const contact = document.getElementById("contact");
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const genderChecked = document.querySelector('input[name="gender"]:checked');
    const dob = document.getElementById("dob");
    const password = document.getElementById("password");
    const terms = document.getElementById("terms");

    // Error elements
    const contactError = document.getElementById("contactError");
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const genderError = document.getElementById("genderError");
    const dobError = document.getElementById("dobError");
    const passwordError = document.getElementById("passwordError");
    const termsError = document.getElementById("termsError");

    // Clear previous errors
    [contact, name, email, dob, password].forEach(input => input.classList.remove('error-input'));
    [contactError, nameError, emailError, genderError, dobError, passwordError, termsError].forEach(error => error.textContent = "");

    let valid = true;

    // Contact validation
    if (contact.value.trim() === "") {
        contactError.textContent = "Contact is required.";
        contact.classList.add("error-input");
        valid = false;
    }

    // Name validation
    if (name.value.trim() === "") {
        nameError.textContent = "Name is required.";
        name.classList.add("error-input");
        valid = false;
    }

    // Email validation
    const emailValue = email.value.trim();
    if (emailValue.indexOf("@") === -1 || emailValue.indexOf(".") === -1 || emailValue.indexOf("@") > emailValue.lastIndexOf(".")) {
        emailError.textContent = "Please enter a valid email.";
        email.classList.add("error-input");
        valid = false;
    }

    // Gender validation
    if (!genderChecked) {
        genderError.textContent = "Please select your gender.";
        valid = false;
    }

    // DOB validation
    const today = new Date().toISOString().split("T")[0];
    if (!dob.value || dob.value >= today) {
        dobError.textContent = "Please enter a valid birth date in the past.";
        dob.classList.add("error-input");
        valid = false;
    }

    // Password validation
    if (password.value.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters.";
        password.classList.add("error-input");
        valid = false;
    }

    // Terms validation
    if (!terms.checked) {
        termsError.textContent = "You must agree to the terms.";
        valid = false;
    }

    if (valid) {
        alert("Form submitted successfully!");
        this.reset();
    }
});

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    this.src = isPassword
        ? "../assets/member content/eye.png"
        : "../assets/member content/hidden.png";
});
