// Lista de grupos
const groups = [
    { id: 'straykids', name: 'Stray Kids', image: 'images/straykids.png' },
    { id: 'bts', name: 'BTS', image: 'images/bts.png' },
    { id: 'blackpink', name: 'Blackpink', image: 'images/blackpink.png' }
];

// Elementos del DOM
const displayName = document.getElementById('displayName');
const groupsContainer = document.getElementById('groups-container');
const diplomaBtn = document.getElementById('diplomaBtn');

const username = localStorage.getItem('currentUser');
displayName.textContent = username;

// Calcular porcentaje de grupos completados
function calculateProgress() {
    const users = JSON.parse(localStorage.getItem('users'));
    const progress = users[username].progress;
    const totalGroups = groups.length;
    const completedGroups = groups.filter(g => progress[g.id] === true).length;
    return Math.round((completedGroups / totalGroups) * 100);
}

// Actualizar barra de progreso y botón diploma
function updateProgressBar() {
    const percentage = calculateProgress();
    const progressBar = document.getElementById('progress-bar');
    if(progressBar){
        progressBar.style.width = percentage + '%';
        progressBar.textContent = `${percentage}%`;
    }

    // Mostrar botón diploma solo al 100%
    if(percentage === 100){
        diplomaBtn.style.display = 'inline-block';
    } else {
        diplomaBtn.style.display = 'none';
    }
}

// Cargar dashboard con tarjetas de grupos
function loadDashboard() {
    const users = JSON.parse(localStorage.getItem('users'));
    const progress = users[username].progress;

    // Mostrar tarjetas de grupos con estado
    groupsContainer.innerHTML = '';
    groups.forEach(group => {
        let statusIcon = '⏳'; // no intentado
        if (progress[group.id] === true) statusIcon = '✅';
        else if (progress[group.id] === false) statusIcon = '❌';

        const card = document.createElement('div');
        card.classList.add('group-card', group.id);
        card.innerHTML = `
            <img src="${group.image}" alt="${group.name}">
            <strong>${group.name}</strong> ${statusIcon}<br>
            <button onclick="startTrivia('${group.id}')">Jugar</button>
        `;
        groupsContainer.appendChild(card);
    });

    // Actualizar barra de progreso
    updateProgressBar();
}

// Ir a la trivia de un grupo
function startTrivia(groupId) {
    localStorage.setItem('currentGroup', groupId);
    window.location.href = 'trivia.html';
}

// Botón diploma
diplomaBtn.addEventListener('click', () => {
    localStorage.setItem('diplomaShown','true'); // opcional para control
    window.location.href = 'diploma.html';
});

// Inicializar
document.addEventListener('DOMContentLoaded', loadDashboard);
