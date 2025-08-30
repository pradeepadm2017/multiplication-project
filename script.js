class MultiplicationGame {
    constructor() {
        this.currentQuestion = {};
        this.questionElement = document.getElementById('question');
        this.answerInput = document.getElementById('answer-input');
        this.submitButton = document.getElementById('submit-btn');
        this.feedbackElement = document.getElementById('feedback');
        
        this.initEventListeners();
        this.generateNewQuestion();
    }
    
    initEventListeners() {
        this.submitButton.addEventListener('click', () => this.checkAnswer());
        this.answerInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.checkAnswer();
            }
        });
    }
    
    generateNewQuestion() {
        const num1 = Math.floor(Math.random() * 10) + 1; // 1 to 10
        const num2 = Math.floor(Math.random() * 20) + 1; // 1 to 20
        
        this.currentQuestion = {
            num1: num1,
            num2: num2,
            answer: num1 * num2
        };
        
        this.questionElement.textContent = `${num1} × ${num2} = ?`;
        this.answerInput.value = '';
        this.clearFeedback();
        this.answerInput.focus();
    }
    
    checkAnswer() {
        const userAnswer = parseInt(this.answerInput.value);
        
        if (isNaN(userAnswer)) {
            this.showFeedback('Please enter a number!', 'incorrect');
            return;
        }
        
        if (userAnswer === this.currentQuestion.answer) {
            this.showFeedback('Correct!', 'correct');
            setTimeout(() => {
                this.generateNewQuestion();
            }, 1500);
        } else {
            this.showFeedback('Try again.', 'incorrect');
        }
    }
    
    showFeedback(message, type) {
        this.feedbackElement.textContent = message;
        this.feedbackElement.className = `feedback ${type}`;
    }
    
    clearFeedback() {
        this.feedbackElement.textContent = '';
        this.feedbackElement.className = 'feedback';
    }
}

// Start the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new MultiplicationGame();
});