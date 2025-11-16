// Complex Scenarios JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('⚡ Complex Scenarios Page Loaded!');
    initEnableDisable();
    initInfiniteScroll();
    initCustomComponent();
});

// Enable/Disable Toggle
function initEnableDisable() {
    const toggleBtn = document.getElementById('toggleBtn');
    const conditionalInput = document.getElementById('conditionalInput');
    const inputStatus = document.getElementById('inputStatus');

    toggleBtn.addEventListener('click', function() {
        if (conditionalInput.disabled) {
            conditionalInput.disabled = false;
            toggleBtn.textContent = 'Disable Input';
            inputStatus.textContent = 'Status: Enabled';
            inputStatus.style.color = '#10b981';
            conditionalInput.focus();
        } else {
            conditionalInput.disabled = true;
            toggleBtn.textContent = 'Enable Input';
            inputStatus.textContent = 'Status: Disabled';
            inputStatus.style.color = '#ef4444';
        }
    });
}

// Infinite Scroll Simulation
function initInfiniteScroll() {
    const scrollContainer = document.getElementById('scrollContainer');
    const scrollContent = document.getElementById('scrollContent');
    const loadingIndicator = document.getElementById('loadingIndicator');
    let itemCount = 3;
    const MAX_ITEMS = 20;
    let isLoading = false;

    scrollContainer.addEventListener('scroll', function() {
        if (isLoading || itemCount >= MAX_ITEMS) return;

        const scrollTop = scrollContainer.scrollTop;
        const scrollHeight = scrollContainer.scrollHeight;
        const clientHeight = scrollContainer.clientHeight;

        // Check if scrolled near bottom (within 50px)
        if (scrollTop + clientHeight >= scrollHeight - 50) {
            loadMoreItems();
        }
    });

    function loadMoreItems() {
        if (isLoading) return;
        
        isLoading = true;
        loadingIndicator.classList.remove('loading-hidden');

        // Simulate loading delay
        setTimeout(() => {
            const itemsToAdd = Math.min(3, MAX_ITEMS - itemCount);
            
            for (let i = 0; i < itemsToAdd; i++) {
                itemCount++;
                const newItem = document.createElement('div');
                newItem.className = 'scroll-item';
                newItem.textContent = `Item ${itemCount}`;
                scrollContent.appendChild(newItem);
            }

            if (itemCount >= MAX_ITEMS) {
                loadingIndicator.textContent = 'No more items (Max: 20)';
                loadingIndicator.style.color = '#f59e0b';
            }

            isLoading = false;
            loadingIndicator.classList.add('loading-hidden');
        }, 800);
    }
}

// Custom Component
function initCustomComponent() {
    const expandBtn = document.getElementById('expandBtn');
    const componentBody = document.getElementById('componentBody');
    const submitComponent = document.getElementById('submitComponent');
    const hiddenInput = document.getElementById('hiddenInput');

    expandBtn.addEventListener('click', function() {
        if (componentBody.classList.contains('collapsed')) {
            componentBody.classList.remove('collapsed');
            expandBtn.textContent = 'Collapse';
            hiddenInput.focus();
        } else {
            componentBody.classList.add('collapsed');
            expandBtn.textContent = 'Expand';
        }
    });

    submitComponent.addEventListener('click', function() {
        const value = hiddenInput.value.trim();
        if (value) {
            alert(`Component submitted with value: "${value}"`);
            hiddenInput.value = '';
        } else {
            alert('Please enter a value in the hidden input!');
        }
    });
}
