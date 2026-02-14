function calculateResult(event, type) {
    event.preventDefault();

    let total = 0;

    const answers = event.target.querySelectorAll("input[type='radio']:checked");

    answers.forEach(answer => {
        total += parseInt(answer.value);
    });

    const maxScore = answers.length * 2;
    const percent = Math.round((total / maxScore) * 100);

    localStorage.setItem("quizType", type);
    localStorage.setItem("quizScore", percent);

    window.location.href = "result.html";
}
