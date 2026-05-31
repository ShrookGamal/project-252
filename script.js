document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. التحكم في قائمة الموبايل (Mobile Menu) ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const toggleIcon = mobileToggle ? mobileToggle.querySelector('i') : null;
    const navLinks = document.querySelectorAll('.nav-item');

    if (mobileToggle && navMenu) {
        // فتح وإغلاق القائمة عند الضغط على التلات شرط
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            
            // تبديل شكل الأيقونة بين (Bars) و (X)
            if (navMenu.classList.contains('active')) {
                toggleIcon.classList.replace('fa-bars-staggered', 'fa-xmark');
            } else {
                toggleIcon.classList.replace('fa-xmark', 'fa-bars-staggered');
            }
        });

        // [الحل]: إغلاق المنيو تلقائياً عند الضغط على أي رابط داخلها
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                if (toggleIcon) {
                    toggleIcon.classList.replace('fa-xmark', 'fa-bars-staggered');
                }
            });
        });

        // إغلاق المنيو عند الضغط في أي مكان خارجها (زيادة تأكيد)
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                if (toggleIcon) toggleIcon.classList.replace('fa-xmark', 'fa-bars-staggered');
            }
        });
    }

    // --- 2. نظام أنيميشن الظهور عند التمرير (Scroll Reveal) ---
    const reveal = () => {
        const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .service-card, .portfolio-item');
        const windowHeight = window.innerHeight;
        const revealPoint = 100; // المسافة اللي بيبدأ عندها الأنيميشن يظهر

        reveals.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - revealPoint) {
                el.classList.add('reveal-visible');
            }
        });
    };

    // تشغيل الأنيميشن عند التمرير وعند تحميل الصفحة
    window.addEventListener('scroll', reveal);
    window.addEventListener('load', reveal);
    reveal(); // نداء أولي لضمان ظهور العناصر الموجودة في بداية الصفحة

    // --- 3. فلترة معرض الأعمال (Portfolio Filter) ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.portfolio-item');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // تغيير لون الزر النشط
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filterValue = btn.getAttribute('data-filter');
                
                items.forEach(item => {
                    // نظام الفلترة مع أنيميشن بسيط
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 400);
                    }
                });
            });
        });
    }

    // --- 4. تحديد السكشن النشط في الناف بار (Active Link on Scroll) ---
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // لو المستخدم نزل للسكشن بمسافة 200 بكسل نعتبره اكتف
            if (window.pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').includes(current)) {
                item.classList.add('active');
            }
        });
    });

    // --- 5. تأثير الهيدر عند التمرير (Floating Header) ---
    const headerWrapper = document.querySelector('.header-wrapper');
    if (headerWrapper) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                headerWrapper.style.padding = '8px 25px';
                headerWrapper.style.background = 'rgba(255, 255, 255, 0.98)';
                headerWrapper.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
            } else {
                headerWrapper.style.padding = '12px 25px';
                headerWrapper.style.background = 'rgba(255, 255, 255, 0.95)';
                headerWrapper.style.boxShadow = 'none';
            }
        });
    }
});
// --- منطق إرسال الفورم للواتساب ---
    const whatsappForm = document.getElementById('whatsapp-form');
    if(whatsappForm) {
        whatsappForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('user-name').value;
            const phone = document.getElementById('user-phone').value;
            const service = document.getElementById('service-type').value;
            const message = document.getElementById('user-msg').value;
            
            // صياغة الرسالة
            const text = `السلام عليكم، أريد طلب خدمة من الإبداع لاندسكيب:%0A%0A` +
                         `*الاسم:* ${name}%0A` +
                         `*رقم الجوال:* ${phone}%0A` +
                         `*نوع الخدمة:* ${service}%0A` +
                         `*تفاصيل إضافية:* ${message}`;
            
            // رابط الواتساب (رقمك: 0500625935)
            const whatsappUrl = `https://wa.me/966500625935?text=${text}`;
            
            // فتح الرابط في نافذة جديدة
            window.open(whatsappUrl, '_blank');
        });
    }