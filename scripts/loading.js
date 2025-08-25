document.addEventListener('DOMContentLoaded', function() {
    // Simulate loading progress
    let progress = 0;
    const progressBar = document.querySelector('.loading-progress');
    const loadingScreen = document.getElementById('loading-screen');
    
    // Smooth progress animation
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
            
            // Hide loading screen when progress reaches 100%
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                
                // Remove from DOM after animation
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }, 300);
        }
    }, 200);
    
    // Fallback: Hide loading screen if something goes wrong
    setTimeout(() => {
        if (progress < 100) {
            loadingScreen.classList.add('hidden');
            loadingScreen.style.display = 'none';
        }
    }, 5000);
});
