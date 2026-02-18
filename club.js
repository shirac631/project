
    document.getElementById('joinClubBtn').addEventListener('click', function() {
        var formSection = document.getElementById('clubFormSection');
        formSection.classList.remove('form-hidden');
        formSection.classList.add('form-visible');
        this.style.display = 'none';
    });

    window.addEventListener('DOMContentLoaded', function() {
        const urlParams = new URLSearchParams(window.location.search);
        const message = urlParams.get('msg');
        if (message) {
            const modalElement = document.getElementById('statusModal');
            if (modalElement) {
                document.getElementById('modalTitle').innerText = "NIS CLUB";
                document.getElementById('modalBody').innerText = decodeURIComponent(message);
                const bsModal = new bootstrap.Modal(modalElement);
                bsModal.show();
                window.history.replaceState({}, document.title, window.location.pathname);
            }
        }
    });
