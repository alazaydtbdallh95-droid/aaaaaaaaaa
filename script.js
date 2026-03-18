// --- وظائف سهولة الاستخدام (Accessibility) ---

function toggleFeature(className, storageKey, checkboxId) {
    const isActive = document.body.classList.toggle(className);
    localStorage.setItem(storageKey, isActive);
    
    const checkbox = document.getElementById(checkboxId);
    if (checkbox) checkbox.checked = isActive;
}

function toggleAccessibilityMenu() {
    const menu = document.getElementById('accessibility-menu');
    if (!menu) return;
    menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
}

function toggleLargerText() { toggleFeature('larger-text', 'largerText', 'check-larger-text'); }
function toggleHighContrast() { toggleFeature('high-contrast', 'highContrast', 'check-high-contrast'); }
function toggleHighlightLinks() { toggleFeature('highlight-links', 'highlightLinks', 'check-highlight-links'); }

document.addEventListener('DOMContentLoaded', () => {
    const features = [
        { class: 'larger-text', key: 'largerText', id: 'check-larger-text' },
        { class: 'high-contrast', key: 'highContrast', id: 'check-high-contrast' },
        { class: 'highlight-links', key: 'highlightLinks', id: 'check-highlight-links' }
    ];

    features.forEach(feature => {
        if (localStorage.getItem(feature.key) === 'true') {
            document.body.classList.add(feature.class);
            const el = document.getElementById(feature.id);
            if (el) el.checked = true;
        }
    });

    document.addEventListener('click', (e) => {
        const menu = document.getElementById('accessibility-menu');
        const btn = document.getElementById('accessibility-btn');
        if (menu && menu.style.display === 'block' && !menu.contains(e.target) && e.target !== btn) {
            menu.style.display = 'none';
        }
    });
});

// --- وظيفة تأكيد الحجز (المعدلة لتناسب الـ HTML الجديد) ---

function showDetails() {
    // سحب القيم من الحقول (تأكد أن الـ IDs تطابق الـ HTML)
    const name = document.getElementById("userName").value;
    const email = document.getElementById("userEmail").value;
    const phone = document.getElementById("userPhone").value;
    const pack = document.getElementById("userPackage").value;

    // تجميع الرسالة (بدون العنوان لأنه غير موجود في التصميم الجديد)
    const message = `تم تأكيد الحجز بنجاح!
الاسم: ${name}
البريد الإلكتروني: ${email}
رقم الهاتف: ${phone}
الباقة: ${pack}`;

    // إظهار الرسالة المنبثقة
    alert(message);
}