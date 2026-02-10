/* ============================================
   VALENTINE WRAPPED 2026 - APP LOGIC
   PREMIUM EDITION ✨ - INDONESIAN VERSION
   ============================================ */

// ============================================
// 🔧 EDIT DATA KAMU DI SINI!
// ============================================
const HARDCODED_DATA = {
    yourName: 'Zahrand',
    partnerName: 'Zahra',
    startDate: '2024-02-24',
    dateCount: 16,
    avgDateHours: 10,
    totalWaChats: 537158,            // TODO: ganti angka asli
    totalCalls: 28974687,              // Total huruf chattan
    miniNotes: 'Aku sayang banget sama wawak, semoga kita bisa terus bareng selamanya 💕',
    moments: [
        'Karaoke date karena bisa peluk pelukk wawakk🥰🥰',
        'Gameblink date karena bisaa eluss eluss dann spendingg time barengg wawakk👾👾',
        'Literally semuaa hal bersamaa wawakk❤️❤️'
    ],
    photos: [null, null, null]
};

// State
let currentSlide = 0;
const totalSlides = 13;
let userData = {};
let photoData = HARDCODED_DATA.photos;

// DOM Elements
const wrappedSection = document.getElementById('wrapped-section');
const slidesContainer = document.getElementById('slidesContainer');
const progressBar = document.getElementById('progressBar');
const restartBtn = document.getElementById('restartBtn');

// ============================================
// INITIALIZATION - AUTO START WITH HARDCODED DATA
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    createBlobs();
    setupSlideNavigation();
    setupRestartButton();

    // Auto-load hardcoded data and start wrapped immediately
    loadHardcodedData();
    calculateStats();
    populateSlides();
    currentSlide = 0;
    showSlide(currentSlide);
});

// ============================================
// LOAD HARDCODED DATA
// ============================================
function loadHardcodedData() {
    userData = {
        yourName: HARDCODED_DATA.yourName,
        partnerName: HARDCODED_DATA.partnerName,
        startDate: new Date(HARDCODED_DATA.startDate),
        dateCount: HARDCODED_DATA.dateCount,
        avgDateHours: HARDCODED_DATA.avgDateHours,
        totalWaChats: HARDCODED_DATA.totalWaChats,
        totalCalls: HARDCODED_DATA.totalCalls,
        miniNotes: HARDCODED_DATA.miniNotes,
        moments: HARDCODED_DATA.moments,
        photos: HARDCODED_DATA.photos
    };
}

// ============================================
// ANIMATED BACKGROUND BLOBS
// ============================================
function createBlobs() {
    const container = document.createElement('div');
    container.className = 'blob-container';
    container.innerHTML = `
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
        <div class="blob blob-3"></div>
    `;
    document.body.insertBefore(container, document.body.firstChild);
}


