document.addEventListener("DOMContentLoaded", function () {
    // --- 1. ניהול ברכת המשתמש והתנתקות ---
    const greetingElement = document.getElementById("user-greeting");
    
    // שליפת נתונים מה-localStorage
    const firstName = localStorage.getItem("firstName");
    const lastName = localStorage.getItem("lastName");

    if (firstName && lastName) {
        // אם המשתמש מחובר - מציגים שם וכפתור התנתקות (עם javascript:void(0))
        greetingElement.innerHTML = `
            <span>שלום ${firstName} ${lastName}</span>
            <a href="javascript:void(0)" id="logout-link" class="logout-btn-style">התנתקות</a>
        `;

        // הוספת פונקציונליות לכפתור ההתנתקות החדש שנוצר
        document.getElementById("logout-link").addEventListener("click", function() {
            localStorage.removeItem("firstName");
            localStorage.removeItem("lastName");
            // חזרה לדף הבית ורענון
            window.location.href = "/";
        });
    } else {
        // אם אין משתמש - מציגים אורח
        greetingElement.innerText = "שלום אורח";
    }

    // --- 2. לוגיקת הפופאפ מה-URL (מנגנון msg) ---
    const urlParams = new URLSearchParams(window.location.search);
    const message = urlParams.get('msg');

    if (message) {
        showStatusModal("הודעה מהמערכת", message);
        // ניקוי ה-URL כדי שהפופאפ לא יחזור בריענון
        window.history.replaceState({}, document.title, window.location.pathname);
    }
});

// פונקציה להצגת המודאל של Bootstrap
function showStatusModal(title, message) {
    const modalElement = document.getElementById('statusModal');
    if (modalElement) {
        const titleEl = document.getElementById('modalTitle');
        const bodyEl = document.getElementById('modalBody');
        
        if (titleEl) titleEl.innerText = title;
        if (bodyEl) bodyEl.innerText = decodeURIComponent(message);
        
        const myModal = new bootstrap.Modal(modalElement);
        myModal.show();
    }
}