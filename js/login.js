const startBtn = document.getElementById('startBtn');
const usernameInput = document.getElementById('username');

startBtn.addEventListener('click', () => {
    const username = usernameInput.value.trim();
    if (!username) return alert("Escribí tu nombre");

    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify({}));
    }
    let users = JSON.parse(localStorage.getItem('users'));

    if (!users[username]) {
        users[username] = { progress: {} };
        localStorage.setItem('users', JSON.stringify(users));
    }

    localStorage.setItem('currentUser', username);

    window.location.href = 'dashboard.html';
});
