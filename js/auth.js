
function login(username, password) {

    if (!username || !password) {

        console.error("Username and Password are required");

        return false;
    }

    const AUTH_KEY ="isLoggedIn";
    
    localStorage.setItem(AUTH_KEY, "true");

    localStorage.removeItem(AUTH_KEY);

    return true;
}

function logout() {

    localStorage.removeItem(
        "isLoggedIn"
    );

    alert("Logged Out Successfully");
}

function isAuthenticated() {

    return localStorage.getItem(
        "isLoggedIn"
    ) === "true";
}