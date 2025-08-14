// Additional interactive features for АО «Классик» website

// Tea knowledge quiz
class TeaQuiz {
    constructor() {
        this.questions = [
            {
                question: "Какой регион Индии известен своими чайными плантациями?",
                options: ["Ассам", "Раджастан", "Гуджарат", "Пенджаб"],
                correct: 0
            },
            {
                question: "Сколько плантаций у компании АО 'Классик'?",
                options: ["5", "7", "10", "12"],
                correct: 1
            },
            {
                question: "Какой процесс придает чаю красно-коричневый цвет?",
                options: ["Завяливание", "Скручивание", "Ферментация", "Сушка"],
                correct: 2
            }
        ];
        this.currentQuestion = 0;
        this.score = 0;
    }

    createQuizHTML() {
        return `
            <div id="tea-quiz" class="bg-white p-6 rounded-lg shadow-lg max-w-md mx-auto">
                <h3 class="text-xl font-serif font-bold text-forest-green mb-4">Тест знаний о чае</h3>
                <div id="quiz-content">
                    <div id="question-container">
                        <p id="question" class="mb-4 text-gray-700"></p>
                        <div id="options" class="space-y-2"></div>
                    </div>
                    <div id="quiz-result" class="hidden text-center">
                        <p id="score" class="text-lg font-semibold text-forest-green mb-4"></p>
                        <button id="restart-quiz" class="bg-warm-gold text-forest-green px-4 py-2 rounded hover:bg-warm-gold/90 transition-colors">
                            Пройти снова
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestion];
        document.getElementById('question').textContent = question.question;
        
        const optionsContainer = document.getElementById('options');
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'w-full text-left p-3 border border-gray-300 rounded hover:bg-warm-gold/20 transition-colors';
            button.textContent = option;
            button.onclick = () => this.selectAnswer(index);
            optionsContainer.appendChild(button);
        });
    }

    selectAnswer(selectedIndex) {
        const correct = this.questions[this.currentQuestion].correct;
        if (selectedIndex === correct) {
            this.score++;
        }
        
        this.currentQuestion++;
        
        if (this.currentQuestion < this.questions.length) {
            setTimeout(() => this.displayQuestion(), 500);
        } else {
            this.showResult();
        }
    }

    showResult() {
        document.getElementById('question-container').classList.add('hidden');
        document.getElementById('quiz-result').classList.remove('hidden');
        
        const scoreText = `Ваш результат: ${this.score} из ${this.questions.length}`;
        document.getElementById('score').textContent = scoreText;
        
        document.getElementById('restart-quiz').onclick = () => this.restart();
    }

    restart() {
        this.currentQuestion = 0;
        this.score = 0;
        document.getElementById('question-container').classList.remove('hidden');
        document.getElementById('quiz-result').classList.add('hidden');
        this.displayQuestion();
    }

    init() {
        this.displayQuestion();
    }
}

// Product showcase carousel
class ProductCarousel {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.currentSlide = 0;
        this.products = [
            {
                name: "MK Supreme",
                description: "Премиальный чёрный чай с насыщенным ароматом",
                image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%231f3d2f' width='200' height='200'/%3E%3Ctext x='100' y='100' text-anchor='middle' dy='.3em' fill='%23cbb67c' font-size='16'%3EMK Supreme%3C/text%3E%3C/svg%3E"
            },
            {
                name: "MK Classic",
                description: "Классический крепкий индийский чай",
                image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%231f3d2f' width='200' height='200'/%3E%3Ctext x='100' y='100' text-anchor='middle' dy='.3em' fill='%23cbb67c' font-size='16'%3EMK Classic%3C/text%3E%3C/svg%3E"
            },
            {
                name: "Delavari",
                description: "Эксклюзивные композиции премиум класса",
                image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%231f3d2f' width='200' height='200'/%3E%3Ctext x='100' y='100' text-anchor='middle' dy='.3em' fill='%23cbb67c' font-size='16'%3EDelavari%3C/text%3E%3C/svg%3E"
            }
        ];
    }

    createCarouselHTML() {
        return `
            <div class="relative overflow-hidden rounded-lg">
                <div id="carousel-track" class="flex transition-transform duration-500 ease-in-out">
                    ${this.products.map(product => `
                        <div class="w-full flex-shrink-0">
                            <div class="bg-white p-6 text-center">
                                <img src="${product.image}" alt="${product.name}" class="w-32 h-32 mx-auto mb-4 rounded">
                                <h4 class="text-xl font-serif font-bold text-forest-green mb-2">${product.name}</h4>
                                <p class="text-gray-600">${product.description}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <button id="prev-btn" class="absolute left-2 top-1/2 transform -translate-y-1/2 bg-warm-gold text-forest-green p-2 rounded-full hover:bg-warm-gold/90 transition-colors">
                    ←
                </button>
                <button id="next-btn" class="absolute right-2 top-1/2 transform -translate-y-1/2 bg-warm-gold text-forest-green p-2 rounded-full hover:bg-warm-gold/90 transition-colors">
                    →
                </button>
                <div class="flex justify-center mt-4 space-x-2">
                    ${this.products.map((_, index) => `
                        <button class="indicator w-3 h-3 rounded-full bg-gray-300 hover:bg-warm-gold transition-colors" data-slide="${index}"></button>
                    `).join('')}
                </div>
            </div>
        `;
    }

    updateCarousel() {
        const track = document.getElementById('carousel-track');
        const translateX = -this.currentSlide * 100;
        track.style.transform = `translateX(${translateX}%)`;
        
        // Update indicators
        document.querySelectorAll('.indicator').forEach((indicator, index) => {
            if (index === this.currentSlide) {
                indicator.classList.remove('bg-gray-300');
                indicator.classList.add('bg-warm-gold');
            } else {
                indicator.classList.remove('bg-warm-gold');
                indicator.classList.add('bg-gray-300');
            }
        });
    }

    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.products.length;
        this.updateCarousel();
    }

    prevSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.products.length) % this.products.length;
        this.updateCarousel();
    }

    goToSlide(index) {
        this.currentSlide = index;
        this.updateCarousel();
    }

    init() {
        if (this.container) {
            this.container.innerHTML = this.createCarouselHTML();
            
            document.getElementById('next-btn').onclick = () => this.nextSlide();
            document.getElementById('prev-btn').onclick = () => this.prevSlide();
            
            document.querySelectorAll('.indicator').forEach((indicator, index) => {
                indicator.onclick = () => this.goToSlide(index);
            });
            
            this.updateCarousel();
            
            // Auto-play
            setInterval(() => this.nextSlide(), 5000);
        }
    }
}

