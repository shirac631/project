function revealForm() {
    const formSection = document.getElementById('formSection');
    const ctaSection = document.getElementById('ctaSection');
    ctaSection.style.display = 'none';
    formSection.classList.add('visible');
    
    setTimeout(() => {
        formSection.scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

function validateJobForm() {
    const idVal = document.getElementById('id_number').value;
    const fileInput = document.getElementById('cv_file');
    let errorMsg = "";

    if (idVal.length !== 9 || isNaN(idVal)) {
        errorMsg = "תעודת זהות חייבת להכיל בדיוק 9 ספרות.";
    }

    if (!errorMsg && fileInput.files.length > 0) {
        const fileName = fileInput.files[0].name.toLowerCase();
        const allowedExtensions = ['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png'];
        const isValidFile = allowedExtensions.some(ext => fileName.endsWith(ext));
        
        if (!isValidFile) {
            errorMsg = "נא להעלות קובץ מסוג PDF, Word או תמונה בלבד.";
        }
    }

    if (errorMsg) {
        const modalEl = document.getElementById('statusModal');
        if (modalEl) {
            document.getElementById('modalTitle').innerText = "שגיאה בהגשה";
            document.getElementById('modalBody').innerText = errorMsg;
            const bsModal = new bootstrap.Modal(modalEl);
            bsModal.show();
        } 
        else 
            alert(errorMsg);
        return false;
    }

    return true; 
}