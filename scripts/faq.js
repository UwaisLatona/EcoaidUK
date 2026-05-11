document.addEventListener('DOMContentLoaded', function() {
    var questions = document.querySelectorAll('.faq-area .question-box');

    questions.forEach(function(question) {
        question.addEventListener('click', function() {
            
            var expand = this.querySelector('.expand-reveal')
            var answer = this.nextElementSibling; 
            if (answer.style.display === 'none') {
                answer.style.display = 'block';
                expand.style.transform = 'rotate(180deg)';
                expand.setAttribute('title', 'Click to collapse');
            } else {
                answer.style.display = 'none';
                expand.style.transform = 'rotate(0deg)';
                expand.setAttribute('title', 'Click to expand');
            }
        });
    });
});
