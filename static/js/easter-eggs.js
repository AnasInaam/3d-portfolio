/**
 * Cosmic Portfolio - Easter Eggs and Interactive Features
 * Hidden constellations, star collecting game, and secret interactions
 */

// Easter egg state
let easterEggState = {
    starsCollected: 0,
    secretConstelationVisible: false,
    konamiSequence: [],
    hiddenMessage: false,
    cosmicWeather: null
};

// Konami code sequence
const KONAMI_CODE = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

/**
 * Initialize Easter eggs and hidden features
 */
function initializeEasterEggs() {
    initKonamiCode();
    initStarCollectingGame();
    initSecretConstellation();
    initCosmicWeather();
    initHiddenMessageSystem();
    initGestureControls();
}

/**
 * Initialize Konami code listener
 */
function initKonamiCode() {
    document.addEventListener('keydown', (e) => {
        easterEggState.konamiSequence.push(e.code);
        
        // Keep only the last 10 keys
        if (easterEggState.konamiSequence.length > 10) {
            easterEggState.konamiSequence.shift();
        }
        
        // Check if sequence matches Konami code
        if (easterEggState.konamiSequence.join(',') === KONAMI_CODE.join(',')) {
            activateCosmicCheatMode();
            easterEggState.konamiSequence = [];
        }
    });
}

/**
 * Activate cosmic cheat mode with special effects
 */
