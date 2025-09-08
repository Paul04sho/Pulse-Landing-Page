const form = document.getElementById("myForm");
const successMsg = document.getElementById("success-message");

// Print errors and colors input border red
function setError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    error.textContent = message;
    input.style.borderColor = "#e53e3e";
}
// Clear error message and colors input border green
function setValid(inputId, errorId) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    error.textContent = "";
    input.style.borderColor = "#38a169";
}

function clearStyles() {
    document.querySelectorAll("input").forEach(el => el.style.borderColor = "#ddd")
    document.querySelectorAll(".alert").forEach(span => span.textContent = "");
    successMsg.style.display = "none";
}

form.addEventListener("submit", function (e) {
    e.preventDefault();
    clearStyles();
    const fName = document.getElementById("firstName").value.trim();
    const lName = document.getElementById("lastName").value.trim();
    const user = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value;
    const phone = document.getElementById("phone").value.trim();
    const dob = document.getElementById("dob").value;

    let isValid = true;
    // Using regular expressions to validate input format
    const nameRegex = /^[a-zA-ZÀ-ÖØ-öø-ÿ]{1,30}$/;
    const userRegex = /^[a-zA-Z0-9_]{3,15}$/;
    const emailRegex = /^([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+)\.([a-zA-Z]{2,})$/;
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/;
    const phoneRegex = /^[0-9]{8,15}$/;

    // First name/Last name validation
    if(!nameRegex.test(fName)) {
        setError("firstName-error", "First name must be 1-30 letters.");
        isValid = false;
    } else setValid("firstName", "firstName-error");

    if(!nameRegex.test(lName)) {
        setError("lastName-error", "Last name must be 1-30 letters.");
        isValid = false;
    } else setValid("lastName", "lastName-error");

    // Username
    if(!userRegex.test(user)) {
        setError("username-error", "Username must be 3-15 chars (letters, numbers, underscores).");
        isValid = false;
    } else setValid("username", "username-error");

    // Email
    if(!emailRegex.test(email)) {
        setError("email-error", "Invalid email address.");
        isValid = false;
    } else setValid("email", "email-error");

    // Password
    if (!passRegex.test(pass)) {
        document.getElementById("password-error", "Password must have 8+ chars, 1 uppercase, 1 number, 1 special char.");
        isValid = false;
    } else setValid("password", "password-error");


    if (!phoneRegex.test(phone)) {
        setError("phone-error", "Phone: 8-15 digits.");
        isValid = false;
    } else setValid("phone", "phone-error");

    //Date calculation : actual year - birth year = actual age
    if (!dob) {
        setError("dob-error", "Please select your date of birth.");
        isValid = false;
      } else {
        const today = new Date();
        const bDate = new Date(dob);
        let age = today.getFullYear() - bDate.getFullYear();
        const monthDiff = today.getMonth() - bDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < bDate.getDate())) {
          age--;
        }
        if (age < 18) {
          setError("dob-error", "You must be at least 18 years old.");
          isValid = false;
        } else setValid("dob", "dob-error");
      }

      // If everything is okay, show success message
      if (isValid) {
        successMsg.style.display = "block";
        form.reset();
        document.querySelectorAll("input").forEach(el => el.style.borderColor = "#ddd")
        successMsg.scrollIntoView({behavior : "smooth", block : "center"});
      }
    });
