/**
 * Aristote Website - JavaScript
 * Smooth scrolling, animations, modal focus mode, and quiz
 */

document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const fadeElements = document.querySelectorAll('.fade-in');
    const themeToggle = document.getElementById('theme-toggle');
    const scrollProgress = document.getElementById('scroll-progress');
    const easterEggBtn = document.getElementById('easter-egg-btn');

    // ===================================
    // Theme Toggle (Dark Mode)
    // ===================================
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // ===================================
    // Scroll Progress Indicator
    // ===================================
    if (scrollProgress) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            scrollProgress.style.width = scrollPercent + '%';
        });
    }

    // ===================================
    // Easter Egg - Konami Code (Desktop)
    // ===================================
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateEasterEgg();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });

    // ===================================
    // Easter Egg - Triple Tap (Mobile)
    // ===================================
    let tapCount = 0;
    let tapTimer = null;

    if (easterEggBtn) {
        easterEggBtn.addEventListener('click', () => {
            tapCount++;
            if (tapCount === 1) {
                tapTimer = setTimeout(() => {
                    tapCount = 0;
                }, 500);
            }
            if (tapCount === 3) {
                clearTimeout(tapTimer);
                tapCount = 0;
                activateEasterEgg();
            }
        });
    }

    function activateEasterEgg() {
        // Create Aristotle emoji that rises from bottom
        const aristotle = document.createElement('div');
        aristotle.className = 'aristotle-appears';
        aristotle.innerHTML = '🏛️';
        document.body.appendChild(aristotle);

        // Add rainbow glow to body
        document.body.classList.add('easter-egg-active');

        // Show philosophical message
        const message = document.createElement('div');
        message.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:linear-gradient(135deg,#C9A962,#D4B872);color:#1A2642;padding:2rem 3rem;border-radius:20px;font-size:1.5rem;font-family:Playfair Display,serif;z-index:10000;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,0.3);max-width:90vw;';
        message.innerHTML = '« Tous les hommes désirent naturellement savoir »<br><span style="font-size:1rem;opacity:0.7;">— Aristote, Métaphysique</span>';
        document.body.appendChild(message);

        // Play a subtle vibration on mobile if available
        if (navigator.vibrate) {
            navigator.vibrate([100, 50, 100]);
        }

        // Clean up after animation
        setTimeout(() => {
            aristotle.remove();
            message.remove();
            document.body.classList.remove('easter-egg-active');
        }, 4000);
    }

    // ===================================
    // Navbar Scroll Effect
    // ===================================
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // ===================================
    // Mobile Menu Toggle
    // ===================================
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });

    // ===================================
    // Smooth Scroll for Anchor Links
    // ===================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===================================
    // Fade-in Animation on Scroll
    // ===================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    fadeElements.forEach(element => {
        observer.observe(element);
    });

    // ===================================
    // Parallax Effect for Hero
    // ===================================
    const hero = document.querySelector('.hero-content');

    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                hero.style.transform = `translateY(${scrolled * 0.3}px)`;
                hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
            }
        });
    }

    // ===================================
    // Modal / Focus Mode
    // ===================================
    const modalOverlay = document.getElementById('modal-overlay');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');
    const focusableCards = document.querySelectorAll('[data-focusable]');

    function openModal(content) {
        modalBody.innerHTML = content;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    focusableCards.forEach(card => {
        card.addEventListener('click', () => {
            // Clone the card content for the modal
            const clone = card.cloneNode(true);
            clone.removeAttribute('data-focusable');
            clone.classList.remove('fade-in', 'visible');
            openModal(clone.innerHTML);
        });
    });

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // ===================================
    // Quiz System
    // ===================================
    const quizQuestions = [
        { q: "En quelle année Aristote est-il né ?", options: ["384 av. J.-C.", "469 av. J.-C.", "427 av. J.-C.", "322 av. J.-C."], correct: 0 },
        { q: "Où Aristote est-il né ?", options: ["Athènes", "Stagire", "Sparte", "Milet"], correct: 1 },
        { q: "Quel était le métier du père d'Aristote ?", options: ["Philosophe", "Marchand", "Médecin", "Sculpteur"], correct: 2 },
        { q: "Combien d'années Aristote a-t-il passé à l'Académie de Platon ?", options: ["10 ans", "15 ans", "20 ans", "25 ans"], correct: 2 },
        { q: "Qui Aristote a-t-il eu comme élève célèbre ?", options: ["Jules César", "Alexandre le Grand", "Périclès", "Démosthène"], correct: 1 },
        { q: "Comment s'appelle l'école fondée par Aristote ?", options: ["L'Académie", "Le Lycée", "Le Portique", "Le Jardin"], correct: 1 },
        { q: "Quelle est la doctrine éthique centrale d'Aristote ?", options: ["L'hédonisme", "Le stoïcisme", "Le juste milieu", "L'ascétisme"], correct: 2 },
        { q: "Comment Aristote définit-il le bonheur ?", options: ["Absence de douleur", "Activité de l'âme conforme à la vertu", "Accumulation de richesses", "Plaisir des sens"], correct: 1 },
        { q: "Quel terme grec désigne le bonheur selon Aristote ?", options: ["Logos", "Eudaimonia", "Arete", "Phronesis"], correct: 1 },
        { q: "Selon Aristote, l'homme est un animal...", options: ["Rationnel", "Politique", "Social", "Moral"], correct: 1 },
        { q: "Combien de causes Aristote identifie-t-il pour expliquer les choses ?", options: ["2", "3", "4", "5"], correct: 2 },
        { q: "Quelle cause répond à la question 'de quoi c'est fait' ?", options: ["Cause formelle", "Cause efficiente", "Cause matérielle", "Cause finale"], correct: 2 },
        { q: "Quelle cause répond à la question 'pour quoi c'est fait' ?", options: ["Cause formelle", "Cause efficiente", "Cause matérielle", "Cause finale"], correct: 3 },
        { q: "Comment s'appelle l'ensemble des traités de logique d'Aristote ?", options: ["Métaphysique", "Organon", "Éthique", "Politique"], correct: 1 },
        { q: "Qu'est-ce qu'un syllogisme ?", options: ["Une figure de style", "Un type de raisonnement logique", "Une question philosophique", "Un paradoxe"], correct: 1 },
        { q: "Quel ouvrage d'Aristote traite de l'art dramatique ?", options: ["La Rhétorique", "La Poétique", "L'Éthique", "La Politique"], correct: 1 },
        { q: "Qu'est-ce que la catharsis selon Aristote ?", options: ["Un type de tragédie", "La purification des passions", "Un style d'écriture", "Un genre théâtral"], correct: 1 },
        { q: "Combien d'espèces animales Aristote a-t-il décrit environ ?", options: ["100", "250", "500", "1000"], correct: 2 },
        { q: "Quel type de gouvernement Aristote considère-t-il comme le meilleur ?", options: ["La tyrannie", "La démocratie pure", "Une constitution mixte", "L'oligarchie"], correct: 2 },
        { q: "Comment s'appelle le fils d'Aristote à qui il dédie son Éthique ?", options: ["Alexandre", "Nicomaque", "Théophraste", "Platon"], correct: 1 },
        { q: "Pourquoi Aristote a-t-il quitté Athènes à la fin de sa vie ?", options: ["Pour voyager", "Pour fuir une accusation d'impiété", "Pour enseigner ailleurs", "Pour des raisons de santé"], correct: 1 },
        { q: "Où Aristote est-il mort ?", options: ["Athènes", "Stagire", "Chalcis", "Macédoine"], correct: 2 },
        { q: "Quel philosophe était le maître d'Aristote ?", options: ["Socrate", "Platon", "Pythagore", "Héraclite"], correct: 1 },
        { q: "Que signifie 'zoon politikon' ?", options: ["Animal sauvage", "Animal politique", "Être rationnel", "Citoyen libre"], correct: 1 },
        { q: "Quelle méthode Aristote privilégie-t-il pour la connaissance ?", options: ["La révélation", "L'intuition pure", "L'observation empirique", "La méditation"], correct: 2 },
        { q: "Selon Aristote, la vertu s'acquiert par...", options: ["La naissance", "L'habitude et l'exercice", "La révélation divine", "La richesse"], correct: 1 },
        { q: "Quel concept désigne l'excellence ou la vertu en grec ?", options: ["Logos", "Pathos", "Arete", "Ethos"], correct: 2 },
        { q: "Qu'étudie la métaphysique selon Aristote ?", options: ["Les nombres", "L'être en tant qu'être", "Les étoiles", "La morale"], correct: 1 },
        { q: "Le Lycée tire son nom de quel dieu ?", options: ["Zeus", "Apollon Lycien", "Athéna", "Hermès"], correct: 1 },
        { q: "Comment appelle-t-on l'école d'Aristote à cause de ses promenades ?", options: ["Académie", "Stoa", "Peripatos", "Agora"], correct: 2 },
        { q: "Quel roi a confié à Aristote l'éducation de son fils ?", options: ["Alexandre", "Philippe II", "Amyntas III", "Persée"], correct: 1 },
        { q: "Le courage selon Aristote est le juste milieu entre...", options: ["Joie et tristesse", "Lâcheté et témérité", "Amour et haine", "Richesse et pauvreté"], correct: 1 },
        { q: "Quelle est la cause efficiente d'une statue de bronze ?", options: ["Le bronze", "La forme de la statue", "Le sculpteur", "Honorer un dieu"], correct: 2 },
        { q: "Aristote critiquait quelle théorie de Platon ?", options: ["La République", "La théorie des Idées", "Le mythe de la caverne", "Le Banquet"], correct: 1 },
        { q: "Pour Aristote, qu'est-ce qui distingue l'homme des autres animaux ?", options: ["La force", "Le logos (raison/langage)", "La vitesse", "La vue"], correct: 1 },
        { q: "Quel élève d'Aristote lui a succédé à la tête du Lycée ?", options: ["Platon", "Théophraste", "Épicure", "Zénon"], correct: 1 },
        { q: "La phronesis désigne...", options: ["La force physique", "La sagesse pratique", "La beauté", "La richesse"], correct: 1 },
        { q: "Combien de temps Aristote a-t-il enseigné à Alexandre ?", options: ["1 an", "3 ans", "5 ans", "10 ans"], correct: 1 },
        { q: "La générosité selon Aristote est le milieu entre...", options: ["Courage et lâcheté", "Avarice et prodigalité", "Orgueil et humilité", "Joie et tristesse"], correct: 1 },
        { q: "Quel traité d'Aristote étudie les formes de gouvernement ?", options: ["L'Éthique", "La Métaphysique", "La Politique", "La Rhétorique"], correct: 2 },
        { q: "Alexandre envoyait à Aristote des spécimens de...", options: ["Minéraux", "Plantes et animaux", "Œuvres d'art", "Manuscrits"], correct: 1 },
        { q: "La substance selon Aristote est...", options: ["Ce qui existe par soi-même", "Une illusion", "Une idée abstraite", "Un élément chimique"], correct: 0 },
        { q: "Quel âge avait Aristote quand il a rejoint l'Académie ?", options: ["12 ans", "17 ans", "21 ans", "25 ans"], correct: 1 },
        { q: "L'acte et la puissance sont des concepts de...", options: ["L'éthique", "La métaphysique", "La politique", "La poétique"], correct: 1 },
        { q: "Aristote considère que le bonheur est le bien...", options: ["Relatif", "Suprême", "Illusoire", "Secondaire"], correct: 1 },
        { q: "Quelle citation célèbre ouvre la Métaphysique ?", options: ["Je pense donc je suis", "Tous les hommes désirent naturellement savoir", "Connais-toi toi-même", "L'homme est la mesure de toute chose"], correct: 1 },
        { q: "À quel âge Aristote est-il mort ?", options: ["52 ans", "62 ans", "72 ans", "82 ans"], correct: 1 },
        { q: "Aristote a influencé la philosophie pendant combien de siècles ?", options: ["5 siècles", "10 siècles", "Plus de 20 siècles", "3 siècles"], correct: 2 },
        { q: "Quel philosophe a dit 'Platon m'est cher, mais la vérité...' ?", options: ["Socrate", "Aristote", "Épicure", "Marc Aurèle"], correct: 1 },
        { q: "Quelle vertu intellectuelle permet de bien délibérer ?", options: ["Le courage", "La tempérance", "La prudence (phronesis)", "La justice"], correct: 2 }
    ];

    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;

    const quizStart = document.getElementById('quiz-start');
    const quizGame = document.getElementById('quiz-game');
    const quizResults = document.getElementById('quiz-results');
    const startQuizBtn = document.getElementById('start-quiz');
    const restartQuizBtn = document.getElementById('restart-quiz');
    const questionEl = document.getElementById('quiz-question');
    const answersEl = document.getElementById('quiz-answers');
    const progressFill = document.getElementById('quiz-progress-fill');
    const progressText = document.getElementById('quiz-progress-text');
    const feedbackEl = document.getElementById('quiz-feedback');
    const scoreEl = document.getElementById('quiz-score');
    const resultMessage = document.getElementById('quiz-result-message');
    const resultDescription = document.getElementById('quiz-result-description');

    function shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    function selectRandomQuestions() {
        const shuffled = shuffleArray(quizQuestions);
        return shuffled.slice(0, 10);
    }

    function startQuiz() {
        currentQuestions = selectRandomQuestions();
        currentQuestionIndex = 0;
        score = 0;
        quizStart.style.display = 'none';
        quizResults.style.display = 'none';
        quizGame.style.display = 'block';
        showQuestion();
    }

    function showQuestion() {
        const question = currentQuestions[currentQuestionIndex];
        questionEl.textContent = question.q;

        // Update progress
        progressFill.style.width = `${((currentQuestionIndex + 1) / 10) * 100}%`;
        progressText.textContent = `Question ${currentQuestionIndex + 1}/10`;

        // Clear previous answers
        answersEl.innerHTML = '';
        feedbackEl.className = 'quiz-feedback';
        feedbackEl.textContent = '';

        // Shuffle options for variety
        const optionIndices = [0, 1, 2, 3];
        const shuffledIndices = shuffleArray(optionIndices);

        shuffledIndices.forEach(originalIndex => {
            const btn = document.createElement('button');
            btn.className = 'quiz-answer-btn';
            btn.textContent = question.options[originalIndex];
            btn.dataset.index = originalIndex;
            btn.addEventListener('click', () => selectAnswer(originalIndex, question.correct));
            answersEl.appendChild(btn);
        });
    }

    function selectAnswer(selectedIndex, correctIndex) {
        const buttons = answersEl.querySelectorAll('.quiz-answer-btn');

        buttons.forEach(btn => {
            btn.disabled = true;
            const btnIndex = parseInt(btn.dataset.index);
            if (btnIndex === correctIndex) {
                btn.classList.add('correct');
            } else if (btnIndex === selectedIndex) {
                btn.classList.add('incorrect');
            }
        });

        if (selectedIndex === correctIndex) {
            score++;
            feedbackEl.textContent = '✓ Bonne réponse !';
            feedbackEl.className = 'quiz-feedback show correct';
        } else {
            feedbackEl.textContent = '✗ Mauvaise réponse';
            feedbackEl.className = 'quiz-feedback show incorrect';
        }

        // Move to next question after delay
        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < 10) {
                showQuestion();
            } else {
                showResults();
            }
        }, 1500);
    }

    function showResults() {
        quizGame.style.display = 'none';
        quizResults.style.display = 'block';
        scoreEl.textContent = score;

        if (score >= 9) {
            resultMessage.textContent = 'Excellent !';
            resultDescription.textContent = 'Vous êtes un véritable expert d\'Aristote !';
        } else if (score >= 7) {
            resultMessage.textContent = 'Très bien !';
            resultDescription.textContent = 'Vous connaissez bien la philosophie aristotélicienne.';
        } else if (score >= 5) {
            resultMessage.textContent = 'Bien !';
            resultDescription.textContent = 'Vous avez de bonnes bases sur Aristote.';
        } else if (score >= 3) {
            resultMessage.textContent = 'Pas mal !';
            resultDescription.textContent = 'Continuez à explorer la pensée d\'Aristote.';
        } else {
            resultMessage.textContent = 'À revoir !';
            resultDescription.textContent = 'Relisez le site pour mieux connaître Aristote !';
        }
    }

    if (startQuizBtn) {
        startQuizBtn.addEventListener('click', startQuiz);
    }

    if (restartQuizBtn) {
        restartQuizBtn.addEventListener('click', () => {
            quizResults.style.display = 'none';
            quizStart.style.display = 'block';
        });
    }
});
