const form = document.getElementById("myForm");
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const fName = document.getElementById("firstName").value.trim();
    const lName = document.getElementById("lastName").value.trim();
    const user = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value;
    const phone = document.getElementById("phone").value.trim();
    const dob = document.getElementById("dob").value;

    let isValid = true;
    // Clear all error messages 
    document.getElementById("firstName-error").textContent = "";
    document.getElementById("lastName-error").textContent = "";
    document.getElementById("username-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("password-error").textContent = "";
    document.getElementById("phone-error").textContent = "";
    document.getElementById("dob-error").textContent = "";
    // Hide success message
    document.getElementById("success-message").style.display = "none";
    
    // Using regular expressions to validate input format
    const nameRegex = /^[a-zA-Z]{1,30}$/;
    if(!nameRegex.test(fName)) {
        document.getElementById("firstName-error").textContent = "First name must be 1-30 letters.";
        isValid = false;
    }

    if(!nameRegex.test(lName)) {
        document.getElementById("lastName-error").textContent = "Last name must be 1-30 letters.";
        isValid = false;
    }

    const userRegex = /^[a-zA-Z0-9_]{3,15}$/;
    if(!userRegex.test(user)) {
        document.getElementById("username-error").textContent = "Username must be 3-15 chars (letters, numbers, underscores).";
        isValid = false;
    }

    const emailRegex = /^([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+)\.([a-zA-Z]{2,})$/;
    if(!emailRegex.test(email)) {
        document.getElementById("email-error").textContent = "Invalid email address.";
        isValid = false;
    }

    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/;
    if (!passRegex.test(pass)) {
        document.getElementById("password-error").textContent = "Password must have 8+ chars, 1 uppercase, 1 number, 1 special char.";
        isValid = false;
    }

    const phoneRegex = /^[7-9][0-9]{9}$/;
    if (!phoneRegex.test(phone)) {
        document.getElementById("phone-error").textContent = "Phone must be 10 digits, starting with 7-9.";
        isValid = false;
    }

    //Date calculation : actual year - birth year = actual age
    if (dob) {
        const today = new Date();
        const bDate = new Date(dob);
        let age = today.getFullYear() - bDate.getFullYear();
        const monthDiff = today.getMonth() - bDate.getMonth();
        if(monthDiff < 0 || (monthDiff === 0 && today.getDate() < bDate.getDate())){
            age--;
        }

        if(age < 18){
            document.getElementById("dob-error").textContent = "You must be at least 18 years old.";
            isValid = false;

        } else{
            document.getElementById("dob-error").textContent = "Please select your date of birth.";
            isValid = false;
        }
    }

    // If all validations pass, show success message
    if(isValid) {
        document.getElementById("success-message").style.display = "block";
        form.reset();

        // Scroll to the success message
        document.getElementById("success-message").scrollIntoView({
            behavior : 'smooth',
            block : 'center'
        });
    }
});