// Tea brewing timer
class BrewingTimer {
    constructor() {
        this.timers = {
            'Чёрный чай': 300, // 5 minutes
            'Зелёный чай': 180, // 3 minutes
            'Белый чай': 240,   // 4 minutes
            'Улун': 210         // 3.5 minutes
        };
        this.currentTimer = null;
        this.timeLeft = 0;
        this.interval = null;
    }

    createTimerHTML() {
        return `
            <div id="brewing-timer" class="bg-white p-6 rounded-lg shadow-lg max-w-sm mx-auto">
                <h3 class="text-xl font-serif font-bold text-forest-green mb-4">Таймер заваривания</h3>
                <select id="tea-type" class="w-full p-2 border border-gray-300 rounded mb-4">
                    <option value="">Выберите тип чая</option>
                    ${Object.keys(this.timers).map(tea => `<option value="${tea}">${tea}</option>`).join('')}
                </select>
                <div id="timer-display" class="text-center">
                    <div id="time-left" class="text-3xl font-bold text-forest-green mb-4">00:00</div>
                    <button id="start-timer" class="bg-warm-gold text-forest-green px-6 py-2 rounded hover:bg-warm-gold/90 transition-colors mr-2" disabled>
                        Старт
                    </button>
                    <button id="stop-timer" class="bg-gray-300 text-gray-600 px-6 py-2 rounded hover:bg-gray-400 transition-colors" disabled>
                        Стоп
                    </button>
                </div>
            </div>
        `;
    }

    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    startTimer() {
        if (this.timeLeft > 0) {
            this.interval = setInterval(() => {
                this.timeLeft--;
                document.getElementById('time-left').textContent = this.formatTime(this.timeLeft);
                
                if (this.timeLeft === 0) {
                    this.stopTimer();
                    alert('Ваш чай готов! ☕');
                }
            }, 1000);
            
            document.getElementById('start-timer').disabled = true;
            document.getElementById('stop-timer').disabled = false;
        }
    }

