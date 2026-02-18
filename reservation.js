const resForm = document.getElementById('resForm');
const dateInput = document.getElementById('date');
const timeInput = document.getElementById('time');
const phoneInput = document.getElementById('phone');
const suggestions = document.getElementById('tableSuggestions');

// הגדרת תאריך מינימלי להיום
const now = new Date();
const todayStr = now.toISOString().split('T')[0];
if(dateInput) dateInput.setAttribute('min', todayStr);

// פונקציה להצגת הפופ-אפ המעוצב
function showStyledPopup(title, message, isError) {
    const modalElement = document.getElementById('statusModal');
    const modalIcon = document.getElementById('modalIcon');
    
    if (isError) {
        modalElement.classList.add('modal-error');
        if (modalIcon) modalIcon.className = 'fas fa-exclamation-circle';
    } else {
        modalElement.classList.remove('modal-error');
        if (modalIcon) modalIcon.className = 'fas fa-check-circle';
    }
    
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalBody').innerText = message;
    
    const myModal = new bootstrap.Modal(modalElement);
    myModal.show();
}

// בדיקת תקינות תאריך (סגור בשבת)
function validateDateTime() {
    if (!dateInput.value) return;
    const selectedDate = new Date(dateInput.value);
    const dayOfWeek = selectedDate.getDay(); 

    if (dayOfWeek === 6) { // שבת
        showStyledPopup("המסעדה סגורה", "בימי שבת אנו סגורים. נשמח לראותכם בשאר ימי השבוע!", true);
        dateInput.value = "";
        return;
    }
}

if(dateInput) dateInput.addEventListener('change', validateDateTime);

// לוגיקת שליחת הטופס / חשיפת הריבועים
resForm.addEventListener('submit', function(event) {
    // מונעים שליחה אוטומטית כדי לבדוק תנאים
    event.preventDefault(); 

    // 1. בדיקת התחברות
    const firstName = localStorage.getItem("firstName");
    if (!firstName) {
        showStyledPopup(
            "התחברות נדרשת", 
            "כדי להזמין מקום ב-NIS, עליכם להיות מחוברים למערכת. אנא התחברו דרך כפתור 'התחברות' בתפריט כדי להמשיך.", 
            true
        );
        return; 
    }

    // 2. בדיקת שדות ריקים
    if (!phoneInput.value.trim() || !dateInput.value || !timeInput.value) {
        showStyledPopup("פרטים חסרים", "נא למלא את כל השדות כדי שנמצא לכם שולחן.", true);
        return;
    }

    // 3. חשיפת הריבועים (אם הם עדיין מוסתרים)
    if (suggestions.classList.contains('suggestions-hidden')) {
        suggestions.classList.remove('suggestions-hidden');
        suggestions.classList.add('suggestions-visible');
        setTimeout(() => suggestions.scrollIntoView({ behavior: 'smooth' }), 300);
    } else {
        // אם הם כבר גלויים, נדרשת בחירה בתוך הריבועים
        const selectedLocation = document.querySelector('input[name="location"]:checked');
        if (!selectedLocation) {
            showStyledPopup("בחירת מיקום", "נא לבחור אזור ישיבה (בפנים/בחוץ/בר) כדי להשלים את ההזמנה.", true);
        } else {
            submitFinalForm(); // קריאה לפונקציית השליחה הסופית
        }
    }
});

// פונקציית השליחה הסופית
function submitFinalForm() { 
    // הוספת השם המלא מה-LocalStorage לשדה הנסתר לפני השליחה
    const fName = localStorage.getItem("firstName") || "אורח";
    const lName = localStorage.getItem("lastName") || "";
    const hiddenNameField = document.getElementById('hiddenFullName');
    if (hiddenNameField) {
        hiddenNameField.value = fName + " " + lName;
    }
    
    // שליחת הטופס לשרת (save_res)
    resForm.submit(); 
}

// בדיקת הודעות מה-URL (אחרי חזרה מהשרת)
window.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const message = urlParams.get('msg');
    if (message) {
        showStyledPopup("NIS Restaurant", decodeURIComponent(message), false);
        window.history.replaceState({}, document.title, window.location.pathname);
    }
});