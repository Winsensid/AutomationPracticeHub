// Shared utility functions across all pages

// Initialize hint toggle functionality
function initHintToggle() {
    const toggleBtn = document.getElementById('hintToggleBtn');
    const hints = document.querySelectorAll('.selector-hint');
    let hintsVisible = false;

    // Load saved preference
    const savedPreference = localStorage.getItem('hintsVisible');
    if (savedPreference === 'true') {
        hintsVisible = true;
        showHints();
    }

    toggleBtn.addEventListener('click', function() {
        hintsVisible = !hintsVisible;
        
        if (hintsVisible) {
            showHints();
        } else {
            hideHints();
        }
        
        // Save preference
        localStorage.setItem('hintsVisible', hintsVisible);
    });

    function showHints() {
        hints.forEach(hint => hint.classList.add('visible'));
        toggleBtn.innerHTML = '<span class="hint-icon">👁️</span> Hide Hints';
        toggleBtn.classList.remove('hints-hidden');
    }

    function hideHints() {
        hints.forEach(hint => hint.classList.remove('visible'));
        toggleBtn.innerHTML = '<span class="hint-icon">💡</span> Show Hints';
        toggleBtn.classList.add('hints-hidden');
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initHintToggle();
});
