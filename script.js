document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. متغيرات عامة لسرعة الوصول ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const toggleIcon = mobileToggle ? mobileToggle.querySelector('i') : null;
    const navLinks = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section');
    const headerWrapper = document.querySelector('.header-wrapper');
    const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .service-card, .portfolio-item');

    // --- 2. التحكم في قائمة الموبايل ---
    if (mobileToggle && navMenu) {
        mobileToggle.onclick = (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            toggleIcon.classList.toggle('fa-bars-staggered');
            toggleIcon.classList.toggle('fa-xmark');
        };

        navLinks.forEach(link => {
            link.onclick = () => {
                navMenu.classList.remove('active');
                toggleIcon.className = 'fas fa-bars-staggered';
            };
        });
    }

    // --- 3. وظيفة التمرير الموحدة (أسرع وأخف) ---
    const handleScroll = () => {
        const scrollY = window.pageYOffset;
        const windowHeight = window.innerHeight;

        // أ. تحسين الهيدر
        if (headerWrapper) {
            if (scrollY > 50) {
                headerWrapper.classList.add('scrolled'); // استخدمي كلاس في CSS أفضل من تعديل الـ Style مباشرة
                headerWrapper.style.padding = '8px 25px';
                headerWrapper.style.background = 'rgba(255, 255, 255, 0.98)';
            } else {
                headerWrapper.style.padding = '12px 25px';
                headerWrapper.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        }

        // ب. أنيميشن الظهور (Reveal)
        reveals.forEach(el => {
            if (el.getBoundingClientRect().top < windowHeight - 100) {
                el.classList.add('reveal-visible');
            }
        });

        // ج. تحديد الرابط النشط
        let current = '';
        sections.forEach(section => {
            if (scrollY >= (section.offsetTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').includes(current)) item.classList.add('active');
        });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // تشغيل أولي

    // --- 4. سلايدر الفيديو الذكي ---
    const slides = document.querySelectorAll('.video-slide');
    let currentSlide = 0;

    function playSlide(index) {
        slides.forEach((slide, i) => {
            const video = slide.querySelector('video');
            if (i === index) {
                slide.classList.add('active');
                video.muted = true;
                video.play().catch(() => {});
                video.onended = () => {
                    currentSlide = (currentSlide + 1) % slides.length;
                    playSlide(currentSlide);
                };
            } else {
                slide.classList.remove('active');
                video.pause();
            }
        });
    }
    if (slides.length > 0) playSlide(0);

    // --- 5. أنيميشن الكتابة (Typing) ---
    const textEl = document.getElementById('typing-text');
    const textStr = "نصنع من مساحتك لوحة فنية خضراء";
    let tIdx = 0;
    function type() {
        if (textEl && tIdx < textStr.length) {
            textEl.innerHTML += textStr.charAt(tIdx);
            tIdx++;
            setTimeout(type, 70);
        }
    }
    setTimeout(type, 300);

    // --- 6. فلترة معرض الأعمال ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const pItems = document.querySelectorAll('.portfolio-item');
    filterBtns.forEach(btn => {
        btn.onclick = () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const val = btn.getAttribute('data-filter');
            pItems.forEach(item => {
                const match = val === 'all' || item.getAttribute('data-category') === val;
                item.style.display = match ? 'block' : 'none';
                if (match) setTimeout(() => item.style.opacity = '1', 10);
            });
        };
    });

    // --- 7. فورم الواتساب ---
    const whatsappForm = document.getElementById('whatsapp-form');
    if (whatsappForm) {
        whatsappForm.onsubmit = (e) => {
            e.preventDefault();
            const n = document.getElementById('user-name').value;
            const p = document.getElementById('user-phone').value;
            const s = document.getElementById('service-type').value;
            const m = document.getElementById('user-msg').value;
            const msg = `طلب خدمة من الموقع:%0Aالاسم: ${n}%0Aالجوال: ${p}%0Aالخدمة: ${s}%0Aالتفاصيل: ${m}`;
            window.open(`https://wa.me/966500625935?text=${msg}`, '_blank');
        };
    }
});