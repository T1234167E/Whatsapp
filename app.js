function showRegister() {

```
document.getElementById("loginBox")
    .classList.add("hidden");

document.getElementById("registerBox")
    .classList.remove("hidden");
```

}

function showLogin() {

```
document.getElementById("registerBox")
    .classList.add("hidden");

document.getElementById("loginBox")
    .classList.remove("hidden");
```

}

function register() {

```
const username =
    document.getElementById("registerUsername")
    .value.trim();

const password =
    document.getElementById("registerPassword")
    .value;

const confirm =
    document.getElementById("registerConfirm")
    .value;

const error =
    document.getElementById("registerError");

error.textContent = "";

if (username === "" || password === "") {

    error.textContent =
        "Please fill in all fields.";

    return;
}

if (username.length < 3) {

    error.textContent =
        "Username must be at least 3 characters.";

    return;
}

if (password.length < 6) {

    error.textContent =
        "Password must be at least 6 characters.";

    return;
}

if (password !== confirm) {

    error.textContent =
        "Passwords do not match.";

    return;
}

error.style.color = "#128c7e";

error.textContent =
    "Account form is working!";
```

}

function login() {

```
const username =
    document.getElementById("loginUsername")
    .value.trim();

const password =
    document.getElementById("loginPassword")
    .value;

const error =
    document.getElementById("loginError");

error.textContent = "";

if (username === "" || password === "") {

    error.textContent =
        "Please enter your username and password.";

    return;
}

error.style.color = "#128c7e";

error.textContent =
    "Login form is working!";
```

}
