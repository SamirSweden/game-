const nameInput = document.getElementById("name");
const passInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");

nameInput.addEventListener('input', () => {
    localStorage.setItem('username', nameInput.value);
});

passInput.addEventListener('input', () => {
    localStorage.setItem('password', passInput.value);
});

if (localStorage.getItem('username')) {
    nameInput.value = localStorage.getItem('username');
}

if (localStorage.getItem('password')) {
    passInput.value = localStorage.getItem('password');
}

loginBtn.addEventListener('click', () => {
    const user = nameInput.value.trim();
    const pass = passInput.value.trim();

    if (!user || !pass) {
        alert("fill fields");
        return;
    }
 // in real production do not save password in localStorage , just for pet-projects
    localStorage.setItem('currentUser', user);
    location.href = '/index.html';
});


