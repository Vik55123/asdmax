document.addEventListener('DOMContentLoaded', () => {
    // 1. Логика бургер-меню
    const burger = document.querySelector('.burger-menu');
    const navLinks = document.querySelector('.nav-links');

    if (burger && navLinks) {
        burger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Закрыть меню при клике на ссылку (только на мобильных)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    navLinks.classList.remove('active');
                }
            });
        });
    }

    // 2. Логика анимированного счетчика (на странице about.html)
    const countElement = document.getElementById('animated-count');
    const targetValue = 5976;
    const duration = 2000; // 2 секунды

    if (countElement) {
        let startTime;

        const animateCount = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);
            const currentValue = Math.floor(percentage * targetValue);

            countElement.textContent = currentValue.toLocaleString('ru-RU');

            if (percentage < 1) {
                requestAnimationFrame(animateCount);
            } else {
                // Убедимся, что конечное значение точно установлено
                countElement.textContent = targetValue.toLocaleString('ru-RU');
            }
        };

        // Запуск анимации, когда элемент попадает в зону видимости
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    requestAnimationFrame(animateCount);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 }); // Начинать, когда 50% элемента видно

        observer.observe(countElement);
    }
});