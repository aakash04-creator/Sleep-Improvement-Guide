import { quizQuestions, calculateSleepScore } from './quiz.ts';
import { getSleepLogs, addSleepLog, deleteSleepLog, updateSleepChart } from './tracker.ts';
import { BoxBreathingAnimator } from './breathing.ts';

// ==========================================
// 1. Starry Night Sky Canvas Animation
// ==========================================
interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  speed: number;
  color: string;
}

function initStarrySky() {
  const canvas = document.getElementById('starsCanvas') as HTMLCanvasElement | null;
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let stars: Star[] = [];
  const starCount = 120;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    createStars();
  }

  function createStars() {
    if (!canvas) return;
    stars = [];
    const colors = ['#ffffff', '#e9d5ff', '#fed7aa', '#fef08a']; // white, soft purple, soft orange, soft yellow
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random(),
        speed: Math.random() * 0.02 + 0.005,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function animate() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const isLightMode = document.documentElement.classList.contains('light-theme');
    
    // If light mode, render fewer/softer stars so it looks clean, or just skip rendering
    if (!isLightMode) {
      stars.forEach(star => {
        ctx.save();
        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Shimmer effect
        star.alpha += star.speed;
        if (star.alpha > 1 || star.alpha < 0) {
          star.speed = -star.speed;
        }
      });
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  animate();
}

// ==========================================
// 2. Dark / Light Mode Toggle
// ==========================================
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggleBtn');
  if (!toggleBtn) return;

  // Load saved theme
  const savedTheme = localStorage.getItem('somnus-theme');
  if (savedTheme === 'light') {
    document.documentElement.classList.add('light-theme');
  }

  toggleBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('light-theme');
    const isLight = document.documentElement.classList.contains('light-theme');
    localStorage.setItem('somnus-theme', isLight ? 'light' : 'dark');
    
    // Redraw chart with updated colors
    updateSleepChart('sleepChart');
  });
}

// ==========================================
// 3. Navigation & Sticky Header
// ==========================================
function initNavigation() {
  const header = document.getElementById('header');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');

  if (!header || !mobileMenuBtn || !navMenu) return;

  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu when clicking a link
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuBtn.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// ==========================================
// 4. Scroll-Triggered Reveal Animations
// ==========================================
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once revealed
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    observer.observe(el);
  });
}

// ==========================================
// 5. Sleep Score Calculator Quiz
// ==========================================
function initQuiz() {
  const quizIntro = document.getElementById('quizIntro');
  const quizActive = document.getElementById('quizActive');
  const quizResults = document.getElementById('quizResults');
  
  const startQuizBtn = document.getElementById('startQuizBtn');
  const retakeQuizBtn = document.getElementById('retakeQuizBtn');
  
  const quizProgressBar = document.getElementById('quizProgressBar');
  const quizQuestionNum = document.getElementById('quizQuestionNum');
  const quizQuestionText = document.getElementById('quizQuestionText');
  const quizOptions = document.getElementById('quizOptions');
  
  const quizPrevBtn = document.getElementById('quizPrevBtn') as HTMLButtonElement | null;
  const quizNextBtn = document.getElementById('quizNextBtn') as HTMLButtonElement | null;

  const scoreNumber = document.getElementById('scoreNumber');
  const scoreCircle = document.getElementById('scoreCircle');
  const badgeCategory = document.getElementById('badgeCategory');
  const quizTipsList = document.getElementById('quizTipsList');

  if (!quizIntro || !quizActive || !quizResults || !startQuizBtn || !retakeQuizBtn || 
      !quizProgressBar || !quizQuestionNum || !quizQuestionText || !quizOptions || 
      !quizPrevBtn || !quizNextBtn || !scoreNumber || !scoreCircle || !badgeCategory || !quizTipsList) return;

  let currentQuestionIndex = 0;
  let answers: Record<string, number> = {};

  startQuizBtn.addEventListener('click', () => {
    quizIntro.style.display = 'none';
    quizActive.style.display = 'flex';
    currentQuestionIndex = 0;
    answers = {};
    renderQuestion();
  });

  retakeQuizBtn.addEventListener('click', () => {
    quizResults.style.display = 'none';
    quizIntro.style.display = 'block';
  });

  quizPrevBtn.addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      renderQuestion();
    }
  });

  quizNextBtn.addEventListener('click', () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      currentQuestionIndex++;
      renderQuestion();
    } else {
      showResults();
    }
  });

  function renderQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    if (!question) return;

    // Progress bar & counters
    const progressPercent = ((currentQuestionIndex) / quizQuestions.length) * 100;
    quizProgressBar!.style.width = `${progressPercent}%`;
    quizQuestionNum!.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
    quizQuestionText!.textContent = question.text;

    // Clear and build options
    quizOptions!.innerHTML = '';
    
    // Prev button state
    quizPrevBtn!.disabled = currentQuestionIndex === 0;

    // Next button state
    const savedAnswer = answers[question.id];
    quizNextBtn!.disabled = savedAnswer === undefined;
    if (currentQuestionIndex === quizQuestions.length - 1) {
      quizNextBtn!.textContent = 'Calculate Score';
    } else {
      quizNextBtn!.textContent = 'Next';
    }

    question.options.forEach((option, idx) => {
      const btn = document.createElement('button');
      btn.className = `quiz-option-btn ${savedAnswer === idx ? 'selected' : ''}`;
      btn.textContent = option.text;
      
      btn.addEventListener('click', () => {
        // Toggle selected state visual
        document.querySelectorAll('.quiz-option-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        
        // Save state
        answers[question.id] = idx;
        quizNextBtn!.disabled = false;
      });

      quizOptions!.appendChild(btn);
    });
  }

  function showResults() {
    quizProgressBar!.style.width = '100%';
    quizActive!.style.display = 'none';
    quizResults!.style.display = 'block';

    const result = calculateSleepScore(answers);

    // Animate score reading
    let count = 0;
    const duration = 1200; // ms
    const increment = Math.ceil(result.score / (duration / 16)); // ~60fps
    
    const timer = setInterval(() => {
      count += increment;
      if (count >= result.score) {
        count = result.score;
        clearInterval(timer);
      }
      scoreNumber!.textContent = count.toString();
    }, 16);

    // Apply color-coded categories & badges
    badgeCategory!.textContent = result.category;
    badgeCategory!.style.backgroundColor = result.badgeColor;
    scoreCircle!.style.borderColor = result.badgeColor;

    // Render personalized recommendations
    quizTipsList!.innerHTML = '';
    result.tips.forEach(tip => {
      const li = document.createElement('li');
      li.textContent = tip;
      quizTipsList!.appendChild(li);
    });
  }
}

