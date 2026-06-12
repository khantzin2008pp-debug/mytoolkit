function toggleLanguage() {
    let currentLang = localStorage.getItem('lang') === 'mm' ? 'en' : 'mm';
    localStorage.setItem('lang', currentLang);
    applyLanguage(currentLang);
}

function applyLanguage(lang) {
    document.querySelectorAll('[data-en]').forEach(el => {
        el.innerText = el.getAttribute(`data-${lang}`);
    });
}

// Page တက်လာတာနဲ့ အရင်ရွေးထားတဲ့ ဘာသာစကားအတိုင်း ပြပေး
document.addEventListener('DOMContentLoaded', () => {
    let savedLang = localStorage.getItem('lang') || 'en';
    applyLanguage(savedLang);
});