    stopTimer() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
        
        document.getElementById('start-timer').disabled = false;
        document.getElementById('stop-timer').disabled = true;
    }

    resetTimer() {
        this.stopTimer();
        const selectedTea = document.getElementById('tea-type').value;
        if (selectedTea && this.timers[selectedTea]) {
            this.timeLeft = this.timers[selectedTea];
            document.getElementById('time-left').textContent = this.formatTime(this.timeLeft);
            document.getElementById('start-timer').disabled = false;
        }
    }

    init() {
        document.getElementById('tea-type').onchange = () => this.resetTimer();
        document.getElementById('start-timer').onclick = () => this.startTimer();
        document.getElementById('stop-timer').onclick = () => this.stopTimer();
    }
}

// Enhanced Mobile menu functionality
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const closeIcon = document.getElementById('close-icon');
const body = document.body;

if (mobileMenuBtn && mobileMenu) {
    let isMenuOpen = false;
    
    mobileMenuBtn.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        
        if (isMenuOpen) {
            // Open menu
            mobileMenu.classList.remove('-translate-x-full');
            mobileMenu.classList.add('translate-x-0');
            menuIcon.classList.add('hidden');
            closeIcon.classList.remove('hidden');
            body.style.overflow = 'hidden';
        } else {
            // Close menu
            mobileMenu.classList.remove('translate-x-0');
            mobileMenu.classList.add('-translate-x-full');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
            body.style.overflow = 'auto';
        }
    });

    // Close mobile menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            isMenuOpen = false;
            mobileMenu.classList.remove('translate-x-0');
            mobileMenu.classList.add('-translate-x-full');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
            body.style.overflow = 'auto';
        });
    });
    
    // Close menu when clicking outside
    mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) {
            isMenuOpen = false;
            mobileMenu.classList.remove('translate-x-0');
            mobileMenu.classList.add('-translate-x-full');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
            body.style.overflow = 'auto';
        }
    });
}

// Enhanced navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('nav');
    if (window.scrollY > 50) {
        navbar.classList.add('bg-forest-green/98');
        navbar.classList.remove('bg-forest-green/95');
    } else {
        navbar.classList.add('bg-forest-green/95');
        navbar.classList.remove('bg-forest-green/98');
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Initialize features when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Add quiz to about section if there's a quiz container
    const quizContainer = document.getElementById('quiz-container');
    if (quizContainer) {
        const quiz = new TeaQuiz();
        quizContainer.innerHTML = quiz.createQuizHTML();
        quiz.init();
    }
    
    // Initialize product carousel
    const carousel = new ProductCarousel('product-carousel');
    carousel.init();
    
    // Add brewing timer if there's a timer container
    const timerContainer = document.getElementById('timer-container');
    if (timerContainer) {
        const timer = new BrewingTimer();
        timerContainer.innerHTML = timer.createTimerHTML();
        timer.init();
    }
});

// Export for potential use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TeaQuiz, ProductCarousel, BrewingTimer };
}