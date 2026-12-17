// ============================================
// ZAUL'S CIRCUMCISION - MINECRAFT THEME
// Interactive JavaScript
// ============================================

// ============ LOADING SCREEN ============
window.addEventListener('load', function() {
    setTimeout(function() {
        document.getElementById('loading-screen').classList.add('hidden');
        spawnParticles();
    }, 2000);
});

// Simulate loading progress
let loadProgress = 0;
const loadingBar = document.querySelector('.loading-bar');
const loadInterval = setInterval(function() {
    loadProgress += Math.random() * 30;
    if (loadProgress > 100) loadProgress = 100;
    loadingBar.style.width = loadProgress + '%';
    if (loadProgress >= 100) clearInterval(loadInterval);
}, 200);

// ============ NAVIGATION ============
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
let lastScroll = 0;

// Hamburger menu toggle
hamburger.addEventListener('click', function() {
    navLinks.classList.toggle('mobile-active');
});

// Hide/show navbar on scroll
window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 100) {
        navbar.classList.add('hidden');
    } else {
        navbar.classList.remove('hidden');
    }
    lastScroll = currentScroll;

    // Update active nav link
    updateActiveNavLink();
});

// Smooth scroll for nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
            navLinks.classList.remove('mobile-active');
        }
    });
});

// Update active nav link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// ============ COUNTDOWN TIMER ============
// Set event date (update this when date is confirmed)
const eventDate = new Date('2025-12-25T00:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = eventDate - now;

    if (distance < 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ============ ANIMATED COUNTERS ============
const statNumbers = document.querySelectorAll('.stat-number');
let countersStarted = false;

function startCounters() {
    if (countersStarted) return;
    countersStarted = true;

    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;

        const counterInterval = setInterval(function() {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(counterInterval);
            }
            stat.textContent = Math.floor(current);
        }, 30);
    });
}

// Start counters when about section is visible
const aboutSection = document.querySelector('.about-section');
const observerOptions = { threshold: 0.5 };

const sectionObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target === aboutSection) {
                startCounters();
            }
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

sectionObserver.observe(aboutSection);

// ============ GALLERY FILTER ============
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const filter = this.getAttribute('data-filter');

        galleryItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.classList.remove('hidden');
                item.style.animation = 'fadeIn 0.5s ease';
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// ============ RSVP FORM ============
const rsvpForm = document.getElementById('rsvpForm');
const rsvpSuccess = document.getElementById('rsvpSuccess');

rsvpForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(rsvpForm);
    const data = Object.fromEntries(formData);

    // Here you would typically send the data to a server
    console.log('RSVP Data:', data);

    // Show success message
    rsvpForm.style.display = 'none';
    rsvpSuccess.style.display = 'block';

    // Spawn celebration particles
    spawnCelebrationParticles();
});

function resetForm() {
    rsvpForm.reset();
    rsvpForm.style.display = 'block';
    rsvpSuccess.style.display = 'none';
}

// ============ WISH MODAL ============
const wishModal = document.getElementById('wishModal');
const wishForm = document.getElementById('wishForm');
const wishSuccess = document.getElementById('wishSuccess');

function openWishModal() {
    wishModal.classList.add('active');
    wishForm.style.display = 'block';
    wishSuccess.style.display = 'none';
}

function closeWishModal() {
    wishModal.classList.remove('active');
}

wishForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const wishData = {
        name: document.getElementById('wishName').value,
        message: document.getElementById('wishMessage').value
    };

    console.log('Wish Data:', wishData);

    wishForm.style.display = 'none';
    wishSuccess.style.display = 'block';

    setTimeout(function() {
        closeWishModal();
    }, 2000);
});

// ============ GIFT MODAL ============
const giftModal = document.getElementById('giftModal');

function openGiftModal() {
    giftModal.classList.add('active');
}

function closeGiftModal() {
    giftModal.classList.remove('active');
}

