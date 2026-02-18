document.addEventListener('DOMContentLoaded', function() {
const contactForm = document.querySelector('form[action="/save_contact"]');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const phone = document.getElementById('phone').value.trim();
        
        let errorMessage = "";

        // 1. ולידציה לשמות: בדיקה שהשם הפרטי ושם המשפחה ארוכים מאות אחת
        if (firstName.length <= 1 || lastName.length <= 1) {
            errorMessage = "שם פרטי ושם משפחה חייבים להכיל לפחות 2 אותיות.";
        }

        //  ולידציה לטלפון
        const phoneRegex = /^0\d{9}$/;
        if (!errorMessage && !phoneRegex.test(phone)) {
            errorMessage = "מספר הטלפון חייב להתחיל ב-0 ולהכיל בדיוק 10 ספרות.";
        }

        if (errorMessage) {
            event.preventDefault(); // מונע מהטופס להישלח לשרת
            
            const modalEl = document.getElementById('statusModal');
            if (modalEl) {
                document.getElementById('modalTitle').innerText = "שגיאה במילוי הטופס";
                document.getElementById('modalBody').innerText = errorMessage;
                
                const bsModal = new bootstrap.Modal(modalEl);
                bsModal.show();
            } else {
                alert(errorMessage); // גיבוי במידה והמודאל לא נטען
            }
        }
    });
}
});

function checkAndShowModal() {
const params = new URLSearchParams(window.location.search);
const msg = params.get('msg');

if (msg) {
    const modalEl = document.getElementById('statusModal');
    if (modalEl) {
        document.getElementById('modalTitle').innerText = "עדכון";
        document.getElementById('modalBody').innerText = decodeURIComponent(msg);
        const bsModal = new bootstrap.Modal(modalEl);
        bsModal.show();
        window.history.replaceState({}, document.title, window.location.pathname);
    }
}
}

checkAndShowModal();
setTimeout(checkAndShowModal, 500);