function activateCosmicCheatMode() {
    showCosmicNotification('🌟 COSMIC CHEAT MODE ACTIVATED! 🌟', 'special');
    
    // Add rainbow mode to entire page
    document.body.style.animation = 'rainbow-pulse 2s ease-in-out infinite';
    
    // Create cosmic explosion effect
    createCosmicExplosion();
    
    // Unlock all hidden features
    unlockAllSecrets();
    
    // Add special CSS for rainbow effect
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow-pulse {
            0% { filter: hue-rotate(0deg) saturate(1); }
            25% { filter: hue-rotate(90deg) saturate(1.2); }
            50% { filter: hue-rotate(180deg) saturate(1.4); }
            75% { filter: hue-rotate(270deg) saturate(1.2); }
            100% { filter: hue-rotate(360deg) saturate(1); }
        }
    `;
    document.head.appendChild(style);
    
    // Reset after 30 seconds
    setTimeout(() => {
        document.body.style.animation = '';
        style.remove();
    }, 30000);
}

/**
 * Create cosmic explosion effect
 */
function createCosmicExplosion() {
    const explosion = document.createElement('div');
    explosion.className = 'fixed inset-0 pointer-events-none z-50';
    document.body.appendChild(explosion);
    
    // Create multiple particle bursts
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute w-4 h-4 rounded-full';
        particle.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
        particle.style.left = '50%';
        particle.style.top = '50%';
        explosion.appendChild(particle);
        
        const angle = (i / 20) * Math.PI * 2;
        const distance = 200 + Math.random() * 300;
        
        gsap.to(particle, {
            x: Math.cos(angle) * distance,
            y: Math.sin(angle) * distance,
            scale: 0,
            opacity: 0,
            duration: 2,
            ease: "power2.out",
            delay: Math.random() * 0.5
        });
    }
    
    setTimeout(() => explosion.remove(), 3000);
}

/**
 * Initialize star collecting mini-game
 */
function initStarCollectingGame() {
    // Create collectible stars periodically
    setInterval(createCollectibleStar, 8000);
    
    // Display score in corner
    createScoreDisplay();
}

/**
 * Create collectible star
 */
function createCollectibleStar() {
    const star = document.createElement('div');
    star.className = 'fixed w-6 h-6 cursor-pointer z-40 collectible-star';
    star.innerHTML = '⭐';
    star.style.left = Math.random() * (window.innerWidth - 30) + 'px';
    star.style.top = Math.random() * (window.innerHeight - 30) + 'px';
    star.style.fontSize = '24px';
    star.style.filter = 'drop-shadow(0 0 10px gold)';
    
    document.body.appendChild(star);
    
    // Animate appearance
    gsap.from(star, {
        scale: 0,
        rotation: 360,
        duration: 0.5,
        ease: "back.out(1.7)"
    });
    
    // Add floating animation
    gsap.to(star, {
        y: -20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
    });
    
    // Click handler
    star.addEventListener('click', () => {
        collectStar(star);
    });
    
    // Auto-remove after 15 seconds
    setTimeout(() => {
        if (star.parentNode) {
            gsap.to(star, {
                scale: 0,
                opacity: 0,
                duration: 0.3,
                onComplete: () => star.remove()
            });
        }
    }, 15000);
}

/**
 * Handle star collection
 */
function collectStar(starElement) {
    easterEggState.starsCollected++;
    
    // Animate collection
    gsap.to(starElement, {
        scale: 2,
        y: -50,
        opacity: 0,
        duration: 0.5,
        ease: "power2.out",
        onComplete: () => starElement.remove()
    });
    
    // Update score
    updateScoreDisplay();
    
    // Create sparkle effect
    createSparkleEffect(starElement.offsetLeft, starElement.offsetTop);
    
    // Check for milestones
    checkCollectionMilestones();
}

/**
 * Create score display
 */
function createScoreDisplay() {
    const scoreDisplay = document.createElement('div');
    scoreDisplay.id = 'star-score';
    scoreDisplay.className = 'fixed top-4 left-4 glass-dark px-4 py-2 rounded-lg font-cosmic text-sm z-40';
    scoreDisplay.innerHTML = '⭐ Stars: <span id="star-count">0</span>';
    document.body.appendChild(scoreDisplay);
}

/**
 * Update score display
 */
function updateScoreDisplay() {
    const countElement = document.getElementById('star-count');
    if (countElement) {
        countElement.textContent = easterEggState.starsCollected;
        
        // Animate score update
        gsap.to(countElement, {
            scale: 1.5,
            color: '#ffd700',
            duration: 0.3,
            yoyo: true,
            repeat: 1,
            ease: "power2.inOut"
        });
    }
}

/**
 * Check collection milestones
 */
function checkCollectionMilestones() {
    const stars = easterEggState.starsCollected;
    
    if (stars === 5) {
        showCosmicNotification('🌟 First Constellation! Secret area unlocked!', 'achievement');
        revealSecretConstellation();
    } else if (stars === 10) {
        showCosmicNotification('✨ Stellar Navigator! Cosmic weather unlocked!', 'achievement');
        initCosmicWeather();
    } else if (stars === 20) {
        showCosmicNotification('🚀 Space Master! Ultimate cosmic mode activated!', 'achievement');
        activateUltimateMode();
    }
}

/**
 * Create sparkle effect
 */
function createSparkleEffect(x, y) {
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'fixed w-2 h-2 bg-yellow-400 rounded-full pointer-events-none z-50';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        document.body.appendChild(sparkle);
        
        const angle = (i / 8) * Math.PI * 2;
        const distance = 30;
        
        gsap.to(sparkle, {
            x: Math.cos(angle) * distance,
            y: Math.sin(angle) * distance,
            scale: 0,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            onComplete: () => sparkle.remove()
        });
    }
}

/**
 * Initialize secret constellation
 */
function initSecretConstellation() {
    // Hidden until unlocked
    const secretArea = document.createElement('div');
    secretArea.id = 'secret-constellation';
    secretArea.className = 'fixed bottom-4 right-4 w-64 h-32 glass-dark rounded-lg p-4 opacity-0 pointer-events-none z-40 transition-all duration-500';
    secretArea.innerHTML = `
        <h4 class="font-cosmic text-sm text-nebula-cyan mb-2">Secret Constellation</h4>
        <div class="grid grid-cols-5 gap-2">
            ${Array(15).fill('').map((_, i) => `<div class="secret-star w-3 h-3 bg-nebula-purple rounded-full opacity-30" data-index="${i}"></div>`).join('')}
        </div>
        <p class="font-cosmic text-xs text-gray-400 mt-2">Click stars to reveal the pattern</p>
    `;
    document.body.appendChild(secretArea);
}

/**
 * Reveal secret constellation
 */
function revealSecretConstellation() {
    const secretArea = document.getElementById('secret-constellation');
    if (secretArea) {
        easterEggState.secretConstelationVisible = true;
        secretArea.style.opacity = '1';
        secretArea.style.pointerEvents = 'auto';
        
        // Add interaction to secret stars
        secretArea.querySelectorAll('.secret-star').forEach((star, index) => {
            star.addEventListener('click', () => {
                star.style.backgroundColor = '#00ffff';
                star.style.opacity = '1';
                star.style.boxShadow = '0 0 10px #00ffff';
                
                // Check if pattern is complete
                checkSecretPattern();
            });
        });
    }
}

/**
 * Check secret constellation pattern
 */
function checkSecretPattern() {
    const secretArea = document.getElementById('secret-constellation');
    const activatedStars = secretArea.querySelectorAll('.secret-star[style*="rgb(0, 255, 255)"]');
    
    if (activatedStars.length >= 7) {
        showCosmicNotification('🌌 Secret constellation revealed! Hidden message unlocked!', 'legendary');
        revealHiddenMessage();
    }
}

/**
 * Initialize cosmic weather system
 */
function initCosmicWeather() {
    if (easterEggState.starsCollected < 10) return;
    
    // Simulate cosmic weather data
    const weatherTypes = [
        { name: 'Solar Storm', effect: 'aurora', color: '#ff6b6b' },
        { name: 'Nebula Drift', effect: 'colorShift', color: '#4ecdc4' },
        { name: 'Cosmic Calm', effect: 'gentle', color: '#45b7d1' },
        { name: 'Stardust Rain', effect: 'particles', color: '#f9ca24' },
        { name: 'Pulsar Waves', effect: 'pulse', color: '#6c5ce7' }
    ];
    
    const currentWeather = weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
    easterEggState.cosmicWeather = currentWeather;
    
    // Display weather
    showCosmicWeather(currentWeather);
    
    // Apply weather effects
    applyWeatherEffects(currentWeather);
}

/**
 * Show cosmic weather display
 */
function showCosmicWeather(weather) {
    const weatherDisplay = document.createElement('div');
    weatherDisplay.id = 'cosmic-weather';
    weatherDisplay.className = 'fixed top-4 right-4 glass-dark px-4 py-2 rounded-lg font-cosmic text-sm z-40';
    weatherDisplay.innerHTML = `
        <div class="flex items-center space-x-2">
            <div class="w-3 h-3 rounded-full animate-pulse" style="background-color: ${weather.color}"></div>
            <span>Cosmic Weather: ${weather.name}</span>
        </div>
    `;
    document.body.appendChild(weatherDisplay);
}

/**
 * Apply weather effects to the page
 */
function applyWeatherEffects(weather) {
    switch (weather.effect) {
        case 'aurora':
            createAuroraEffect();
            break;
        case 'colorShift':
            createColorShiftEffect();
            break;
        case 'particles':
            createExtraParticles();
            break;
        case 'pulse':
            createPulseEffect();
            break;
        case 'gentle':
            // No special effects, just calm
            break;
    }
}

/**
 * Create aurora effect
 */
function createAuroraEffect() {
    const aurora = document.createElement('div');
    aurora.className = 'fixed inset-0 pointer-events-none z-20';
    aurora.style.background = 'linear-gradient(45deg, rgba(255, 107, 107, 0.1), rgba(78, 205, 196, 0.1), rgba(69, 183, 209, 0.1))';
    aurora.style.animation = 'aurora-dance 8s ease-in-out infinite';
    document.body.appendChild(aurora);
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes aurora-dance {
            0%, 100% { opacity: 0.1; transform: translateX(0) rotate(0deg); }
            25% { opacity: 0.3; transform: translateX(20px) rotate(1deg); }
            50% { opacity: 0.2; transform: translateX(-10px) rotate(-0.5deg); }
            75% { opacity: 0.4; transform: translateX(15px) rotate(0.8deg); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        aurora.remove();
        style.remove();
    }, 30000);
}

/**
 * Initialize hidden message system
 */
function initHiddenMessageSystem() {
    // Double-click detector on logo
    const logo = document.querySelector('.font-cosmic.text-xl');
    if (logo) {
        let clickCount = 0;
        logo.addEventListener('click', () => {
            clickCount++;
            if (clickCount === 3) {
                revealHiddenMessage();
                clickCount = 0;
            }
            setTimeout(() => clickCount = 0, 2000);
        });
    }
}

/**
 * Reveal hidden message
 */
function revealHiddenMessage() {
    if (easterEggState.hiddenMessage) return;
    
    easterEggState.hiddenMessage = true;
    
    const message = document.createElement('div');
    message.className = 'fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 font-cosmic text-center';
    message.innerHTML = `
        <div class="max-w-2xl p-8">
            <div class="text-6xl mb-4 animate-pulse">🌌</div>
            <h2 class="text-4xl text-nebula-cyan mb-6 neon-text">Hidden Message Revealed</h2>
            <p class="text-xl text-nebula-purple mb-4">
                "In the vast cosmos of code, every line written is a star born,
                every bug fixed is a constellation formed, and every project completed
                is a galaxy created. Keep exploring, keep coding, keep dreaming."
            </p>
            <p class="text-lg text-nebula-gold mb-6">
                - The Cosmic Developer's Creed
            </p>
            <button onclick="this.parentElement.parentElement.remove()" 
                class="glass-dark px-6 py-3 rounded-full hover:scale-105 transition-transform">
                Return to Universe
            </button>
        </div>
    `;
    document.body.appendChild(message);
    
    // Auto-close after 15 seconds
    setTimeout(() => {
        if (message.parentNode) {
            message.remove();
        }
    }, 15000);
}

/**
 * Initialize gesture controls for mobile
 */
function initGestureControls() {
    let touchStartY = 0;
    let touchStartX = 0;
    
    document.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
        touchStartX = e.touches[0].clientX;
    });
    
    document.addEventListener('touchend', (e) => {
        const touchEndY = e.changedTouches[0].clientY;
        const touchEndX = e.changedTouches[0].clientX;
        
        const deltaY = touchEndY - touchStartY;
        const deltaX = touchEndX - touchStartX;
        
        // Swipe gestures
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
            if (deltaX > 50) {
                // Swipe right - create shooting star
                createShootingStar();
            } else if (deltaX < -50) {
                // Swipe left - create cosmic pulse
                createCosmicPulse();
            }
        } else {
            if (deltaY > 50) {
                // Swipe down - create star burst
                createStarBurst();
            } else if (deltaY < -50) {
                // Swipe up - create collectible star
                createCollectibleStar();
            }
        }
    });
    
    // Pinch to zoom for secret features
    let initialDistance = 0;
    
    document.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2) {
            initialDistance = getDistance(e.touches[0], e.touches[1]);
        }
    });
    
    document.addEventListener('touchend', (e) => {
        if (e.changedTouches.length === 2) {
            const finalDistance = getDistance(e.changedTouches[0], e.changedTouches[1]);
            if (finalDistance > initialDistance * 1.5) {
                // Zoom out gesture - reveal hidden features
                if (Math.random() > 0.7) {
                    createCollectibleStar();
                }
            }
        }
    });
}

/**
 * Get distance between two touch points
 */
function getDistance(touch1, touch2) {
    const dx = touch1.clientX - touch2.clientX;
    const dy = touch1.clientY - touch2.clientY;
    return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Unlock all secrets (cheat mode)
 */
function unlockAllSecrets() {
    easterEggState.starsCollected = 25;
    updateScoreDisplay();
    revealSecretConstellation();
    initCosmicWeather();
    
    // Create multiple collectible stars
    for (let i = 0; i < 5; i++) {
        setTimeout(() => createCollectibleStar(), i * 500);
    }
}

/**
 * Activate ultimate cosmic mode
 */
function activateUltimateMode() {
    // Enhanced visual effects
    document.body.style.filter = 'saturate(1.5) brightness(1.1)';
    
    // Continuous cosmic events
    const ultimateInterval = setInterval(() => {
        createRandomCosmicEvent();
    }, 2000);
    
    // Special ultimate notification
    showCosmicNotification('🌟 ULTIMATE COSMIC MODE! Reality bends to your will! 🌟', 'ultimate');
    
    // Auto-disable after 1 minute
    setTimeout(() => {
        clearInterval(ultimateInterval);
        document.body.style.filter = '';
        showCosmicNotification('Ultimate mode deactivated. The cosmos returns to normal.', 'info');
    }, 60000);
}

// Initialize Easter eggs when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initializeEasterEggs, 3000); // Start after main loading
});

// Export for global access
window.easterEggState = easterEggState;
window.createCollectibleStar = createCollectibleStar;
window.revealHiddenMessage = revealHiddenMessage;