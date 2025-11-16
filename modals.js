// Modals Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('🪟 Modals Page Loaded!');
    initModal();
});

function initModal() {
    const openModalBtn = document.getElementById('openModalBtn');
    const modal = document.getElementById('myModal');
    const closeModal = document.getElementById('closeModal');
    const modalSubmitBtn = document.getElementById('modalSubmitBtn');
    const modalInput = document.getElementById('modalInput');
    const modalResult = document.getElementById('modalResult');

    openModalBtn.addEventListener('click', function() {
        modal.classList.add('show');
    });

    closeModal.addEventListener('click', function() {
        modal.classList.remove('show');
    });

    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.classList.remove('show');
        }
    });

    modalSubmitBtn.addEventListener('click', function() {
        const value = modalInput.value;
        modalResult.textContent = `You entered: ${value || 'Nothing'}`;
        modalResult.style.display = 'block';
    });
}
