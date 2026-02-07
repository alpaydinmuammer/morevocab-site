document.addEventListener('DOMContentLoaded', () => {

    // ========================================
    // SMOOTH SCROLLING
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ========================================
    // NAVBAR SCROLL EFFECT
    // ========================================
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ========================================
    // SCROLL REVEAL ANIMATIONS
    // ========================================
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all elements with .scroll-reveal class
    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });

    // ========================================
    // INTERNATIONALIZATION (i18n)
    // ========================================
    const translations = {
        tr: {
            nav_download: "İndir",
            hero_badge: "✨ Günde 5 Dakika Ayır",
            hero_title_prefix: "Kelime Hazneni",
            hero_title_highlight: "Geliştir!",
            hero_subtitle: "Biliyorsan sağa, bilmiyorsan sola kaydır. Akıllı algoritmamız sana belirli sıklıklarla bilmediğin kelimeleri tekrar göstersin.",
            stat_modes: "Oyun Modu",
            stat_words: "Kelime",
            stat_stars: "Yıldız",
            feat_title_prefix: "Neden",
            feat_title_highlight: "More Vocab?",
            feat_subtitle: "Öğrenme sürecini eğlenceli hale getiren özellikler",
            feat_1_title: "Kaydırarak Öğren",
            feat_1_desc: "Tinder stili kaydırma mekaniği ile pratik yap",
            feat_2_title: "Yanlışlarım Defteri",
            feat_2_desc: "Bilmediğin kelimeler otomatik kaydedilir",
            feat_3_title: "Arcade Modu",
            feat_3_desc: "5 farklı mini oyunla eğlenerek öğren",
            feat_4_title: "Uygun Desteyi Seç",
            feat_4_desc: "Seviyene uygun kelime destelerini keşfet",
            cta_title: "Hemen Öğrenmeye Başla",
            cta_desc: "İngilizce kelime hazineni geliştirmek hiç bu kadar keyifli olmamıştı.",
            stat_active_users: "Anlık Aktif Kullanıcı"
        },
        en: {
            nav_download: "Download",
            hero_badge: "✨ Spend 5 Minutes a Day",
            hero_title_prefix: "Expand Your",
            hero_title_highlight: "Vocabulary!",
            hero_subtitle: "Swipe right if you know it, left if you don't. Our smart algorithm re-shows words you don't know at optimal intervals.",
            stat_modes: "Game Modes",
            stat_words: "Words",
            stat_stars: "Rating",
            feat_title_prefix: "Why",
            feat_title_highlight: "More Vocab?",
            feat_subtitle: "Features that make the learning process fun",
            feat_1_title: "Swipe to Learn",
            feat_1_desc: "Practice with Tinder-style swipe mechanics",
            feat_2_title: "Mistakes Notebook",
            feat_2_desc: "Unknown words are saved automatically",
            feat_3_title: "Arcade Mode",
            feat_3_desc: "Learn while having fun with 5 mini-games",
            feat_4_title: "Choose Your Deck",
            feat_4_desc: "Discover word decks suitable for your level",
            cta_title: "Start Learning Now",
            cta_desc: "Improving your English vocabulary has never been this enjoyable.",
            stat_active_users: "Live Active Users"
        }
    };

    // ========================================
    // LIVE USER COUNTER FLUCTUATION
    // ========================================
    const liveUserCounter = document.getElementById('live-user-count');
    let currentUsers = 28;
    const MIN_USERS = 15;
    const MAX_USERS = 50;

    function fluctuateUsers() {
        if (!liveUserCounter) return;

        // Random +1 or -1
        const change = Math.random() < 0.5 ? -1 : 1;
        currentUsers = Math.max(MIN_USERS, Math.min(MAX_USERS, currentUsers + change));
        liveUserCounter.textContent = currentUsers;
    }

    // Start fluctuation every 2 seconds
    if (liveUserCounter) {
        setInterval(fluctuateUsers, 2000);
    }

    // ========================================
    // LANGUAGE TOGGLE LOGIC
    // ========================================
    // ========================================
    // LANGUAGE TOGGLE LOGIC
    // ========================================
    const langToggleWrapper = document.getElementById('lang-toggle-component');

    // Load saved language or default to TR
    let currentLang = localStorage.getItem('morevocab_lang') || 'tr';

    // Function to update the VISUAL state of the toggle (Track & Handle)
    function updateToggleVisuals(lang) {
        if (lang === 'en') {
            langToggleWrapper.classList.add('u-en');
            langToggleWrapper.classList.remove('u-tr');
        } else {
            langToggleWrapper.classList.add('u-tr');
            langToggleWrapper.classList.remove('u-en');
        }
    }

    // Function to update the TEXT content of the page
    function updateContent(lang) {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });
    }

    // Initialize state on load
    updateToggleVisuals(currentLang);
    updateContent(currentLang);

    // Event listener for language toggle with Transition Animation
    langToggleWrapper.addEventListener('click', () => {
        // Toggle language state
        currentLang = currentLang === 'tr' ? 'en' : 'tr';

        // 1. Update visual toggle state immediately for responsiveness
        updateToggleVisuals(currentLang);

        // 2. Start Transition Animation (Blur/Fade Out)
        document.body.classList.add('content-switching');

        // 3. Wait for fade-out (300ms), then update text and fade-in
        setTimeout(() => {
            updateContent(currentLang);

            // Short delay to ensure DOM update is registered before fading back in
            requestAnimationFrame(() => {
                document.body.classList.remove('content-switching');
            });

            // Save preference
            localStorage.setItem('morevocab_lang', currentLang);
        }, 300); // 300ms matches CSS transition duration
    });

    // ========================================
    // TINDER-STYLE CARD STACK SYSTEM
    // ========================================

    const cardStack = document.querySelector('.mock-card-stack');
    const cards = Array.from(document.querySelectorAll('.mock-card'));
    let currentIndex = 0;
    let isAnimating = false;

    // Position cards in stack
    function positionCards() {
        cards.forEach((card, i) => {
            // Calculate position relative to current card
            const relativePos = (i - currentIndex + cards.length) % cards.length;

            card.classList.remove('active');

            if (relativePos === 0) {
                // Front card
                card.style.transform = 'translateY(0) scale(1)';
                card.style.opacity = '1';
                card.style.zIndex = '3';
                card.classList.add('active');
            } else if (relativePos === 1) {
                // Second card (behind)
                card.style.transform = 'translateY(8px) scale(0.96)';
                card.style.opacity = '1';
                card.style.zIndex = '2';
            } else if (relativePos === 2) {
                // Third card (back)
                card.style.transform = 'translateY(16px) scale(0.92)';
                card.style.opacity = '1';
                card.style.zIndex = '1';
            } else {
                // Hidden cards
                card.style.transform = 'translateY(24px) scale(0.88)';
                card.style.opacity = '1';
                card.style.zIndex = '0';
            }
        });
    }

    // Swipe animation
    function swipeCard(direction) {
        if (isAnimating) return;
        isAnimating = true;

        const currentCard = cards[currentIndex];
        const xMove = direction === 'right' ? 280 : -280;
        const rotate = direction === 'right' ? 30 : -30;

        // Keep swiping card on top during animation
        currentCard.style.zIndex = '10';
        currentCard.style.transition = 'transform 0.4s ease-out, opacity 0.4s ease-out';
        currentCard.style.transform = `translateX(${xMove}px) rotate(${rotate}deg)`;
        currentCard.style.opacity = '0';

        // Move to next card
        currentIndex = (currentIndex + 1) % cards.length;

        // After swipe animation, reposition all cards
        setTimeout(() => {
            // Reset swiped card without animation
            currentCard.style.transition = 'none';
            currentCard.style.transform = 'translateY(24px) scale(0.88)';

            // Re-enable transitions and position all cards
            setTimeout(() => {
                cards.forEach(card => {
                    card.style.transition = 'transform 0.35s ease, opacity 0.35s ease';
                });
                positionCards();
                isAnimating = false;
            }, 50);
        }, 400);
    }

    // Event delegation for button clicks
    cardStack.addEventListener('click', (e) => {
        const btn = e.target.closest('.mock-btn');
        if (!btn) return;

        if (btn.classList.contains('like')) {
            swipeCard('right');
        } else if (btn.classList.contains('deny')) {
            swipeCard('left');
        }
    });

    // Initialize card positions
    positionCards();
    // ========================================
    // COUNTER ANIMATION (Global Trust)
    // ========================================
    const counters = document.querySelectorAll('.counter-value');
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-target');
                if (!target) return; // Skip if no numeric target (like rating)

                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps

                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    // ========================================
    // DYNAMIC MAP MARKERS (Populated Areas Only)
    // ========================================
    const markerContainer = document.getElementById('marker-container');

    // MAJOR CITY COORDINATES ONLY (Populated Centers)
    // Based on 300x300 globe size, percentages approximate
    const cityCoords = [
        // USA (East Coast, West Coast)
        { t: 35, l: 22 }, { t: 38, l: 18 }, { t: 32, l: 25 },
        // Mexico/Central America
        { t: 42, l: 20 },
        // Brazil
        { t: 58, l: 35 }, { t: 65, l: 32 },
        // UK/France/Germany
        { t: 30, l: 48 }, { t: 32, l: 50 }, { t: 28, l: 52 },
        // Turkey/Middle East
        { t: 36, l: 56 }, { t: 38, l: 58 },
        // India
        { t: 42, l: 68 }, { t: 45, l: 70 },
        // China/Korea/Japan
        { t: 35, l: 78 }, { t: 38, l: 82 }, { t: 32, l: 85 },
        // Southeast Asia
        { t: 48, l: 75 },
        // Australia (East Coast only)
        { t: 72, l: 88 }
    ];

    // Individual marker lifecycle (smooth spawn/despawn)
    function spawnSingleMarker() {
        if (!markerContainer) return;

        const pos = cityCoords[Math.floor(Math.random() * cityCoords.length)];
        const el = document.createElement('div');
        el.className = 'map-marker';
        el.style.top = pos.t + '%';
        el.style.left = pos.l + '%';

        markerContainer.appendChild(el);

        // Auto-remove after animation completes (3s)
        setTimeout(() => {
            el.classList.add('fade-out');
            setTimeout(() => {
                if (el.parentNode) el.parentNode.removeChild(el);
            }, 500);
        }, 2500);
    }

    // Continuous staggered spawns
    if (markerContainer) {
        markerContainer.innerHTML = '';
        setInterval(spawnSingleMarker, 600); // New marker every 600ms
    }
});