// ==========================================
// 6. Sleep Tips Grid Filter
// ==========================================
function initTipsFilter() {
  const filtersContainer = document.getElementById('tipsFilters');
  const cards = document.querySelectorAll('.tip-card');

  if (!filtersContainer || cards.length === 0) return;

  const buttons = filtersContainer.querySelectorAll('.filter-btn');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button style
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');
      
      // Filter cards
      cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.classList.remove('hidden');
          // Trigger slight fade-in animation
          const htmlCard = card as HTMLElement;
          htmlCard.style.animation = 'none';
          void htmlCard.offsetHeight; // trigger reflow
          htmlCard.style.animation = 'fadeIn 0.5s ease-in-out';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

// ==========================================
// 7. Sleep Tracker Form & History
// ==========================================
function initSleepTracker() {
  const form = document.getElementById('sleepLogForm') as HTMLFormElement | null;
  const ratingStars = document.getElementById('ratingStars');
  const tableBody = document.getElementById('trackerTableBody');
  const noHistoryMsg = document.getElementById('noHistoryMsg');

  if (!form || !ratingStars || !tableBody || !noHistoryMsg) return;

  let selectedRating = 1;

  // Star Rating interactions
  const starBtns = ratingStars.querySelectorAll('.star-btn');
  starBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const rating = parseInt(btn.getAttribute('data-rating') || '1');
      selectedRating = rating;

      starBtns.forEach(b => {
        const r = parseInt(b.getAttribute('data-rating') || '1');
        if (r <= rating) {
          b.classList.add('active');
        } else {
          b.classList.remove('active');
        }
      });
    });
  });

  // Set default date input to today (YYYY-MM-DD)
  const dateInput = document.getElementById('logDate') as HTMLInputElement | null;
  if (dateInput) {
    const today = new Date();
    // Offset local timezone issues to format properly as YYYY-MM-DD
    const offsetDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000);
    dateInput.value = offsetDate.toISOString().split('T')[0];
  }

  // Handle log submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const dateVal = (document.getElementById('logDate') as HTMLInputElement).value;
    const bedtimeVal = (document.getElementById('logBedtime') as HTMLInputElement).value;
    const wakeTimeVal = (document.getElementById('logWakeTime') as HTMLInputElement).value;

    addSleepLog({
      date: dateVal,
      bedtime: bedtimeVal,
      wakeTime: wakeTimeVal,
      quality: selectedRating
    });

    // Reset fields except Date
    (document.getElementById('logBedtime') as HTMLInputElement).value = '';
    (document.getElementById('logWakeTime') as HTMLInputElement).value = '';
    
    // Reset stars rating to 1
    selectedRating = 1;
    starBtns.forEach((b, idx) => {
      if (idx === 0) b.classList.add('active');
      else b.classList.remove('active');
    });

    // Refresh display
    renderTrackerHistory();
    updateSleepChart('sleepChart');
  });

  function renderTrackerHistory() {
    const logs = getSleepLogs();
    
    // Sort descending (newest logged session first) for the history table list
    const sortedLogsDesc = [...logs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    tableBody!.innerHTML = '';

    if (sortedLogsDesc.length === 0) {
      noHistoryMsg!.style.display = 'block';
      return;
    } else {
      noHistoryMsg!.style.display = 'none';
    }

    sortedLogsDesc.forEach(log => {
      const tr = document.createElement('tr');

      // Format Date
      const d = new Date(log.date);
      const dateStr = d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });

      // Generate quality stars string
      let stars = '';
      for (let i = 1; i <= 5; i++) {
        stars += i <= log.quality ? '★' : '☆';
      }

      tr.innerHTML = `
        <td>${dateStr}</td>
        <td>${log.bedtime}</td>
        <td>${log.wakeTime}</td>
        <td><strong>${log.duration} hrs</strong></td>
        <td><span class="rating-badge">${stars}</span></td>
        <td>
          <button class="delete-log-btn" data-id="${log.id}" aria-label="Delete log">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
          </button>
        </td>
      `;

      // Wire delete button
      const delBtn = tr.querySelector('.delete-log-btn');
      if (delBtn) {
        delBtn.addEventListener('click', () => {
          const id = delBtn.getAttribute('data-id');
          if (id) {
            deleteSleepLog(id);
            renderTrackerHistory();
            updateSleepChart('sleepChart');
          }
        });
      }

      tableBody!.appendChild(tr);
    });
  }

  // Initial load
  renderTrackerHistory();
  updateSleepChart('sleepChart');
}