// Copy text function
function copyText(type) {
    let textToCopy = '';

    if (type === 'bank') {
        textToCopy = 'Bank: [Your Bank Name]\nAccount: [Account Number]\nName: [Account Holder]';
    } else if (type === 'wallet') {
        textToCopy = 'GCash: [Number]\nMaya: [Number]';
    }

    navigator.clipboard.writeText(textToCopy).then(function() {
        // Show copied feedback
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = 'COPIED!';
        btn.style.background = '#4CAF50';

        setTimeout(function() {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 2000);
    });
}

// Close modals when clicking outside
window.addEventListener('click', function(e) {
    if (e.target === wishModal) {
        closeWishModal();
    }
    if (e.target === giftModal) {
        closeGiftModal();
    }
});

// ============ MUSIC TOGGLE ============
const musicToggle = document.getElementById('musicToggle');
const musicIcon = musicToggle.querySelector('.music-icon');
const musicText = musicToggle.querySelector('.music-text');
let musicPlaying = false;
let audioContext = null;
let oscillator = null;

// Create simple Minecraft-style background music
function createMusic() {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();

    // Simple melody notes (Minecraft-style)
    const notes = [262, 294, 330, 349, 392, 440, 494, 523];
    let noteIndex = 0;

    function playNote() {
        if (!musicPlaying) return;

        oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = notes[noteIndex % notes.length];
        oscillator.type = 'square';

        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);

        noteIndex++;

        setTimeout(playNote, 400);
    }

    playNote();
}

musicToggle.addEventListener('click', function() {
    musicPlaying = !musicPlaying;

    if (musicPlaying) {
        musicIcon.textContent = '🎵';
        musicText.textContent = 'MUSIC ON';
        musicToggle.style.background = 'var(--mc-green)';
        createMusic();
    } else {
        musicIcon.textContent = '🔇';
        musicText.textContent = 'MUSIC OFF';
        musicToggle.style.background = 'var(--bg-card)';
        if (audioContext) {
            audioContext.close();
            audioContext = null;
        }
    }
});

// ============ PARTICLES ============
function spawnParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleEmojis = ['💎', '⭐', '✨', '🟩', '🔷', '🎮'];

    setInterval(function() {
        if (document.hidden) return;

        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = particleEmojis[Math.floor(Math.random() * particleEmojis.length)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = '100%';
        particle.style.animationDuration = (3 + Math.random() * 3) + 's';

        particlesContainer.appendChild(particle);

        setTimeout(function() {
            particle.remove();
        }, 6000);
    }, 500);
}

function spawnCelebrationParticles() {
    const particlesContainer = document.getElementById('particles');
    const celebrationEmojis = ['🎉', '🎊', '⭐', '💎', '✨', '🎈'];

    for (let i = 0; i < 20; i++) {
        setTimeout(function() {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.textContent = celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)];
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = '50%';
            particle.style.animationDuration = '2s';
            particle.style.fontSize = '24px';

            particlesContainer.appendChild(particle);

            setTimeout(function() {
                particle.remove();
            }, 2000);
        }, i * 100);
    }
}

// ============ SCROLL ANIMATIONS ============
const animatedElements = document.querySelectorAll('.event-card, .gallery-item, .gift-option, .about-card');

const animationObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            animationObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

animatedElements.forEach(el => {
    el.style.opacity = '0';
    animationObserver.observe(el);
});

// ============ KEYBOARD SHORTCUTS ============
document.addEventListener('keydown', function(e) {
    // Press M to toggle music
    if (e.key === 'm' || e.key === 'M') {
        musicToggle.click();
    }

    // Press Escape to close modals
    if (e.key === 'Escape') {
        closeWishModal();
        closeGiftModal();
    }
});

// ============ CONSOLE EASTER EGG ============
console.log('%c🎮 Welcome to Zaul\'s Circumcision Invitation! 🎮', 'color: #5B8C3E; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with ❤️ for Zaul\'s special day', 'color: #4DD0E1; font-size: 14px;');
console.log('%cPress M to toggle music!', 'color: #FFD700; font-size: 12px;');
