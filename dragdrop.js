// Drag & Drop Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎯 Drag & Drop Page Loaded!');
    initDragDrop();
});

function initDragDrop() {
    const draggableItems = document.querySelectorAll('.draggable-item');
    const dropZone = document.getElementById('dropZone');
    let dropCount = 0;
    const MAX_DROPS = 3;

    draggableItems.forEach(item => {
        item.addEventListener('dragstart', function(e) {
            if (dropCount >= MAX_DROPS) {
                e.preventDefault();
                return;
            }
            e.dataTransfer.setData('text/plain', e.target.id);
            e.target.classList.add('dragging');
        });

        item.addEventListener('dragend', function(e) {
            e.target.classList.remove('dragging');
        });
    });

    dropZone.addEventListener('dragover', function(e) {
        if (dropCount < MAX_DROPS) {
            e.preventDefault();
            dropZone.classList.add('drag-over');
        }
    });

    dropZone.addEventListener('dragleave', function() {
        dropZone.classList.remove('drag-over');
    });

    dropZone.addEventListener('drop', function(e) {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
        
        if (dropCount >= MAX_DROPS) {
            return;
        }
        
        const id = e.dataTransfer.getData('text/plain');
        const draggableElement = document.getElementById(id);
        
        if (draggableElement) {
            dropCount++;
            
            const clone = draggableElement.cloneNode(true);
            clone.id = id + '-dropped-' + Date.now();
            clone.classList.add('dropped-item');
            clone.draggable = false;
            dropZone.appendChild(clone);
            
            // Add success message
            const message = document.createElement('p');
            message.textContent = `✅ ${draggableElement.textContent} dropped successfully! (${dropCount}/${MAX_DROPS})`;
            message.style.color = '#28a745';
            message.style.marginTop = '10px';
            dropZone.appendChild(message);
            
            // Disable dragging if limit reached
            if (dropCount >= MAX_DROPS) {
                const limitMessage = document.createElement('p');
                limitMessage.textContent = `🚫 Maximum limit reached! No more items can be dropped.`;
                limitMessage.style.color = '#dc3545';
                limitMessage.style.fontWeight = 'bold';
                limitMessage.style.marginTop = '15px';
                dropZone.appendChild(limitMessage);
                
                // Disable all draggable items
                draggableItems.forEach(item => {
                    item.draggable = false;
                    item.style.opacity = '0.5';
                    item.style.cursor = 'not-allowed';
                });
            }
        }
    });
}