function calculateStats() {
    const now = new Date();
    const start = userData.startDate;
    const diffTime = Math.abs(now - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    let months = (now.getFullYear() - start.getFullYear()) * 12;
    months += now.getMonth() - start.getMonth();
    const years = Math.floor(months / 12);

    userData.stats = {
        days: diffDays,
        months: months,
        years: years,
        totalDateHours: Math.round(userData.dateCount * userData.avgDateHours)
    };

    userData.funComparison = generateFunComparison(userData.dateCount);
    userData.commentary = generateCommentary();
}

function generateFunComparison(dateCount) {
    return `${dateCount} chapter dalam kisah cinta kitaa 📖`;
}

// ============================================
// COMMENTARY GENERATOR
// ============================================
function generateCommentary() {
    const days = userData.stats.days;
    const avgH = userData.avgDateHours;
    const waChats = userData.totalWaChats;
    const calls = userData.totalCalls;
    const partnerName = userData.partnerName;

    return {
        days: `${days} hari dan masih counting... sampaii selamanyaa 💫`,
        avgHours: `${avgH} jam tiap ngedatee, waktu terasa cepat kalau bareng wawakk⏰`,
        dates: `setiap date punya storynyaa masing-masing WKWKWKWK📖`,
        waChats: `${waChats.toLocaleString()} pesan, dari "ohayoo cayaanggkuu cintakuuu" sampai "oyasumii yaww cayaanggkuu cintakuu" 💤`,
        calls: `Bisa bikin novel setebal kamus itu mah wakk ✍️`,
        silly: `893 chat bikinn skenario, wawak kerenn bangett 🤖`
    };
}

// ============================================
// POPULATE SLIDES WITH DATA
// ============================================
function populateSlides() {
    // Intro
    document.getElementById('displayYourName').textContent = userData.yourName;
    document.getElementById('displayPartnerName').textContent = userData.partnerName;

    // Days Together
    document.getElementById('daysTogether').setAttribute('data-target', userData.stats.days);
    document.getElementById('daysTogether').textContent = '0';
    document.getElementById('monthsTogether').textContent = userData.stats.months;
    document.getElementById('yearsTogether').textContent = userData.stats.years;
    document.getElementById('commentaryDays').textContent = userData.commentary.days;

    // Avg Dating Hours
    document.getElementById('displayAvgHours').textContent = userData.avgDateHours;
    document.getElementById('totalDateHours').textContent = userData.stats.totalDateHours.toLocaleString();
    document.getElementById('commentaryAvgHours').textContent = userData.commentary.avgHours;

    // Date Counter
    document.getElementById('displayDateCount').setAttribute('data-target', userData.dateCount);
    document.getElementById('displayDateCount').textContent = '0';
    document.getElementById('funComparison').textContent = userData.funComparison;
    document.getElementById('commentaryDates').textContent = userData.commentary.dates;

    // WA Chats
    document.getElementById('displayWaChats').setAttribute('data-target', userData.totalWaChats);
    document.getElementById('displayWaChats').textContent = '0';
    document.getElementById('commentaryWa').textContent = userData.commentary.waChats;

    // Total Calls
    document.getElementById('displayCalls').setAttribute('data-target', userData.totalCalls);
    document.getElementById('displayCalls').textContent = '0';
    document.getElementById('commentaryCalls').textContent = userData.commentary.calls;

    // SillyTavern (hardcoded 893)
    document.getElementById('displaySillyTavern').setAttribute('data-target', 893);
    document.getElementById('displaySillyTavern').textContent = '0';
    document.getElementById('commentarySilly').textContent = userData.commentary.silly;

    // Mini Notes
    document.getElementById('displayMiniNotes').textContent = userData.miniNotes;

    // Moments
    document.getElementById('displayMoment1').textContent = userData.moments[0];
    document.getElementById('displayMoment2').textContent = userData.moments[1];
    document.getElementById('displayMoment3').textContent = userData.moments[2];

}

function populateMemories() {
    const frames = ['memoryFrame1', 'memoryFrame2', 'memoryFrame3'];
    const imgs = ['memoryImg1', 'memoryImg2', 'memoryImg3'];
    const placeholders = [
        createPlaceholderSVG('💕', '#FF6B9D', '#C44569'),
        createPlaceholderSVG('✨', '#C44569', '#8B5CF6'),
        createPlaceholderSVG('💫', '#8B5CF6', '#FF6B9D')
    ];

    userData.photos.forEach((photo, i) => {
        const img = document.getElementById(imgs[i]);
        const frame = document.getElementById(frames[i]);
        if (photo) {
            img.src = photo;
            frame.classList.remove('placeholder');
        } else {
            img.src = placeholders[i];
            frame.classList.add('placeholder');
        }
    });
}

function createPlaceholderSVG(emoji, c1, c2) {
    return 'data:image/svg+xml,' + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
            <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${c1}"/>
            <stop offset="100%" style="stop-color:${c2}"/></linearGradient></defs>
            <rect fill="url(#g)" width="200" height="200"/>
            <text x="100" y="110" text-anchor="middle" fill="white" font-size="60">${emoji}</text>
        </svg>`
    );
}



// ============================================
// SLIDE NAVIGATION
// ============================================
function setupSlideNavigation() {
    slidesContainer.addEventListener('click', (e) => {
        if (e.target.closest('.restart-btn')) return;
        const clickX = e.clientX;
        const screenWidth = window.innerWidth;
        if (clickX < screenWidth / 3) {
            prevSlide();
        } else {
            nextSlide();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (!wrappedSection.classList.contains('active')) return;
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevSlide();
        }
    });

    let touchStartX = 0;
    slidesContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    slidesContainer.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
            diff > 0 ? nextSlide() : prevSlide();
        }
    }, { passive: true });
}

function showSlide(index, direction = 'right') {
    const slides = document.querySelectorAll('.slide');
    const exitClass = direction === 'right' ? 'slide-out-left' : 'slide-out-right';
    const enterClass = direction === 'right' ? 'slide-in-right' : 'slide-in-left';

    // Animate out the current active slide
    slides.forEach((slide, i) => {
        if (slide.classList.contains('active') && i !== index) {
            slide.classList.add(exitClass);
            slide.classList.remove('active');
            setTimeout(() => {
                slide.classList.remove(exitClass, 'slide-in-right', 'slide-in-left');
            }, 500);
        }
    });

    // Animate in the new slide
    setTimeout(() => {
        slides.forEach((slide, i) => {
            slide.classList.remove('slide-in-right', 'slide-in-left');

            if (i === index) {
                slide.classList.add('active', enterClass);

                // Trigger number animations for count-up slides
                if (i === 1) animateNumber('daysTogether');
                if (i === 3) animateNumber('displayDateCount');
                if (i === 4) animateNumber('displayWaChats');
                if (i === 5) animateNumber('displayCalls');
                if (i === 6) animateNumber('displaySillyTavern');

                // Trigger text animations
                triggerSlideAnimations(slide);
            }
        });
    }, 150);

    updateProgressBar();
}

function triggerSlideAnimations(slide) {
    const animItems = slide.querySelectorAll('.animate-item, .text-reveal');
    animItems.forEach(item => {
        item.style.animation = 'none';
        item.offsetHeight; // Trigger reflow
        item.style.animation = null;
    });
}

function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        showSlide(currentSlide, 'right');
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        showSlide(currentSlide, 'left');
    }
}

function updateProgressBar() {
    const progress = ((currentSlide + 1) / totalSlides) * 100;
    progressBar.style.width = `${progress}%`;
}

// ============================================
// NUMBER ANIMATION
// ============================================
function animateNumber(elementId) {
    const el = document.getElementById(elementId);
    const target = parseInt(el.getAttribute('data-target')) || 0;
    if (!target) return;

    const duration = 2000;
    const fps = 60;
    const increment = target / (duration / (1000 / fps));
    let current = 0;

    el.textContent = '0';

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = Math.floor(current).toLocaleString();
    }, 1000 / fps);
}

// ============================================
// RESTART BUTTON - replay from beginning
// ============================================
function setupRestartButton() {
    restartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentSlide = 0;
        showSlide(currentSlide);
    });
}
