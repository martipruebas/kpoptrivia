const username = localStorage.getItem('currentUser');
const groupId = localStorage.getItem('currentGroup');

let currentQuestions;
if(groupId === 'straykids') currentQuestions = straykidsQuestions;
else if(groupId === 'bts') currentQuestions = btsQuestions;
else if(groupId === 'blackpink') currentQuestions = blackpinkQuestions;

let currentQuestion = 0;
let allCorrect = true;

const groupName = document.getElementById('group-name');
const questionContainer = document.getElementById('question-container');
const optionsContainer = document.getElementById('options-container');
const confettiCanvas = document.getElementById('confetti-canvas');

groupName.textContent = groupId.toUpperCase();

function loadQuestion() {
    const q = currentQuestions[currentQuestion];
    questionContainer.textContent = q.question;
    optionsContainer.innerHTML = '';
    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.textContent = opt;
        btn.onclick = () => checkAnswer(idx);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selected) {
    const q = currentQuestions[currentQuestion];
    const isCorrect = selected === q.answer;

    if (!isCorrect) allCorrect = false;

    const feedback = document.createElement('div');
    feedback.textContent = isCorrect ? "✅ Correcto" : `❌ Incorrecto. La respuesta correcta es: ${q.options[q.answer]}`;
    feedback.style.margin = "10px 0";
    feedback.style.fontWeight = "bold";
    questionContainer.appendChild(feedback);

    currentQuestion++;

    setTimeout(() => {
        feedback.remove();
        if (currentQuestion < currentQuestions.length) {
            loadQuestion();
        } else {
            finishTrivia();
        }
    }, 1500);
}

function finishTrivia() {
    const users = JSON.parse(localStorage.getItem('users'));

    if (allCorrect) {
        users[username].progress[groupId] = true;
        localStorage.setItem('users', JSON.stringify(users));
        showConfetti();
        setTimeout(() => {
            alert(`¡Completaste la trivia de ${groupId}!`);
            window.location.href = 'dashboard.html';
        }, 1500);
    } else {
        users[username].progress[groupId] = false;
        localStorage.setItem('users', JSON.stringify(users));

        questionContainer.innerHTML = `<p>¡No respondiste todas correctamente! 😢</p>`;
        optionsContainer.innerHTML = '';

        const retryBtn = document.createElement('button');
        retryBtn.textContent = "Volver a intentar";
        retryBtn.onclick = () => {
            currentQuestion = 0;
            allCorrect = true;
            loadQuestion();
        };
        optionsContainer.appendChild(retryBtn);

        const dashboardBtn = document.createElement('button');
        dashboardBtn.textContent = "Ir al Dashboard";
        dashboardBtn.style.marginLeft = "10px";
        dashboardBtn.onclick = () => {
            window.location.href = 'dashboard.html';
        };
        optionsContainer.appendChild(dashboardBtn);
    }
}

document.addEventListener('DOMContentLoaded', loadQuestion);

/* === Confetti simple === */
function showConfetti() {
    confettiCanvas.classList.remove('hidden');
    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    let particles = [];
    for (let i = 0; i < 150; i++) {
        particles.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * confettiCanvas.height,
            r: Math.random() * 6 + 4,
            d: Math.random() * 10 + 5,
            color: `hsl(${Math.random()*360}, 70%, 60%)`,
            tilt: Math.random() * 10 - 10
        });
    }

    function draw() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.r, p.r/2);
            ctx.closePath();
            p.y += Math.random()*5 + 2;
            p.x += Math.sin(p.y * 0.05);
            if (p.y > confettiCanvas.height) p.y = -10;
        });
        requestAnimationFrame(draw);
    }
    draw();
}
