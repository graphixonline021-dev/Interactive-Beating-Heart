document.addEventListener('click', (event) => {
    // Create a new div element for the floating heart
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    
    // Position the heart exactly where the user clicked
    // Subtracting 10 offsets the element's width/height center point
    heart.style.left = `${event.clientX - 10}px`;
    heart.style.top = `${event.clientY - 10}px`;
    
    // Give it a slightly randomized size for variety
    const randomScale = Math.random() * 0.6 + 0.6; // Scale between 0.6 and 1.2
    heart.style.transform = `rotate(-45deg) scale(${randomScale})`;
    
    // Append the heart to the page body
    document.body.appendChild(heart);
    
    // Clean up the DOM by removing the heart after its CSS animation finishes (2 seconds)
    setTimeout(() => {
        heart.remove();
    }, 2000);
});