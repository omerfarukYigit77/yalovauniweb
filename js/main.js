/* ============================================================
   Yalova Üniversitesi — JavaScript
   Navbar scroll, mobil menü ve dil değiştirme
   ============================================================ */

if (document) document.addEventListener('DOMContentLoaded', () => {

    // ---- SCROLL NAVBAR EFECT ----
    const navbar = document.getElementById('navbar');
    const topbar = document.getElementById('topbar');
    if (!navbar || !topbar) return;

    const handleScroll = () => {
        const scrollY = window.scrollY;

        // Navbar scroll efekti
        if (scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Topbar gizleme (opsiyonel)
        if (scrollY > 200) {
            topbar.style.transform = 'translateY(-100%)';
            navbar.style.top = '0';
        } else {
            topbar.style.transform = 'translateY(0)';
            navbar.style.top = 'var(--topbar-h)';
        }
    };

    // Topbar geçiş animasyonu
    topbar.style.transition = 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
    navbar.style.transition = 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)';

    if (window) window.addEventListener('scroll', handleScroll, { passive: true });


    // ---- MOBİL MENÜ ----
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileToggle && mobileMenu) {
        if (mobileToggle) mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            mobileMenu.classList.toggle('open');

            // Body scroll'u kilitle
            document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
        });

        // Menü linklerine tıklayınca kapat
        mobileMenu.querySelectorAll('a').forEach(link => {
            if (link) link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                mobileMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }


    // ---- DİL DEĞİŞTİRME ----
    const langBtns = document.querySelectorAll('.lang-btn');

    langBtns.forEach(btn => {
        if (btn) btn.addEventListener('click', () => {
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const lang = btn.dataset.lang;
            console.log('Dil değiştirildi:', lang);
            // Burada dil değiştirme mantığı eklenebilir
        });
    });


    // ---- AKTIF NAV LİNK VİSUAL ----
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        if (link) link.addEventListener('mouseenter', function() {
            // Hafif paralaks efekti
            this.style.transform = 'translateY(-1px)';
        });

        if (link) link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // ---- HIZLI ERİŞİM MENÜSÜ ----
    const quickMenuBtn = document.getElementById('quickMenuBtn');
    const quickAccessOverlay = document.getElementById('quickAccessOverlay');
    const quickAccessClose = document.getElementById('quickAccessClose');
    const qaBackdrop = document.getElementById('qaBackdrop');

    if (quickMenuBtn && quickAccessOverlay && quickAccessClose) {
        if (quickMenuBtn) quickMenuBtn.addEventListener('click', (e) => {
            e.preventDefault();
            quickAccessOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Arka plan kaymasını engelle
        });

        if (quickAccessClose) quickAccessClose.addEventListener('click', () => {
            quickAccessOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Arka plana tıklanınca kapat
        if (qaBackdrop) {
            if (qaBackdrop) qaBackdrop.addEventListener('click', () => {
                quickAccessOverlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
    }

    // ---- HIZLI ERİŞİM SEKMELERİ (TABS) ----
    const qaTabs = document.querySelectorAll('.qa-tab');
    const qaGrids = document.querySelectorAll('.qa-grid');

    if (qaTabs.length > 0) {
        qaTabs.forEach(tab => {
            if (tab) tab.addEventListener('click', () => {
                // Remove active from all tabs
                qaTabs.forEach(t => t.classList.remove('active'));
                // Add active to clicked tab
                tab.classList.add('active');

                // Hide all grids
                qaGrids.forEach(g => g.classList.remove('active'));
                
                // Show targeted grid
                const targetId = tab.getAttribute('data-target');
                const targetGrid = document.getElementById(targetId);
                if (targetGrid) {
                    targetGrid.classList.add('active');
                }
            });
        });
    }

    // ---- SCROLL DURUMUNDA SIDE PANEL (Boğaziçi tarzı) ----
    const scrollMenuBtn = document.getElementById('scrollMenuBtn');
    const scrollQuickMenuBtn = document.getElementById('scrollQuickMenuBtn');
    const scrollSidePanel = document.getElementById('scrollSidePanel');
    const sidePanelBackdrop = document.getElementById('sidePanelBackdrop');
    const sidePanelClose = document.getElementById('sidePanelClose');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn'); // Mobil menü butonu eklendi

    function openSidePanel() {
        if (scrollSidePanel) scrollSidePanel.classList.add('open');
        if (sidePanelBackdrop) sidePanelBackdrop.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeSidePanel() {
        if (scrollSidePanel) scrollSidePanel.classList.remove('open');
        if (sidePanelBackdrop) sidePanelBackdrop.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (scrollMenuBtn) {
        if (scrollMenuBtn) scrollMenuBtn.addEventListener('click', openSidePanel);
    }
    
    if (mobileMenuBtn) {
        if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openSidePanel);
    }

    if (sidePanelClose) {
        if (sidePanelClose) sidePanelClose.addEventListener('click', closeSidePanel);
    }

    if (sidePanelBackdrop) {
        if (sidePanelBackdrop) sidePanelBackdrop.addEventListener('click', closeSidePanel);
    }

    // Accordion (alt menü toggle)
    document.querySelectorAll('.side-panel-link[data-toggle="sub"]').forEach(link => {
        if (link) link.addEventListener('click', (e) => {
            e.preventDefault();
            const parentItem = link.closest('.side-panel-item');
            const wasActive = parentItem.classList.contains('active');
            
            // Diğer açık olanları kapat (nested olanlar dahil kapanır çünkü ana kapsayıcı kapanıyor)
            document.querySelectorAll('.side-panel-item.active').forEach(item => {
                if (item !== parentItem) {
                    item.classList.remove('active');
                }
            });
            
            // Tıklananı toggle et
            if (!wasActive) {
                parentItem.classList.add('active');
            } else {
                parentItem.classList.remove('active');
            }
        });
    });

    // Nested Accordion (Alt-alt menü toggle)
    document.querySelectorAll('.side-panel-nested-link[data-toggle="nested-sub"]').forEach(link => {
        if (link) link.addEventListener('click', (e) => {
            e.preventDefault();
            const parentNestedItem = link.closest('.side-panel-nested-item');
            
            // Toggle
            parentNestedItem.classList.toggle('active');
        });
    });

    if (scrollQuickMenuBtn && quickAccessOverlay) {
        if (scrollQuickMenuBtn) scrollQuickMenuBtn.addEventListener('click', () => {
            quickAccessOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    const mobileBottomQuickMenu = document.getElementById('mobileBottomQuickMenu');
    if (mobileBottomQuickMenu && quickAccessOverlay) {
        if (mobileBottomQuickMenu) mobileBottomQuickMenu.addEventListener('click', (e) => {
            e.preventDefault();
            quickAccessOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    const mobileBottomSearch = document.getElementById('mobileBottomSearch');
    if (mobileBottomSearch) {
        if (mobileBottomSearch) mobileBottomSearch.addEventListener('click', (e) => {
            e.preventDefault();
            // Search will be implemented later
        });
    }

});

// ==========================================
// HERO SLIDER
// ==========================================
if (document) document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    const slideCount = slides.length;
    let slideInterval;

    function goToSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        indicators.forEach(i => i.classList.remove('active'));
        
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        let next = (currentSlide + 1) % slideCount;
        goToSlide(next);
    }

    function startSlider() {
        slideInterval = setInterval(nextSlide, 5000); // 5 saniyede bir geçiş
    }

    function stopSlider() {
        clearInterval(slideInterval);
    }

    indicators.forEach((ind, index) => {
        if (ind) ind.addEventListener('click', () => {
            stopSlider();
            goToSlide(index);
            startSlider();
        });
    });

    if(slideCount > 0) {
        startSlider();
    }
});

// ==========================================
// CALENDAR WIDGET
// ==========================================
if (document) document.addEventListener('DOMContentLoaded', () => {
    const calendarGrid = document.querySelector('.calendar-grid');
    const monthYearText = document.querySelector('.calendar-nav span');
    const prevBtn = document.querySelector('.calendar-nav .fa-chevron-left');
    const nextBtn = document.querySelector('.calendar-nav .fa-chevron-right');

    if (!calendarGrid) return; // If calendar not on this page

    let currentDate = new Date(); // Start with current month
    
    const monthNames = [
        'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
        'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
    ];

    function renderCalendar(date) {
        // Clear all days (keep day names)
        const dayNamesHTML = `
            <div class="calendar-day-name">PT</div>
            <div class="calendar-day-name">SA</div>
            <div class="calendar-day-name">ÇA</div>
            <div class="calendar-day-name">PE</div>
            <div class="calendar-day-name">CU</div>
            <div class="calendar-day-name">CT</div>
            <div class="calendar-day-name">PZ</div>
        `;
        calendarGrid.innerHTML = dayNamesHTML;

        const year = date.getFullYear();
        const month = date.getMonth();
        
        monthYearText.textContent = `${monthNames[month]} ${year}`;

        // Get first day of month (0 = Sun, 1 = Mon...)
        let firstDay = new Date(year, month, 1).getDay();
        // Convert Sunday (0) to 7 for European week (Mon-Sun)
        firstDay = firstDay === 0 ? 7 : firstDay;

        const daysInMonth = new Date(year, month + 1, 0).getDate();

        // Empty days before 1st
        for (let i = 1; i < firstDay; i++) {
            const emptyDiv = document.createElement('div');
            emptyDiv.className = 'calendar-day empty';
            calendarGrid.appendChild(emptyDiv);
        }

        // Real days
        const today = new Date();
        for (let i = 1; i <= daysInMonth; i++) {
            const dayDiv = document.createElement('div');
            dayDiv.className = 'calendar-day';
            dayDiv.textContent = i;
            
            // Highlight today
            if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
                dayDiv.classList.add('today');
            }

            if (dayDiv) dayDiv.addEventListener('click', () => {
                // Remove active class from all
                document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('active'));
                dayDiv.classList.add('active');
            });

            calendarGrid.appendChild(dayDiv);
        }
    }

    renderCalendar(currentDate);

    if (prevBtn) prevBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar(currentDate);
    });

    if (nextBtn) nextBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar(currentDate);
    });
});

// ==========================================
// SHARE OVERLAY
// ==========================================
if (document) document.addEventListener('DOMContentLoaded', () => {
    const btnShareOverlay = document.getElementById('btnShareOverlay');
    const shareOverlay = document.getElementById('shareOverlay');
    const shareClose = document.getElementById('shareClose');
    if (!btnShareOverlay) return;

    if (btnShareOverlay && shareOverlay && shareClose) {
        if (btnShareOverlay) btnShareOverlay.addEventListener('click', (e) => {
            e.preventDefault();
            shareOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        if (shareClose) shareClose.addEventListener('click', () => {
            shareOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Close on escape key
        if (document) document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && shareOverlay.classList.contains('active')) {
                shareOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});

// ==========================================
// ANNOUNCEMENTS TABS
// ==========================================
if (document) document.addEventListener('DOMContentLoaded', () => {
    const annTabs = document.querySelectorAll('#duyuruTabs .ann-tab');
    
    annTabs.forEach(tab => {
        if (tab) tab.addEventListener('click', () => {
            // Remove active from all tabs
            annTabs.forEach(t => t.classList.remove('active'));
            // Add active to clicked tab
            tab.classList.add('active');
            
            // Hide all lists
            document.querySelectorAll('.ann-list').forEach(list => list.classList.remove('active'));
            
            // Show target list
            const targetId = tab.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });
});

// ==========================================
// LIGHTBOX (Gallery Photo Viewer)
// ==========================================
if (document) document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('lightboxOverlay');
    const img = document.getElementById('lightboxImg');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    const counter = document.getElementById('lightboxCounter');

    if (!overlay) return;

    // Collect unique image sources from gallery (only first set, not duplicates)
    const galleryCards = document.querySelectorAll('.gallery-card');
    const sources = [];
    const seen = new Set();
    galleryCards.forEach(card => {
        const src = card.querySelector('img').src;
        if (!seen.has(src)) {
            seen.add(src);
            sources.push(src);
        }
    });

    let currentIndex = 0;

    function openLightbox(index) {
        currentIndex = index;
        img.src = sources[currentIndex];
        counter.textContent = (currentIndex + 1) + ' / ' + sources.length;
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    function nextImage() {
        currentIndex = (currentIndex + 1) % sources.length;
        img.src = sources[currentIndex];
        counter.textContent = (currentIndex + 1) + ' / ' + sources.length;
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + sources.length) % sources.length;
        img.src = sources[currentIndex];
        counter.textContent = (currentIndex + 1) + ' / ' + sources.length;
    }

    // Attach click to each gallery card
    galleryCards.forEach(card => {
        if (card) card.addEventListener('click', () => {
            const src = card.querySelector('img').src;
            const idx = sources.indexOf(src);
            openLightbox(idx >= 0 ? idx : 0);
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (nextBtn) nextBtn.addEventListener('click', nextImage);
    if (prevBtn) prevBtn.addEventListener('click', prevImage);

    // Close on overlay background click
    if (overlay) overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeLightbox();
    });

    // Keyboard navigation
    if (document) document.addEventListener('keydown', (e) => {
        if (!overlay.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });
});

// ==========================================
// GALLERY PAGE - Filter & Lightbox
// ==========================================
if (document) document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.gallery-page-card');
    const filterSelect = document.querySelector('.gallery-filter-select');

    if (cards.length === 0) return; // Not on gallery page

    // Dropdown filter functionality
    if (filterSelect) {
        if (filterSelect) filterSelect.addEventListener('change', (e) => {
            const filter = e.target.value;
            cards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.4s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Hover effects for gallery page cards
    cards.forEach(card => {
        const overlay = card.querySelector('.gp-overlay');
        const img = card.querySelector('img');
        if (card) card.addEventListener('mouseenter', () => {
            if (overlay) overlay.style.opacity = '1';
            if (img) img.style.transform = 'scale(1.08)';
            card.style.transform = 'translateY(-6px)';
            card.style.boxShadow = '0 12px 35px rgba(0,0,0,0.15)';
        });
        if (card) card.addEventListener('mouseleave', () => {
            if (overlay) overlay.style.opacity = '0';
            if (img) img.style.transform = 'scale(1)';
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
        });

        // Lightbox click
        if (card) card.addEventListener('click', () => {
            const src = card.querySelector('img').src;
            const lightbox = document.getElementById('lightboxOverlay');
            const lightboxImg = document.getElementById('lightboxImg');
            if (lightbox && lightboxImg) {
                lightboxImg.src = src;
                // Find visible cards for navigation
                const visibleCards = Array.from(cards).filter(c => c.style.display !== 'none');
                const srcs = visibleCards.map(c => c.querySelector('img').src);
                const idx = srcs.indexOf(src);
                const counter = document.getElementById('lightboxCounter');
                if (counter) counter.textContent = (idx + 1) + ' / ' + srcs.length;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';

                // Store for navigation
                lightbox._srcs = srcs;
                lightbox._idx = idx;
            }
        });
    });

    // Gallery page lightbox navigation
    const lightbox = document.getElementById('lightboxOverlay');
    if (lightbox && cards.length > 0) {
        const prevBtn = document.getElementById('lightboxPrev');
        const nextBtn = document.getElementById('lightboxNext');
        
        if (prevBtn) prevBtn.addEventListener('click', () => {
            if (!lightbox._srcs) return;
            lightbox._idx = (lightbox._idx - 1 + lightbox._srcs.length) % lightbox._srcs.length;
            document.getElementById('lightboxImg').src = lightbox._srcs[lightbox._idx];
            document.getElementById('lightboxCounter').textContent = (lightbox._idx + 1) + ' / ' + lightbox._srcs.length;
        });
        
        if (nextBtn) nextBtn.addEventListener('click', () => {
            if (!lightbox._srcs) return;
            lightbox._idx = (lightbox._idx + 1) % lightbox._srcs.length;
            document.getElementById('lightboxImg').src = lightbox._srcs[lightbox._idx];
            document.getElementById('lightboxCounter').textContent = (lightbox._idx + 1) + ' / ' + lightbox._srcs.length;
        });
    }
});



// ==========================================
// STATS SECTION (Gauge & Counters)
// ==========================================
if (document) document.addEventListener('DOMContentLoaded', () => {
    const statsSection = document.getElementById('statsSection');
    const counters = document.querySelectorAll('.stat-number');
    const gauges = document.querySelectorAll('.gauge-progress');

    if (!statsSection || counters.length === 0) return;

    let hasCounted = false;
    
    const animateStats = () => {
        counters.forEach((counter, index) => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            
            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current).toLocaleString('tr-TR');
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target.toLocaleString('tr-TR');
                }
            };
            updateCounter();

            // Animate SVG Gauge
            if (gauges[index]) {
                // The max dash value is ~339.29 (2 * pi * 54)
                // We want them to fill up to some visual percentage. 
                // Let's just fill them randomly between 70% and 95% for visual effect, 
                // or calculate based on some fake max value. Since these are absolute numbers, let's just make them look cool.
                const randomFillPercent = 0.65 + (Math.random() * 0.3); // 65% to 95%
                const totalDash = 339.29;
                const offset = totalDash - (totalDash * randomFillPercent);
                
                // Force a reflow
                gauges[index].getBoundingClientRect();
                gauges[index].style.strokeDashoffset = offset;
            }
        });
    };

    const observer = new IntersectionObserver((entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasCounted) {
            hasCounted = true;
            animateStats();
        }
    }, { threshold: 0.3 });

    observer.observe(statsSection);
});


// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================
if (document) document.addEventListener('DOMContentLoaded', () => {
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    if (scrollTopBtn) {
        if (window) window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                scrollTopBtn.classList.add('show');
            } else {
                scrollTopBtn.classList.remove('show');
            }
        });

        if (scrollTopBtn) scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});

// ==========================================
// MASCOT CHATBOT LOGIC
// ==========================================
if (document) document.addEventListener('DOMContentLoaded', () => {
    const chatbotBtn = document.getElementById('chatbotBtn');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const badge = document.querySelector('.chatbot-badge');

    if (chatbotBtn && chatbotWindow) {
        if (chatbotBtn) chatbotBtn.addEventListener('click', () => {
            chatbotWindow.classList.add('open');
            if (badge) badge.style.display = 'none'; // Hide badge when opened
        });

        if (chatbotClose) chatbotClose.addEventListener('click', () => {
            chatbotWindow.classList.remove('open');
        });
        
        function appendUserMessage(text) {
            const msgHtml = `
                <div class="chat-msg user-msg">
                    <div class="msg-bubble">
                        ${text}
                    </div>
                </div>
            `;
            chatbotMessages.insertAdjacentHTML('beforeend', msgHtml);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function appendBotMessage(text) {
            const msgHtml = `
                <div class="chat-msg bot-msg">
                    <img src="images/mascot.png" alt="YÜ-Bot" class="msg-avatar">
                    <div class="msg-bubble">
                        ${text}
                    </div>
                </div>
            `;
            chatbotMessages.insertAdjacentHTML('beforeend', msgHtml);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function handleSend() {
            const text = chatbotInput.value.trim();
            if (text) {
                appendUserMessage(text);
                chatbotInput.value = '';
                
                // Simulate bot typing and reply
                setTimeout(() => {
                    appendBotMessage('Harika bir soru! Bunu öğrenmek için öğrenci işleri sayfasını ziyaret edebilirsin. Başka nasıl yardımcı olabilirim? 🎓');
                }, 1000);
            }
        }

        if (chatbotSend) {
            if (chatbotSend) chatbotSend.addEventListener('click', handleSend);
        }

        if (chatbotInput) {
            if (chatbotInput) chatbotInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    handleSend();
                }
            });
        }
        
        const quickReplyBtns = document.querySelectorAll('.quick-reply-btn');
        quickReplyBtns.forEach(btn => {
            if (btn) btn.addEventListener('click', (e) => {
                const text = e.target.textContent;
                appendUserMessage(text);
                
                // Simulated replies for quick actions
                setTimeout(() => {
                    if (text === 'Akademik Takvim') {
                        appendBotMessage('Güncel akademik takvime <a href="#" style="color:var(--yu-crimson); font-weight:bold;">buradan</a> ulaşabilirsiniz. 📅');
                    } else if (text === 'Yemek Menüsü') {
                        appendBotMessage('Aylık yemek menüsü SKS Daire Başkanlığı sayfasında yayınlanmaktadır. Afiyet olsun! 🍽️');
                    } else if (text === 'OBS Giriş') {
                        appendBotMessage('Öğrenci Bilgi Sistemine (OBS) giriş yapmak için <a href="#" style="color:var(--yu-crimson); font-weight:bold;">tıklayın</a>. 💻');
                    } else if (text === 'İletişim') {
                        appendBotMessage('Bize 0 (226) 815 50 00 numarasından veya bilgi@yalova.edu.tr adresinden ulaşabilirsiniz. 📞');
                    }
                }, 800);
            });
        });
    }
});
