// Add subtle animation when page loads
document.addEventListener('DOMContentLoaded', function() {
    const card = document.querySelector('.card');
    
    setTimeout(() => {
        card.style.opacity = '1';
    }, 100);
});

// Add floating flower effect on click
document.addEventListener('click', function(e) {
    createFlower(e.clientX, e.clientY);
});

function createFlower(x, y) {
    const flower = document.createElement('div');
    flower.innerHTML = '🌸';
    flower.style.position = 'fixed';
    flower.style.left = x + 'px';
    flower.style.top = y + 'px';
    flower.style.fontSize = '20px';
    flower.style.pointerEvents = 'none';
    flower.style.animation = 'floatUp 1s ease-out forwards';
    flower.style.zIndex = '1000';
    
    document.body.appendChild(flower);
    
    setTimeout(() => {
        flower.remove();
    }, 1000);
}

// Add floatUp animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-50px) scale(1.5);
        }
    }
`;
document.head.appendChild(style);

