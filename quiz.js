// Quiz questions array
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is the President of Russia?",
        answer: "vladimir putin"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    }
];

// Function to run the quiz
function runQuiz() {

    // Initialize score
    let score = 0;

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Take user input
        let userAnswer = prompt(quizQuestions[i].question);

        // Convert answer into lowercase and remove spaces
        userAnswer = String(userAnswer).toLowerCase().trim();

        // Check the answer
        if (userAnswer === quizQuestions[i].answer) {

            alert("Correct Answer!");
            score++;

        } else {

            alert("Wrong Answer! The correct answer is: " +
                quizQuestions[i].answer);
        }
    }

    // Display final score
    alert("Quiz Completed!\nYour final score is " +
        score + " out of " + quizQuestions.length);
}

runQuiz();