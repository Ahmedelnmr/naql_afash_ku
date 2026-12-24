// ملف التفاعل الديناميكي للموقع

document.addEventListener("DOMContentLoaded", () => {
    // 1. تحميل الإعدادات من ملف config.js وحقنها في الصفحة
    initAppConfiguration();

    // 2. تفعيل القائمة المتجاوبة للهواتف (Mobile Menu)
    initMobileMenu();

    // 3. تفعيل الأكورديون للأسئلة الشائعة (FAQ Accordion)
    initFaqAccordion();

    // 4. تفعيل فلتر مناطق الكويت التفاعلي
    initAreasFilter();

    // 5. تأثيرات ظهور العناصر عند التمرير (Scroll Reveal Animations)
    initScrollAnimations();

    // 6. تتبع تحويلات الاتصال الهاتفي والواتساب في Google Ads
    initConversionTracking();
});

// حقن البيانات من config.js في عناصر HTML
function initAppConfiguration() {
    if (typeof CONFIG === "undefined") {
        console.error("ملف الإعدادات config.js غير موجود أو لم يتم تحميله بشكل صحيح.");
        return;
    }

    // حقن اسم الشركة
    document.querySelectorAll('[data-config="companyName"]').forEach(el => {
        el.textContent = CONFIG.companyName;
    });

    // حقن رقم الهاتف كنص
    document.querySelectorAll('[data-config="phoneNumber"]').forEach(el => {
        el.textContent = CONFIG.phoneNumber;
    });

    // حقن أوقات العمل
    document.querySelectorAll('[data-config="workingHours"]').forEach(el => {
        el.textContent = CONFIG.workingHours;
    });

    // حقن سنة الحقوق
    document.querySelectorAll('[data-config="copyrightYear"]').forEach(el => {
        el.textContent = CONFIG.copyrightYear;
    });

    // تحديث روابط الاتصال الهاتفي tel:
    document.querySelectorAll('.config-call-href').forEach(link => {
        const cleanTel = (CONFIG.telNumber || CONFIG.phoneNumber || "").replace(/\s+/g, "");
        link.setAttribute('href', 'tel:' + cleanTel);
    });

    // تحديث روابط الواتساب https://wa.me/
    const encodedMsg = encodeURIComponent(CONFIG.whatsappMessage);
    document.querySelectorAll('.config-whatsapp-href').forEach(link => {
        link.setAttribute('href', `https://wa.me/${CONFIG.whatsappNumber}`);
    });
}

// قائمة الهاتف المحمول
function initMobileMenu() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");
    
    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("open");
            menuBtn.classList.toggle("active");
            
            // تغيير أيقونة الزر
            const icon = menuBtn.querySelector("i");
            if (icon) {
                if (navLinks.classList.contains("open")) {
                    icon.className = "fas fa-times";
                } else {
                    icon.className = "fas fa-bars";
                }
            }
        });

        // إغلاق القائمة عند النقر على أي رابط
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuBtn.classList.remove("active");
                const icon = menuBtn.querySelector("i");
                if (icon) icon.className = "fas fa-bars";
            });
        });
    }
}

// الأسئلة الشائعة
function initFaqAccordion() {
    const faqItems = document.querySelectorAll(".faq-item");
    
    faqItems.forEach(item => {
        const questionBtn = item.querySelector(".faq-question");
        
        if (questionBtn) {
            questionBtn.addEventListener("click", () => {
                const isOpen = item.classList.contains("active");
                
                // إغلاق بقية الأسئلة المفتوحة للحفاظ على مظهر نظيف
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove("active");
                });
                
                // فتح أو إغلاق السؤال الحالي
                if (!isOpen) {
                    item.classList.add("active");
                }
            });
        }
    });
}

// فلتر مناطق الكويت
function initAreasFilter() {
    const filterButtons = document.querySelectorAll(".gov-btn");
    const areaCards = document.querySelectorAll(".area-card");
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                // إزالة فئة النشط من جميع الأزرار
                filterButtons.forEach(b => b.classList.remove("active"));
                // إضافة فئة النشط للزر الحالي
                btn.classList.add("active");
                
                const selectedGov = btn.getAttribute("data-gov");
                
                // إخفاء أو إظهار المناطق بناءً على المحافظة
                areaCards.forEach(card => {
                    if (selectedGov === "all" || card.getAttribute("data-gov") === selectedGov) {
                        card.style.display = "flex";
                        // تأثير حركة لطيف عند التصفية
                        card.style.opacity = "0";
                        setTimeout(() => {
                            card.style.opacity = "1";
                        }, 50);
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
    }
}

// تأثيرات التمرير وظهور العناصر (Scroll Reveal)
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-visible");
                observer.unobserve(entry.target); // تشغيل التأثير مرة واحدة فقط
            }
        });
    }, observerOptions);
    
    // إضافة فئة التحضير للتأثير على العناصر
    const revealElements = document.querySelectorAll(".reveal-fade, .reveal-slide-up, .reveal-slide-right, .reveal-slide-left");
    revealElements.forEach(el => {
        observer.observe(el);
    });
}

// تتبع تحويلات الاتصال الهاتفي والواتساب في Google Ads
function initConversionTracking() {
    // معرّفات التحويل في حساب Google Ads (AW-18453807963)
    const CONVERSIONS = {
        call: "AW-18453807963/jyhYCPGD59MdENuGu99E",      // اتصال من الموقع
        whatsapp: "AW-18453807963/i0HmCPSD59MdENuGu99E"   // واتساب من الموقع
    };

    // منع تسجيل نفس النقرة مرتين لو المستخدم دوس بسرعة على نفس الزرار
    const lastFired = new WeakMap();

    function fireConversion(sendTo) {
        if (typeof gtag !== "function") {
            return;
        }
        gtag("event", "conversion", {
            "send_to": sendTo,
            "transport_type": "beacon",
            "event_callback": function () {
                // يتم استدعاؤها بعد إرسال الحدث؛ لا نحتاج تأخير فتح الرابط
            }
        });
    }

    // تفويض النقر على مستوى الصفحة، لأن روابط tel: و wa.me تتغير من config.js
    document.addEventListener("click", function (event) {
        const link = event.target && event.target.closest ? event.target.closest("a") : null;
        if (!link) {
            return;
        }

        const href = link.getAttribute("href") || "";
        let sendTo = null;

        if (href.indexOf("tel:") === 0) {
            sendTo = CONVERSIONS.call;
        } else if (href.indexOf("wa.me") !== -1 || href.indexOf("api.whatsapp.com") !== -1) {
            sendTo = CONVERSIONS.whatsapp;
        }

        if (!sendTo) {
            return;
        }

        const now = Date.now();
        const previous = lastFired.get(link) || 0;
        if (now - previous < 1500) {
            return;
        }
        lastFired.set(link, now);

        fireConversion(sendTo);
    }, true);
}
