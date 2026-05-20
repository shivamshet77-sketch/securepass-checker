// Old passwords storage
let oldPasswords = JSON.parse(localStorage.getItem("oldPasswords")) || [];

function checkPassword(){

    let password = document.getElementById("password").value;

    let result = document.getElementById("result");

    let suggestion = document.getElementById("suggestion");

    let strength = 0;

    let messages = [];

    // PASSWORD LENGTH CHECK
    if(password.length >= 8){
        strength++;
    }
    else{
        messages.push("Use at least 8 characters");
    }

    // UPPERCASE CHECK
    if(/[A-Z]/.test(password)){
        strength++;
    }
    else{
        messages.push("Add uppercase letters");
    }

    // LOWERCASE CHECK
    if(/[a-z]/.test(password)){
        strength++;
    }
    else{
        messages.push("Add lowercase letters");
    }

    // NUMBER CHECK
    if(/[0-9]/.test(password)){
        strength++;
    }
    else{
        messages.push("Add numbers");
    }

    // SPECIAL CHARACTER CHECK
    if(/[!@#$%^&*]/.test(password)){
        strength++;
    }
    else{
        messages.push("Add special characters");
    }

    // UNIQUENESS CHECK
    let commonPasswords = [
        "123456",
        "password",
        "qwerty",
        "abc123",
        "admin",
        "12345678"
    ];

    if(commonPasswords.includes(password.toLowerCase())){

        result.innerHTML = "Very Weak Password";
        result.style.color = "red";

        suggestion.innerHTML =
        "This password is very common. Choose a unique password.";

        return;
    }

    // REUSED PASSWORD CHECK
    if(oldPasswords.includes(password)){

        result.innerHTML = "Password Already Used";
        result.style.color = "orange";

        suggestion.innerHTML =
        "Please use a new password.";

        return;
    }

    // FINAL RESULT
    if(password.length === 0){

        result.innerHTML = "Please enter a password";
        result.style.color = "white";

        suggestion.innerHTML = "";
    }

    else if(strength <= 2){

        result.innerHTML = "Weak Password";
        result.style.color = "red";

        suggestion.innerHTML =
        messages.join("<br>");
    }

    else if(strength <= 4){

        result.innerHTML = "Medium Password";
        result.style.color = "orange";

        suggestion.innerHTML =
        messages.join("<br>");
    }

    else{

        result.innerHTML = "Strong Password";
        result.style.color = "lightgreen";

        suggestion.innerHTML =
        "Excellent! Your password is secure.";

        // SAVE PASSWORD
        oldPasswords.push(password);

        localStorage.setItem(
            "oldPasswords",
            JSON.stringify(oldPasswords)
        );
    }

    // GENERATE STRONG PASSWORD SUGGESTION
    generateSuggestion();
}

// SHOW / HIDE PASSWORD
function togglePassword(){

    let password = document.getElementById("password");

    if(password.type === "password"){
        password.type = "text";
    }

    else{
        password.type = "password";
    }
}

// STRONG PASSWORD GENERATOR
function generateSuggestion(){

    let chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

    let strongPassword = "";

    for(let i = 0; i < 12; i++){

        let randomIndex =
        Math.floor(Math.random() * chars.length);

        strongPassword += chars[randomIndex];
    }

    document.getElementById("suggestion").innerHTML +=
    "<br><br><b>Suggested Strong Password:</b><br>" +
    strongPassword;
}