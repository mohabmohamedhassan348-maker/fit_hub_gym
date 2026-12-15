document.addEventListener('DOMContentLoaded', () => {
    // قائمة الموبايل (Mobile Menu)
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // إغلاق القائمة عند الضغط على أي رابط
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // تفعيل أزرار "اشترك الآن" للتحويل المباشر إلى واتساب
    const whatsappNumber = "201111229666"; // الرقم المطلوب بدون مسافات

    document.querySelectorAll('.open-modal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const plan = btn.getAttribute('data-plan') || 'اشتراك عام';
            
            // تجهيز نص الرسالة وتشفيره للرابط
            const message = `مرحباً، أود الاشتراك في ${plan} بموقع Fithub وسأحتاج لمزيد من التفاصيل.`;
            const encodedMessage = encodeURIComponent(message);
            
            // فتح رابط واتساب في نافذة جديدة
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
            window.open(whatsappUrl, '_blank');
        });
    });

    // نافذة الفيديو (Video Modal)
    const videoModal = document.getElementById('videoModal');
    const openVideo = document.getElementById('openVideo');
    const closeVideo = document.getElementById('closeVideo');

    if(openVideo && videoModal) {
        openVideo.addEventListener('click', () => {
            videoModal.style.display = 'flex';
        });

        closeVideo.addEventListener('click', () => {
            videoModal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === videoModal) videoModal.style.display = 'none';
        });
    }
    // التعامل مع أزرار تحميل تطبيق Fithub
document.addEventListener("DOMContentLoaded", () => {
  const storeButtons = document.querySelectorAll(".app-store-buttons .store-btn");
  const statusNote = document.getElementById("app-status-note");

  storeButtons.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      const href = btn.getAttribute("href");
      const storeName = btn.getAttribute("data-store") || "المتجر";

      // لو الرابط لسه "#" قبل إضافة رابط المتجر الفعلي
      if (!href || href.trim() === "#") {
        event.preventDefault();
        if (statusNote) {
          statusNote.textContent = `رابط ${storeName} سيتم إضافته فور اعتماد النسخة النهائية أو يمكنك التواصل معنا على واتساب 01111229666.`;
        }
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const appBtn = document.querySelector(".fh-hero-app-btn");
  if (!appBtn) return;

  appBtn.addEventListener("click", (e) => {
    const targetSelector = appBtn.getAttribute("href");
    if (!targetSelector || !targetSelector.startsWith("#")) return;

    const targetEl = document.querySelector(targetSelector);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
});
