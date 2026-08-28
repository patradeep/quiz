let currentQuestion = 0;
let score = 0;
let question = document.getElementsByClassName("question")[0];
let nextButton = document.getElementsByClassName("next")[0];
let A = document.getElementById("A");
let B = document.getElementById("B");
let C = document.getElementById("C");
let D = document.getElementById("D");
let options = document.getElementsByClassName("options")[0];
let quiz = document.getElementsByClassName("quiz")[0];
let spinner = document.getElementsByClassName("spinner")[0];
let progress= document.getElementsByClassName("progress")[0];
let playagain = document.getElementsByClassName("playagain")[0];

let response;
async function loadQuestion() {
    try {
        const response = await fetch('https://opentdb.com/api.php?amount=5&type=multiple');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching questions:', error);
        throw error;
    }
}

loadQuestion().then(data => {
    response = data;
    quiz.style.display = "flex";
    spinner.style.display = "none";
    displayQuestion();
});

function displayQuestion() {
    if (currentQuestion < 5 && response) {
        disableOptions(false);
        console.log(response.results[currentQuestion].question);
        question.innerHTML = response.results[currentQuestion].question;
        let answers = [...response.results[currentQuestion].incorrect_answers, response.results[currentQuestion].correct_answer];
        A.innerHTML = answers.splice(Math.floor(Math.random() * answers.length), 1);
        B.innerHTML = answers.splice(Math.floor(Math.random() * answers.length), 1);
        C.innerHTML = answers.splice(Math.floor(Math.random() * answers.length), 1);
        D.innerHTML = answers.splice(Math.floor(Math.random() * answers.length), 1);
        console.log(answers.length);
    }
}



function checkAnswer(event) {
    if (event.target.innerHTML === response.results[currentQuestion].correct_answer) {
        score++;
        document.getElementsByClassName("scoreboard")[0].innerHTML = "Score: " + score;
        console.log("Correct answer");
        event.target.classList.add("correct");
    } else {
        console.log("Wrong answer");
        event.target.classList.add("wrong");
        [A, B, C, D].forEach(button => {
            if (button.innerHTML === response.results[currentQuestion].correct_answer) {
                button.classList.add("correct");
            }
        });
    }
    disableOptions(true);
}
function disableOptions(disabled) {
    [A, B, C, D].forEach(button => {
        button.classList.add (disabled ? "disabled" : "enabled");
    });
}

[A, B, C, D].forEach(button => {
    button.addEventListener("click", checkAnswer);
});

nextButton.addEventListener("click", function() {
    [A, B, C, D].forEach(button => {
        button.classList.remove("correct", "wrong", "disabled", "enabled");
    });
    currentQuestion++;
    p = currentQuestion + 1;
    progress.innerHTML = "Progress: "+p + "/5";
    displayQuestion();
    if (currentQuestion >= 5) {
        playagain.style.display = "block";
        question.innerHTML = "Quiz completed! Your score: " + score + "/5";
        quiz.style.display = "none";
        nextButton.style.display = "none";
    }
});
playagain.addEventListener("click", function() {
    
    playagain.style.display = "none";
    spinner.style.display = "block";
    loadQuestion().then(data => {
        response = data;
        quiz.style.display = "flex";
        spinner.style.display = "none";
        nextButton.style.display = "block";
        currentQuestion = 0;
        score = 0;
        document.getElementsByClassName("scoreboard")[0].innerHTML = "Score: " + score;
        progress.innerHTML = "Progress: 1/5";
        displayQuestion();
    });
});