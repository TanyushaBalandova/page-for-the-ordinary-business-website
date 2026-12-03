const steps = document.querySelectorAll('.step');

steps.forEach(function (step) {
    const header = step.querySelector('.step__header');

    header.addEventListener('click', function () {
        step.classList.toggle('step--open');
        header.setAttribute('aria-expanded', step.classList.contains('step--open'));
    });
});
