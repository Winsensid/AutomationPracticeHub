// Tables Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('📊 Tables Page Loaded!');
    initTableActions();
});

function initTableActions() {
    const editButtons = document.querySelectorAll('.btn-edit');

    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const rowId = this.getAttribute('data-row');
            const row = document.querySelector(`tr[data-id="${rowId}"]`);
            const name = row.cells[1].textContent;
            const email = row.cells[2].textContent;
            
            alert(`Editing User:\n\nID: ${rowId}\nName: ${name}\nEmail: ${email}\n\nIn a real app, this would open an edit form.`);
        });
    });
}
