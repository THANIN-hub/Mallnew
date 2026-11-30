document.addEventListener('DOMContentLoaded', () => {
    // 1. Image Lightbox (คลิกดูรูปภาพขนาดใหญ่)
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox-modal';
    lightbox.innerHTML = `
        <span class="lightbox-close" title="ปิดหน้าต่าง">&times;</span>
        <img class="lightbox-img" src="" alt="">
        <p class="lightbox-caption"></p>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const lightboxClose = lightbox.querySelector('.lightbox-close');

    // เลือกรูปภาพเนื้อหาทั้งหมด (ยกเว้นโลโก้และแบนเนอร์หลัก)
    const zoomableImages = document.querySelectorAll('.featured-img img, .spot-card img, .info-card img, .help-wrapper img');
    zoomableImages.forEach(img => {
        img.style.cursor = 'zoom-in';
        img.title = 'คลิกเพื่อขยายรูปภาพ';
        img.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightboxCaption.textContent = img.alt || '';
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // 2. Contact Phone Modal + Copy to Clipboard (ป๊อปอัปเบอร์โทรพร้อมปุ่มคัดลอก)
    const phoneModal = document.createElement('div');
    phoneModal.id = 'phone-modal';
    phoneModal.innerHTML = `
        <div class="phone-modal-box">
            <h3 id="phone-modal-title">เบอร์โทรศัพท์ติดต่อ</h3>
            <p class="phone-number-display" id="phone-number-text"></p>
            <div class="phone-modal-actions">
                <button id="copy-phone-btn" class="my-button">คัดลอกเบอร์โทร</button>
                <a id="call-phone-link" href="#" class="my-button secondary">โทรออก</a>
                <button id="close-phone-btn" class="my-button secondary">ปิด</button>
            </div>
            <span id="copy-feedback" class="copy-feedback">คัดลอกเบอร์โทรศัพท์เรียบร้อยแล้ว!</span>
        </div>
    `;
    document.body.appendChild(phoneModal);

    const phoneButtons = document.querySelectorAll('[data-phone]');
    const phoneTitle = document.getElementById('phone-modal-title');
    const phoneText = document.getElementById('phone-number-text');
    const copyBtn = document.getElementById('copy-phone-btn');
    const callLink = document.getElementById('call-phone-link');
    const closePhoneBtn = document.getElementById('close-phone-btn');
    const copyFeedback = document.getElementById('copy-feedback');

    phoneButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const number = btn.getAttribute('data-phone');
            const place = btn.getAttribute('data-place') || 'ติดต่อสอบถาม';
            phoneTitle.textContent = place;
            phoneText.textContent = number;
            callLink.href = 'tel:' + number.replace(/[^0-9+]/g, '');
            copyFeedback.classList.remove('show');
            phoneModal.classList.add('active');
        });
    });

    copyBtn.addEventListener('click', async () => {
        const number = phoneText.textContent;
        try {
            await navigator.clipboard.writeText(number);
            copyFeedback.classList.add('show');
        } catch (err) {
            const tempInput = document.createElement('input');
            tempInput.value = number;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            copyFeedback.classList.add('show');
        }
    });

    const closePhoneModal = () => phoneModal.classList.remove('active');
    closePhoneBtn.addEventListener('click', closePhoneModal);
    phoneModal.addEventListener('click', (e) => {
        if (e.target === phoneModal) closePhoneModal();
    });

    // ปิด Modal ด้วยปุ่ม ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
            closePhoneModal();
        }
    });

    // 3. Back to Top Button (ปุ่มเลื่อนกลับขึ้นด้านบน)
    const backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'back-to-top';
    backToTopBtn.innerHTML = '&#8593;';
    backToTopBtn.title = 'กลับขึ้นด้านบนสุด';
    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 4. Filter Destinations (ระบบกรองสถานที่ในหน้าแรก)
    const filterButtons = document.querySelectorAll('.filter-btn');
    const destinationGroups = document.querySelectorAll('.destination-group');

    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');
                destinationGroups.forEach(group => {
                    if (filterValue === 'all' || group.getAttribute('data-category') === filterValue) {
                        group.style.display = 'block';
                    } else {
                        group.style.display = 'none';
                    }
                });
            });
        });
    }
});
