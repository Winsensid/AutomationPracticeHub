// Dynamic Content Page - JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('⏳ Dynamic Content Page Loaded!');
    initDynamicContent();
});

function initDynamicContent() {
    // Load Data Button with delay
    const loadDataBtn = document.getElementById('loadDataBtn');
    const loadedContent = document.getElementById('loadedContent');

    loadDataBtn.addEventListener('click', function() {
        loadDataBtn.disabled = true;
        loadDataBtn.textContent = 'Loading...';
        
        setTimeout(function() {
            loadedContent.innerHTML = '<strong>✅ Data Loaded!</strong><p>This content appeared after a 3-second delay. Perfect for practicing explicit waits!</p>';
            loadedContent.classList.add('show');
            loadedContent.style.display = 'block';
            loadDataBtn.textContent = 'Load Data (3s delay)';
            loadDataBtn.disabled = false;
        }, 3000);
    });

    // Show Hidden Element
    const showHiddenBtn = document.getElementById('showHiddenBtn');
    const hiddenElement = document.getElementById('hiddenElement');

    showHiddenBtn.addEventListener('click', function() {
        if (hiddenElement.style.display === 'none') {
            hiddenElement.style.display = 'block';
            showHiddenBtn.textContent = 'Hide Element';
        } else {
            hiddenElement.style.display = 'none';
            showHiddenBtn.textContent = 'Show Hidden Element';
        }
    });

    // Dynamic List
    const addItemBtn = document.getElementById('addItemBtn');
    const removeItemBtn = document.getElementById('removeItemBtn');
    const dynamicList = document.getElementById('dynamicList');
    let itemCount = 0;
    const MAX_ITEMS = 10;

    addItemBtn.addEventListener('click', function() {
        const currentItems = dynamicList.querySelectorAll('li').length;
        
        if (currentItems >= MAX_ITEMS) {
            alert(`Maximum limit reached! You can only add up to ${MAX_ITEMS} items.`);
            addItemBtn.disabled = true;
            addItemBtn.textContent = 'Maximum Reached';
            return;
        }
        
        itemCount++;
        const li = document.createElement('li');
        li.textContent = `Dynamic Item ${itemCount} - Added at ${new Date().toLocaleTimeString()}`;
        li.setAttribute('data-item', itemCount);
        dynamicList.appendChild(li);
        
        // Check if we've reached the limit
        if (dynamicList.querySelectorAll('li').length >= MAX_ITEMS) {
            addItemBtn.disabled = true;
            addItemBtn.textContent = 'Maximum Reached';
        }
    });

    removeItemBtn.addEventListener('click', function() {
        const items = dynamicList.querySelectorAll('li');
        if (items.length > 0) {
            dynamicList.removeChild(items[items.length - 1]);
            
            // Re-enable add button if we're below the limit
            if (items.length <= MAX_ITEMS) {
                addItemBtn.disabled = false;
                addItemBtn.textContent = 'Add List Item';
            }
        }
    });

    // Progress Bar
    const startProgressBtn = document.getElementById('startProgressBtn');
    const progressBar = document.getElementById('progressBar');

    startProgressBtn.addEventListener('click', function() {
        startProgressBtn.disabled = true;
        let progress = 0;
        progressBar.style.width = '0%';
        progressBar.textContent = '0%';

        const interval = setInterval(function() {
            progress += 10;
            progressBar.style.width = progress + '%';
            progressBar.textContent = progress + '%';

            if (progress >= 100) {
                clearInterval(interval);
                startProgressBtn.disabled = false;
                setTimeout(function() {
                    progressBar.style.width = '0%';
                    progressBar.textContent = '0%';
                }, 2000);
            }
        }, 300);
    });

    // Countdown Timer
    const startCountdownBtn = document.getElementById('startCountdownBtn');
    const countdownDisplay = document.getElementById('countdownDisplay');
    const countdownComplete = document.getElementById('countdownComplete');

    startCountdownBtn.addEventListener('click', function() {
        startCountdownBtn.disabled = true;
        countdownComplete.style.display = 'none';
        let count = 5;
        countdownDisplay.textContent = count;

        const interval = setInterval(function() {
            count--;
            countdownDisplay.textContent = count;

            if (count <= 0) {
                clearInterval(interval);
                countdownComplete.style.display = 'block';
                countdownComplete.classList.add('show');
                startCountdownBtn.disabled = false;
            }
        }, 1000);
    });

    // Text Update
    const updateTextBtn = document.getElementById('updateTextBtn');
    const dynamicText = document.getElementById('dynamicText');
    let updateCount = 0;

    updateTextBtn.addEventListener('click', function() {
        updateCount++;
        dynamicText.textContent = `Updated Text #${updateCount} - ${new Date().toLocaleTimeString()}`;
    });
}
