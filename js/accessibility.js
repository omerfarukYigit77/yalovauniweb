// ============================================================
// ACCESSIBILITY JS LOGIC
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    const accessBtn = document.getElementById('accessBtn');
    const accessPanel = document.getElementById('accessPanel');
    const accessClose = document.getElementById('accessClose');
    const accessReset = document.getElementById('accessReset');
    const accessItems = document.querySelectorAll('.access-item');

    // Toggle Panel
    if (accessBtn && accessPanel) {
        accessBtn.addEventListener('click', () => {
            accessPanel.classList.toggle('open');
        });

        accessClose.addEventListener('click', () => {
            accessPanel.classList.remove('open');
        });
    }

    // Load saved settings from localStorage
    const savedSettings = JSON.parse(localStorage.getItem('accessibilitySettings')) || {};
    
    // Apply saved settings on page load
    Object.keys(savedSettings).forEach(action => {
        if (savedSettings[action]) {
            document.body.classList.add(`acc-${action}`);
            const item = document.querySelector(`.access-item[data-action="${action}"]`);
            if (item) item.classList.add('active');
        }
    });

    // Handle Item Clicks
    accessItems.forEach(item => {
        item.addEventListener('click', () => {
            const action = item.getAttribute('data-action');
            
            // Toggle active state visually
            item.classList.toggle('active');
            
            // Toggle body class
            const bodyClass = `acc-${action}`;
            document.body.classList.toggle(bodyClass);
            
            // Save to localStorage
            const settings = JSON.parse(localStorage.getItem('accessibilitySettings')) || {};
            settings[action] = document.body.classList.contains(bodyClass);
            localStorage.setItem('accessibilitySettings', JSON.stringify(settings));
        });
    });

    // Handle Reset
    if (accessReset) {
        accessReset.addEventListener('click', () => {
            // Remove all acc- classes from body
            document.body.classList.remove('acc-large-text', 'acc-high-contrast', 'acc-grayscale', 'acc-highlight-links', 'acc-dyslexia');
            
            // Remove active state from items
            accessItems.forEach(item => item.classList.remove('active'));
            
            // Clear localStorage
            localStorage.removeItem('accessibilitySettings');
            
            // Close panel
            accessPanel.classList.remove('open');
        });
    }
});
