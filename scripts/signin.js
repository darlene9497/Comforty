const form = document.getElementById("signIn")
const email = document.getElementById("email")
const password = document.getElementById("password")
const submitBtn = document.getElementById("submit-btn")

const formSubmission = function(e) {
    e.preventDefault()
    
    if (!validator.isEmail(email.value)) {
        console.log("Enter a valid email")
    }

    if(!validator.isLength(password.value, {min: 6})) {
        console.log("Password must be atleast 6 characters")
    }

    const userData = {
        userEmail: email.value,
        userPassword: password.value
    }

    fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body:JSON.stringify(userData)
    })
    .then(response => response.json())
    .then(data => alert("Sign in successful", data))
    .catch(error => console.log("Error", error))
}

submitBtn.addEventListener("click", formSubmission)