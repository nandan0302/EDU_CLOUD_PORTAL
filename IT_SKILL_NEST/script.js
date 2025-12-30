let currentRole = "";
let authMode = "login";

function showView(id) {
    document.querySelectorAll(".view-layer, #view-dashboard")
        .forEach(v => v.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

function showAuth(role) {
    currentRole = role;
    document.getElementById("auth-title").innerText = role + " Access";
    showView("view-auth");
}

function toggleAuthMode(mode) {
    authMode = mode;
    document.getElementById("reg-fields")
        .classList.toggle("hidden", mode === "login");
}

function handleAuthSubmit() {
    const email = document.getElementById("auth-email").value;
    if (!email) {
        alert("Enter email");
        return;
    }

    document.getElementById("welcome-msg").innerText =
        `Welcome, ${email}`;
    document.getElementById("role-tag").innerText = currentRole;

    showView("view-dashboard");
}

function uploadFile() {
    const fileInput = document.getElementById("fileInput");
    if (!fileInput.files.length) {
        alert("Select a file");
        return;
    }

    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${fileInput.files[0].name}</td>
        <td>${currentRole}</td>
        <td>${new Date().toLocaleString()}</td>
    `;
    document.getElementById("fileContainer").appendChild(row);
    fileInput.value = "";
}

function logout() {
    showView("view-index");
}
