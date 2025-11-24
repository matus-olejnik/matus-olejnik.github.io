// Contact details are stored XOR-encoded so they never appear in the HTML or the repository as plain text.
// They are decoded only after a visitor clicks a button, which keeps scrapers from harvesting them.
const CONTACT_KEY = 'gbely-48';
const CONTACT = {
    email: {value: '0a0311190a035b5402080b05126d5355060b09421a4259', href: v => 'mailto:' + v},
    phone: {value: '4c56575d5914000c475356545915050b', href: v => 'tel:' + v.replace(/\s/g, '')}
};

const decode = hex => hex.match(/../g)
    .map((byte, i) => String.fromCharCode(parseInt(byte, 16) ^ CONTACT_KEY.charCodeAt(i % CONTACT_KEY.length)))
    .join('');

document.querySelectorAll('[data-reveal]').forEach(button => {
    button.addEventListener('click', () => {
        const contact = CONTACT[button.dataset.reveal];
        const value = decode(contact.value);
        const link = document.createElement('a');
        link.href = contact.href(value);
        link.textContent = value;
        link.className = 'revealed';
        button.replaceWith(link);
        link.focus();
    });
});

// Language
const storage = {
    get: key => {
        try {
            return localStorage.getItem(key);
        } catch {
            return null;
        }
    },
    set: (key, value) => {
        try {
            localStorage.setItem(key, value);
        } catch { /* storage unavailable */
        }
    }
};

function setLanguage(lang) {
    if (!translations[lang]) lang = 'en';
    const strings = translations[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const text = strings[el.dataset.i18n];
        if (text) el.textContent = text;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        const text = strings[el.dataset.i18nAlt];
        if (text) el.alt = text;
    });
    document.querySelectorAll('[data-i18n-label]').forEach(el => {
        const text = strings[el.dataset.i18nLabel];
        if (text) el.setAttribute('aria-label', text);
    });
    document.querySelectorAll('.lang button').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
    storage.set('lang', lang);
}

document.querySelectorAll('.lang button').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});
setLanguage(storage.get('lang') || 'en');

// Age and year
const now = new Date();
document.getElementById('age').textContent = now.getFullYear() - 1994;
document.getElementById('year').textContent = now.getFullYear();

// Career chart: stretch the scale to today and label the years
const career = document.querySelector('.career');
const years = career.querySelector('.career-years');
const FIRST_YEAR = 2017;
const START = parseFloat(getComputedStyle(career).getPropertyValue('--start'));
const end = now.getFullYear() + (now.getMonth() + now.getDate() / 31) / 12;
career.style.setProperty('--end', end.toFixed(3));

// A year that has only just begun would collide with the "today" label
for (let year = FIRST_YEAR; year < end - 0.4; year++) {
    const label = document.createElement('span');
    label.style.setProperty('--year', Math.max(year, START));
    label.textContent = year;
    years.append(label);
}
