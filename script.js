const themeBtn = document.getElementById('theme-btn');
const titleText = document.getElementById('title');

themeBtn.addEventListener('click', () => {
    // Check if the current theme is dark
    const currentTheme = document.body.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        // Switch to light mode
        document.body.removeAttribute('data-theme');
        titleText.textContent = 'Light Mode';
    } else {
        // Switch to dark mode
        document.body.setAttribute('data-theme', 'dark');
        titleText.textContent = 'Dark Mode';
    }
});