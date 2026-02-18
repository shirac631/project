
window.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const message = urlParams.get('msg');

    if (message) {
        const modalElement = document.getElementById('statusModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');

        if (modalElement && modalTitle && modalBody) {
            modalTitle.innerText = "הודעת מערכת";
            modalBody.innerText = decodeURIComponent(message);

            const myModal = new bootstrap.Modal(modalElement);
            myModal.show();
            
            const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
            window.history.replaceState({}, document.title, cleanUrl);
        }
    }
});