// ==========================================
// 8. Relaxation Accordion
// ==========================================
function initAccordion() {
  const headers = document.querySelectorAll('.accordion-header');

  headers.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const content = header.nextElementSibling as HTMLElement | null;
      if (!item || !content) return;

      const isActive = item.classList.contains('active');

      // Collapse all accordion items first
      document.querySelectorAll('.accordion-item').forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherContent = otherItem.querySelector('.accordion-content') as HTMLElement | null;
        if (otherContent) {
          otherContent.style.maxHeight = '0';
        }
      });

      // Expand clicked one if it wasn't active
      if (!isActive) {
        item.classList.add('active');
        content.style.maxHeight = `${content.scrollHeight}px`;
      }
    });
  });

  // Initialize the first one as active on page load
  const firstActiveItem = document.querySelector('.accordion-item.active');
  if (firstActiveItem) {
    const firstActiveContent = firstActiveItem.querySelector('.accordion-content') as HTMLElement | null;
    if (firstActiveContent) {
      firstActiveContent.style.maxHeight = `${firstActiveContent.scrollHeight}px`;
    }
  }
}

// ==========================================
// 9. Box Breathing Animator Hook
// ==========================================
function initBreathingAnimator() {
  const box = document.getElementById('breathingBox');
  const timer = document.getElementById('breathingTimer');
  const instruction = document.getElementById('breathingInstruction');
  const startBtn = document.getElementById('breathingStartBtn');
  const resetBtn = document.getElementById('breathingResetBtn');

  const indicators = {
    inhale: document.getElementById('indicator-inhale'),
    holdFull: document.getElementById('indicator-holdFull'),
    exhale: document.getElementById('indicator-exhale'),
    holdEmpty: document.getElementById('indicator-holdEmpty')
  };

  if (!box || !timer || !instruction || !startBtn || !resetBtn || 
      !indicators.inhale || !indicators.holdFull || !indicators.exhale || !indicators.holdEmpty) return;

  const animator = new BoxBreathingAnimator(
    box,
    timer,
    instruction,
    indicators as Record<string, HTMLElement>
  );

  startBtn.addEventListener('click', () => {
    if (animator.getStatus()) {
      animator.pause();
      startBtn.textContent = 'Resume Animator';
      startBtn.classList.remove('btn-secondary');
      startBtn.classList.add('btn-primary');
    } else {
      animator.start();
      startBtn.textContent = 'Pause Animator';
      startBtn.classList.remove('btn-primary');
      startBtn.classList.add('btn-secondary');
    }
  });

  resetBtn.addEventListener('click', () => {
    animator.reset();
    startBtn.textContent = 'Start Animator';
    startBtn.classList.remove('btn-secondary');
    startBtn.classList.add('btn-primary');
  });
}

// ==========================================
// 10. Sleep Myths vs Facts Flippers
// ==========================================
function initMythsFlippers() {
  const cards = document.querySelectorAll('.flip-card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });
  });
}

// ==========================================
// DOM Content Loaded Initializer
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initStarrySky();
  initThemeToggle();
  initNavigation();
  initScrollReveal();
  initQuiz();
  initTipsFilter();
  initSleepTracker();
  initAccordion();
  initBreathingAnimator();
  initMythsFlippers();
});
