document.addEventListener('DOMContentLoaded', function() {
    // --- DICTIONARY FOR I18N ---
    const translations = {
        ar: {
            site_title: "لسان - ترجمة فورية للنصوص والأكواد",
            history_btn: "سجل الترجمة",
            edit_name_btn: "تعديل الاسم",
            logout_btn: "تسجيل الخروج",
            text_mode_btn: "ترجمة نص",
            code_mode_btn: "ترجمة كود",
            source_placeholder: "اكتب النص هنا...",
            listen_source_title: "استمع للنص",
            swap_lang_title: "تبديل اللغات",
            listen_target_title: "استمع للترجمة",
            copy_title: "نسخ الترجمة",
            copied_title: "تم النسخ!",
            translate_btn: "ترجمة",
            history_title: "سجل الترجمة",
            back_to_translator_btn: "العودة للمترجم",
            edit_name_title: "تعديل الاسم",
            new_name_placeholder: "أدخل الاسم الجديد",
            save_btn: "حفظ",
            cancel_btn: "إلغاء",
            no_history_message: "لا يوجد ترجمات محفوظة بعد.",
            translation_error_message: "حدث خطأ أثناء الترجمة.",
            invalid_name_alert: "الرجاء إدخال اسم صالح.",
            tts_not_supported_alert: "عذراً، متصفحك لا يدعم ميزة النطق الصوتي.",
            lang_ar: "العربية",
            lang_en: "English",
            lang_fr: "Français",
        },
        en: {
            site_title: "Lisan - Instant Text and Code Translation",
            history_btn: "History",
            edit_name_btn: "Edit Name",
            logout_btn: "Logout",
            text_mode_btn: "Translate Text",
            code_mode_btn: "Translate Code",
            source_placeholder: "Enter text here...",
            listen_source_title: "Listen to source",
            swap_lang_title: "Swap Languages",
            listen_target_title: "Listen to translation",
            copy_title: "Copy Translation",
            copied_title: "Copied!",
            translate_btn: "Translate",
            history_title: "Translation History",
            back_to_translator_btn: "Back to Translator",
            edit_name_title: "Edit Name",
            new_name_placeholder: "Enter new name",
            save_btn: "Save",
            cancel_btn: "Cancel",
            no_history_message: "No saved translations yet.",
            translation_error_message: "An error occurred during translation.",
            invalid_name_alert: "Please enter a valid name.",
            tts_not_supported_alert: "Sorry, your browser does not support Text-to-Speech.",
            lang_ar: "العربية",
            lang_en: "English",
            lang_fr: "Français",
        },
        fr: {
            site_title: "Lisan - Traduction Instantanée de Texte et de Code",
            history_btn: "Historique",
            edit_name_btn: "Modifier le nom",
            logout_btn: "Déconnexion",
            text_mode_btn: "Traduire Texte",
            code_mode_btn: "Traduire Code",
            source_placeholder: "Entrez le texte ici...",
            listen_source_title: "Écouter la source",
            swap_lang_title: "Inverser les langues",
            listen_target_title: "Écouter la traduction",
            copy_title: "Copier la traduction",
            copied_title: "Copié !",
            translate_btn: "Traduire",
            history_title: "Historique de traduction",
            back_to_translator_btn: "Retour au traducteur",
            edit_name_title: "Modifier le nom",
            new_name_placeholder: "Entrez le nouveau nom",
            save_btn: "Enregistrer",
            cancel_btn: "Annuler",
            no_history_message: "Aucune traduction enregistrée pour le moment.",
            translation_error_message: "Une erreur s'est produite lors de la traduction.",
            invalid_name_alert: "Veuillez entrer un nom valide.",
            tts_not_supported_alert: "Désolé, votre navigateur ne prend pas en charge la synthèse vocale.",
            lang_ar: "العربية",
            lang_en: "English",
            lang_fr: "Français",
        }
    };

    // --- Element References ---
    const logoBtn = document.getElementById('logo-btn');
    const sourceLang = document.getElementById('source-lang');
    const targetLang = document.getElementById('target-lang');
    const sourceText = document.getElementById('source-text');
    const targetText = document.getElementById('target-text');
    const translateBtn = document.getElementById('translate-btn');
    const swapBtn = document.getElementById('swap-languages');
    const textModeBtn = document.getElementById('text-mode-btn');
    const codeModeBtn = document.getElementById('code-mode-btn');
    const sourceTtsBtn = document.getElementById('source-tts-btn');
    const targetTtsBtn = document.getElementById('target-tts-btn');
    const copyBtn = document.getElementById('copy-btn');
    
    const translatorPage = document.getElementById('translator-page');
    const historyPage = document.getElementById('history-page');
    const historyBtn = document.getElementById('history-btn');
    const backToTranslatorBtn = document.getElementById('back-to-translator-btn');
    const historyItemsContainer = document.getElementById('history-items');

    const editNameBtn = document.getElementById('edit-name');
    const editNameModal = document.getElementById('edit-name-modal');
    const newNameInput = document.getElementById('new-name-input');
    const saveNameBtn = document.getElementById('save-name-btn');
    const cancelNameBtn = document.getElementById('cancel-name-btn');

    const langButtons = document.querySelectorAll('.lang-dropdown .lang-btn');
    const currentLangBtnImg = document.querySelector('.current-lang img');

    // --- State Variables ---
    let currentUser = null;
    let currentMode = 'text';
    let currentLang = localStorage.getItem('lisanLang') || 'ar';

    // --- Language Definitions (for translation API) ---
    const textLanguages = { "ar": "العربية", "en": "English", "fr": "Français", "es": "Español", "de": "Deutsch", "ja": "日本語", "ko": "한국어", "ru": "Русский" };
    const codeLanguages = { "python": "Python", "javascript": "JavaScript", "java": "Java", "csharp": "C#", "cpp": "C++", "go": "Go", "ruby": "Ruby", "php": "PHP" };

    // --- I18N & Language Switching ---
    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('lisanLang', lang);
        const dict = translations[lang];
        
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

        document.querySelectorAll('[data-key]').forEach(element => {
            const key = element.getAttribute('data-key');
            if (dict[key]) element.textContent = dict[key];
        });

        document.querySelectorAll('[data-key-placeholder]').forEach(element => {
            const key = element.getAttribute('data-key-placeholder');
            if (dict[key]) element.placeholder = dict[key];
        });
        
        document.querySelectorAll('[data-key-title]').forEach(element => {
            const key = element.getAttribute('data-key-title');
            if (dict[key]) element.title = dict[key];
        });

        const flagCode = { ar: 'sa', en: 'us', fr: 'fr' }[lang];
        currentLangBtnImg.src = `https://flagcdn.com/w20/${flagCode}.png`;
        currentLangBtnImg.alt = dict[`lang_${lang}`];

        // Re-populate select elements with the correct language names
        populateSelect(sourceLang, currentMode === 'text' ? textLanguages : codeLanguages, sourceLang.value );
        populateSelect(targetLang, currentMode === 'text' ? textLanguages : codeLanguages, targetLang.value);
    }

    langButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const lang = e.currentTarget.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // --- Page Switching Logic ---
    function showTranslatorPage() {
        translatorPage.classList.remove('hidden');
        historyPage.classList.add('hidden');
    }

    function showHistoryPage() {
        historyPage.classList.remove('hidden');
        translatorPage.classList.add('hidden');
        loadTranslationHistory(); // Load history every time the page is shown
    }

    logoBtn.addEventListener('click', (e) => { e.preventDefault(); showTranslatorPage(); });
    historyBtn.addEventListener('click', (e) => { e.preventDefault(); showHistoryPage(); });
    backToTranslatorBtn.addEventListener('click', (e) => { e.preventDefault(); showTranslatorPage(); });

    // --- Authentication Handling ---
    window.handleCredentialResponse = function(response) {
        try {
            const decodedToken = jwt_decode(response.credential);
            currentUser = { email: decodedToken.email, name: decodedToken.name, picture: decodedToken.picture };
            updateUIForUser();
            saveUserToLocalStorage();
        } catch (error) {
            console.error("Error decoding token:", error);
        }
    }

    function updateUIForUser() {
        if (currentUser) {
            document.querySelector('.g_id_signin').classList.add('hidden');
            const userProfile = document.getElementById('user-profile');
            userProfile.classList.remove('hidden');
            document.getElementById('user-pic').src = currentUser.picture;
            document.getElementById('user-name').textContent = currentUser.name;
        }
    }
    
    function saveUserToLocalStorage() { if (currentUser) localStorage.setItem('lisanUser', JSON.stringify(currentUser)); }
    function loadUserFromLocalStorage() {
        const savedUser = localStorage.getItem('lisanUser');
        if (savedUser) {
            currentUser = JSON.parse(savedUser);
            updateUIForUser();
        }
    }

    document.getElementById('logout-btn').addEventListener('click', (e) => {
        e.preventDefault();
        currentUser = null;
        localStorage.removeItem('lisanUser');
        google.accounts.id.disableAutoSelect();
        location.reload();
    });

    // --- Edit Name Logic ---
    editNameBtn.addEventListener('click', (e) => {
        e.preventDefault();
        newNameInput.value = currentUser.name;
        editNameModal.classList.remove('hidden');
    });

    cancelNameBtn.addEventListener('click', () => editNameModal.classList.add('hidden'));

    saveNameBtn.addEventListener('click', () => {
        const newName = newNameInput.value.trim();
        if (newName && currentUser) {
            currentUser.name = newName;
            saveUserToLocalStorage();
            updateUIForUser();
            editNameModal.classList.add('hidden');
        } else {
            alert(translations[currentLang].invalid_name_alert);
        }
    });

    // --- Text-to-Speech (TTS) & Copy Logic ---
    function speakText(text, lang) {
        if (!text) return;
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = lang;
            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(utterance);
        } else {
            alert(translations[currentLang].tts_not_supported_alert);
        }
    }

    sourceTtsBtn.addEventListener('click', () => speakText(sourceText.value, sourceLang.value));
    targetTtsBtn.addEventListener('click', () => speakText(targetText.textContent, targetLang.value));
    
    copyBtn.addEventListener('click', () => {
        const textToCopy = targetText.textContent;
        if (textToCopy) {
            navigator.clipboard.writeText(textToCopy).then(() => {
                copyBtn.title = translations[currentLang].copied_title;
                setTimeout(() => { copyBtn.title = translations[currentLang].copy_title; }, 2000);
            });
        }
    });

    // --- Translation History Logic (Works for everyone) ---
    function saveTranslationToHistory(source, translation, sourceLangName, targetLangName) {
        const historyKey = 'lisanLocalHistory';
        let history = JSON.parse(localStorage.getItem(historyKey)) || [];
        const newEntry = { sourceText: source, translatedText: translation, sourceLang: sourceLangName, targetLang: targetLangName, timestamp: new Date().toISOString() };
        history.unshift(newEntry);
        if (history.length > 50) history.pop();
        localStorage.setItem(historyKey, JSON.stringify(history));
    }

    function loadTranslationHistory() {
        const historyKey = 'lisanLocalHistory';
        const history = JSON.parse(localStorage.getItem(historyKey)) || [];
        displayTranslationHistory(history);
    }

    function displayTranslationHistory(history) {
        historyItemsContainer.innerHTML = '';
        if (history.length === 0) {
            historyItemsContainer.innerHTML = `<p class="no-history">${translations[currentLang].no_history_message}</p>`;
            return;
        }
        history.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'history-item';
            itemDiv.innerHTML = `
                <p class="source-text">${item.sourceText}</p>
                <p class="translated-text">${item.translatedText}</p>
                <p class="meta">${item.sourceLang} → ${item.targetLang} • ${new Date(item.timestamp).toLocaleString(currentLang)}</p>
            `;
            historyItemsContainer.appendChild(itemDiv);
        });
    }

    // --- Application Logic ---
    function setMode(mode) {
        currentMode = mode;
        const isTextMode = mode === 'text';
        textModeBtn.classList.toggle('active', isTextMode);
        codeModeBtn.classList.toggle('active', !isTextMode);
        document.querySelectorAll('.tts-button, #copy-btn').forEach(btn => btn.classList.toggle('hidden', !isTextMode));
        swapBtn.style.display = isTextMode ? 'flex' : 'none';

        if (isTextMode) {
            populateSelect(sourceLang, textLanguages, 'ar');
            populateSelect(targetLang, textLanguages, 'en');
            sourceText.placeholder = translations[currentLang].source_placeholder;
        } else {
            populateSelect(sourceLang, codeLanguages, 'javascript');
            populateSelect(targetLang, codeLanguages, 'python');
            sourceText.placeholder = "Enter code here..."; // Placeholder for code mode
        }
    }

    function populateSelect(selectElement, languages, defaultLang) {
        const currentValue = selectElement.value || defaultLang;
        selectElement.innerHTML = '';
        for (const code in languages) {
            const option = document.createElement('option');
            option.value = code;
            option.textContent = languages[code];
            selectElement.appendChild(option);
        }
        selectElement.value = currentValue;
    }

    translateBtn.addEventListener('click', async () => {
        const textToTranslate = sourceText.value.trim();
        if (!textToTranslate) return;

        targetText.textContent = '...';
        translateBtn.disabled = true;
        
        try {
            let translatedText = '';
            if (currentMode === 'text') {
                translatedText = await translateText(textToTranslate, sourceLang.value, targetLang.value);
            } else {
                translatedText = await translateCode(textToTranslate, sourceLang.value, targetLang.value);
            }
            targetText.textContent = translatedText;
            
            const sourceLangName = (currentMode === 'text' ? textLanguages : codeLanguages)[sourceLang.value];
            const targetLangName = (currentMode === 'text' ? textLanguages : codeLanguages)[targetLang.value];
            saveTranslationToHistory(textToTranslate, translatedText, sourceLangName, targetLangName);

        } catch (error) {
            targetText.textContent = translations[currentLang].translation_error_message;
            console.error('Translation Error:', error);
        } finally {
            translateBtn.disabled = false;
        }
    });

    async function translateText(text, source, target) {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text )}&langpair=${source}|${target}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        if (data.responseStatus !== 200) throw new Error(`API Error: ${data.responseDetails}`);
        return data.responseData.translatedText;
    }

    async function translateCode(code, source, target) {
        // Placeholder for actual code translation API
        return new Promise(resolve => setTimeout(() => resolve(`// Code translated from ${source} to ${target}\n\n${code}`), 1000));
    }

    // --- Event Listeners ---
    swapBtn.addEventListener('click', () => {
        if (currentMode !== 'text') return;
        const tempVal = sourceLang.value;
        sourceLang.value = targetLang.value;
        targetLang.value = tempVal;
    });
    
    textModeBtn.addEventListener('click', () => setMode('text'));
    codeModeBtn.addEventListener('click', () => setMode('code'));

    // --- Initialization ---
    function initialize() {
        loadUserFromLocalStorage();
        setLanguage(currentLang); // Set initial language for UI
        setMode('text'); // Set initial mode
        showTranslatorPage(); // Show the main page
    }

    initialize();
    
    // THIS IS THE END OF THE SCRIPT. IT IS COMPLETE.
});