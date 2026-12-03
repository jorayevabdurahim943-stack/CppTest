let currentQuestion = 0;
let score = 0;
let selected = false;
let userName = "";

let timeLeft = 50 * 60;
let timerInterval = null;
let finished = false;

let answerRecords = [];

// TESTNI BOSHLASH
function startTest() {
    userName = document.getElementById("name").value.trim();

    if (userName === "") {
        alert("Ismingizni kiriting!");
        return;
    }

    if (!Array.isArray(questions) || questions.length === 0) {
        alert("Savollar mavjud emas!");
        return;
    }

    currentQuestion = 0;
    score = 0;
    selected = false;
    finished = false;
    timeLeft = 50 * 60;
    answerRecords = [];

    document.getElementById("welcomeScreen").style.display = "none";
    document.getElementById("testScreen").style.display = "block";
    document.getElementById("resultScreen").style.display = "none";

    // Savollarni aralashtirish
    questions.sort(() => Math.random() - 0.5);

    showQuestion();
    startTimer();
}

// SAVOLNI KO'RSATISH
function showQuestion() {
    if (finished) return;

    let q = questions[currentQuestion];

    selected = !!answerRecords[currentQuestion];

    document.getElementById("questionNumber").innerText =
        "Savol " + (currentQuestion + 1) + " / " + questions.length;

    document.getElementById("questionText").innerText = q.question;

    let optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((option, index) => {
        let btn = document.createElement("button");

        btn.innerText = option;
        btn.className = "option";

        if (selected) {
            btn.disabled = true;

            if (index === q.correct) {
                btn.classList.add("correct");
            }

            if (
                index === answerRecords[currentQuestion].selectedIndex &&
                !answerRecords[currentQuestion].isCorrect
            ) {
                btn.classList.add("wrong");
            }
        } else {
            btn.onclick = () => selectAnswer(index, btn);
        }

        optionsDiv.appendChild(btn);
    });

    let nextButton = document.getElementById("nextButton");

    nextButton.innerText =
        currentQuestion === questions.length - 1
            ? "Testni yakunlash"
            : "Keyingi savol";

    nextButton.disabled = !selected;

    renderQuestionNavigation();
}

// JAVOBNI TANLASH
function selectAnswer(index, button) {
    if (selected || finished) return;

    selected = true;

    let q = questions[currentQuestion];
    let isCorrect = index === q.correct;

    answerRecords[currentQuestion] = {
        selectedIndex: index,
        selectedAnswer: q.options[index],
        correctAnswer: q.options[q.correct],
        isCorrect: isCorrect
    };

    if (isCorrect) {
        score++;
        button.classList.add("correct");
    } else {
        button.classList.add("wrong");

        document.querySelectorAll("#options button")[q.correct]
            .classList.add("correct");
    }

    document.querySelectorAll("#options button").forEach(btn => {
        btn.disabled = true;
    });

    document.getElementById("nextButton").disabled = false;

    renderQuestionNavigation();
}

// KEYINGI SAVOL
function nextQuestion() {
    if (!selected || finished) return;

    if (currentQuestion === questions.length - 1) {
        showResult();
        return;
    }

    currentQuestion++;
    showQuestion();
}

// ISTALGAN VAQTDA TESTNI YAKUNLASH
function finishTest() {
    if (finished) return;

    let confirmFinish = confirm(
        "Haqiqatan ham testni yakunlamoqchimisiz?"
    );

    if (confirmFinish) {
        showResult();
    }
}

// TAYMER
function startTimer() {
    clearInterval(timerInterval);

    updateTimer();

    timerInterval = setInterval(() => {
        if (finished) {
            clearInterval(timerInterval);
            return;
        }

        timeLeft--;

        updateTimer();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert("Vaqt tugadi! Test yakunlandi.");
            showResult();
        }
    }, 1000);
}

// VAQTNI KO'RSATISH
function updateTimer() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    document.getElementById("timer").innerText =
        "Qolgan vaqt: " +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

// TEST NATIJALARI
function showResult() {
    if (finished) return;

    finished = true;

    clearInterval(timerInterval);

    document.getElementById("testScreen").style.display = "none";
    document.getElementById("resultScreen").style.display = "block";

    let total = questions.length;

    let answered = answerRecords.filter(a => a).length;

    let correct = answerRecords.filter(
        a => a && a.isCorrect
    ).length;

    let wrong = answerRecords.filter(
        a => a && !a.isCorrect
    ).length;

    let unanswered = total - answered;

    score = correct;

    let percent = Math.round((correct / total) * 100);

    document.getElementById("resultText").innerText =
        userName + ", testingiz yakunlandi!";

    document.getElementById("total").innerText = total;
    document.getElementById("correct").innerText = correct;
    document.getElementById("wrong").innerText = wrong;
    document.getElementById("percent").innerText = percent + "%";

    // JAVOBSIZ SAVOLLAR UCHUN ELEMENT
    let unansweredElement =
        document.getElementById("unanswered");

    if (unansweredElement) {
        unansweredElement.innerText = unanswered;
    }

    // XATOLAR TAHLILI
    let review = document.getElementById("wrongAnswers");

    if (review) {
        review.innerHTML = "";

        questions.forEach((q, index) => {
            let answer = answerRecords[index];

            if (!answer || !answer.isCorrect) {
                let item = document.createElement("p");

                item.innerText =
                    "Savol " + (index + 1) + ": " + q.question +
                    "\nSizning javobingiz: " +
                    (answer ? answer.selectedAnswer : "Javob berilmadi") +
                    "\nTo'g'ri javob: " + q.options[q.correct];

                review.appendChild(item);
            }
        });

        if (wrong === 0 && unanswered === 0) {
            review.innerText =
                "Ajoyib! Barcha javoblaringiz to'g'ri!";
        }
    }
}

// SAVOLLAR NAVIGATSIYASI
function renderQuestionNavigation() {
    let nav = document.getElementById("questionNavigation");

    if (!nav) return;

    nav.innerHTML = "";

    questions.forEach((q, index) => {
        let btn = document.createElement("button");

        btn.innerText = index + 1;
        btn.className = "nav-question";

        if (answerRecords[index]) {
            btn.classList.add("answered");
        }

        if (index === currentQuestion) {
            btn.classList.add("active");
        }

        btn.onclick = () => goToQuestion(index);

        nav.appendChild(btn);
    });
}

// SAVOLGA O'TISH
function goToQuestion(index) {
    if (finished) return;

    if (index < 0 || index >= questions.length) return;

    currentQuestion = index;
    showQuestion();
}

// TESTNI QAYTA BOSHLASH
function restartTest() {
    clearInterval(timerInterval);

    finished = false;

    document.getElementById("resultScreen").style.display = "none";
    document.getElementById("welcomeScreen").style.display = "block";
    document.getElementById("testScreen").style.display = "none";

    document.getElementById("name").value = userName;
}  
