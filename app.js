const questions = [
    {
        question: "Which language runs in the browser ?",
        answers: [
            {text: "Java", correct:"false"},
            {text: "C++", correct:"false"},
            {text: "JavaScript", correct:"true"},
            {text: "Python", correct:"false"},
        ]
    },
    {
        question: "What does the HTML stands for ?",
        answers: [
            {text: "Hyper Trainer Marking Language", correct:"false"},
            {text: "Hyper Text Marketing Language", correct:"false"},
            {text: "Hyper Tool Multi Language", correct:"false"},
            {text: "Hyper Text Markup Language", correct:"true"},
        ]
    },
    {
        question: "Which tag is used to create a hyperlink in HTML ?",
        answers: [
            {text: "<href", correct:"false"},
            {text: "<a>", correct:"true"},
            {text: "<link>", correct:"false"},
            {text: "<url>", correct:"false"},
        ]
    },
    {
        question: "Which CSS property controls text size ?",
        answers: [
            {text: "font-size", correct:"true"},
            {text: "text-style", correct:"false"},
            {text: "font-style", correct:"false"},
            {text: "text-size", correct:"false"},
        ]
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript ?",
        answers: [
            {text: "var", correct:"false"},
            {text: "let", correct:"false"},
            {text: "const", correct:"false"},
            {text: "All of the above", correct:"true"},
        ]
    },
    {
        question: "What does DOM stands for ?",
        answers: [
            {text: "Data Object Model", correct:"false"},
            {text: "Document Object Model", correct:"true"},
            {text: "Digital Object Model", correct:"false"},
            {text: "Display Object Model", correct:"false"},
        ]
    },
    {
        question: "Which CSS property is used to change text color ?", 
        answers: [
            {text: "text-color", correct:"false"},
            {text: "font-color", correct:"false"},
            {text: "background-color", correct:"false"},
            {text: "color", correct:"true"},
        ]
    }
];

let questionElement = document.querySelector("#question");
let answerBtns = document.querySelector("#answer-btns");
let nextBtn = document.querySelector("#next-btn");

let currQuestIdx = 0;
let score = 0;

const startQuiz = () => {
    currQuestIdx = 0;
    score = 0;
    nextBtn.innerText = "Next";
    showQuestion();
}

const showQuestion = () => {
    resetState();
    let currQuest = questions[currQuestIdx];
    let questNo = currQuestIdx + 1;
    questionElement.innerText = questNo + ". " + currQuest.question;

    currQuest.answers.forEach(answer => {
        let button = document.createElement("button");
        button.innerText = answer.text;
        button.classList.add("btn");
        answerBtns.appendChild(button);
        if(answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click" ,selectAns);
    });
}

const resetState = () => {
    nextBtn.style.display = "none";
    while(answerBtns.firstChild){
        answerBtns.removeChild(answerBtns.firstChild);
    }
}

const selectAns = (e) => {
    let selectedBtn = e.target;
    let isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerBtns.children).forEach(button => {
    if(button.dataset.correct === "true"){
        button.classList.add("correct");
    }
    button.disabled = true;
    });
    nextBtn.style.display = "block";
}

const showScore = () => {
    resetState();
    questionElement.innerText = `You scored ${score} out of ${questions.length}!`;
    nextBtn.innerText = "Play Again!";
    nextBtn.style.display = "block";
}

const handleNextBtn = () => {
    currQuestIdx++;
    if(currQuestIdx < questions.length){
        showQuestion();
    } else {
        showScore();
    }
}

nextBtn.addEventListener("click", () => {
    if(currQuestIdx < questions.length){
        handleNextBtn();
    } else {
        startQuiz();
    }
});

startQuiz();