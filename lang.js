// 1. បង្កើតកន្លែងសម្រាប់ Google Translate លាក់ខ្លួន
let gtDiv = document.createElement('div');
gtDiv.id = 'google_translate_element';
gtDiv.style.display = 'none';
document.body.appendChild(gtDiv);

// 2. ទាញយកកម្មវិធី Google Translate មកដាក់ក្នុងវិបសាយ
window.googleTranslateElementInit = function() {
    new google.translate.TranslateElement({
        pageLanguage: 'km', 
        includedLanguages: 'en,zh-CN,vi,km',
        autoDisplay: false
    }, 'google_translate_element');
};

let gtScript = document.createElement('script');
gtScript.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
document.body.appendChild(gtScript);

// 3. មុខងារនៅពេលអតិថិជនជ្រើសរើសភាសា
function changeLanguage(lang) {
    // កំណត់ Cookie សម្រាប់ Google Translate
    if (lang === 'km') {
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    } else {
        document.cookie = "googtrans=/km/" + lang + "; path=/";
    }
    // ផ្ទុកទំព័រឡើងវិញដើម្បីឱ្យការបកប្រែមានប្រសិទ្ធភាព
    window.location.reload();
}

// 4. កំណត់តម្លៃប្រអប់ជ្រើសរើសឱ្យត្រូវនឹងភាសាដែលកំពុងប្រើពេលបើកទំព័រ
document.addEventListener('DOMContentLoaded', () => {
    let match = document.cookie.match(/googtrans=\/km\/([a-zA-Z-]+)/);
    let currentLang = match ? match[1] : 'km';
    
    let selects = document.querySelectorAll('.lang-select');
    selects.forEach(select => {
        select.value = currentLang;
    });
});