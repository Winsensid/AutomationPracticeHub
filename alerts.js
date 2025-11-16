// Alerts Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('🔔 Alerts Page Loaded!');
    initAlerts();
});

function initAlerts() {
    const alertBtn = document.getElementById('alertBtn');
    const confirmBtn = document.getElementById('confirmBtn');
    const promptBtn = document.getElementById('promptBtn');
    const alertResult = document.getElementById('alertResult');

    alertBtn.addEventListener('click', function() {
        alert('This is a simple alert dialog!\n\nPractice handling this in your automation tests.');
        alertResult.innerHTML = '<strong>Alert shown!</strong> User clicked OK.';
        alertResult.style.display = 'block';
    });

    confirmBtn.addEventListener('click', function() {
        const result = confirm('Do you want to proceed?\n\nClick OK or Cancel to practice confirm dialogs.');
        alertResult.innerHTML = `<strong>Confirm result:</strong> User clicked ${result ? 'OK' : 'Cancel'}`;
        alertResult.style.display = 'block';
    });

    promptBtn.addEventListener('click', function() {
        const result = prompt('What is your name?\n\nEnter text to practice prompt dialogs:', 'Test User');
        if (result !== null) {
            alertResult.innerHTML = `<strong>Prompt result:</strong> User entered "${result}"`;
        } else {
            alertResult.innerHTML = '<strong>Prompt result:</strong> User clicked Cancel';
        }
        alertResult.style.display = 'block';
    });
}
