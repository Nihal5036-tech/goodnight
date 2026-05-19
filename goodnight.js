/* =============================================
   GOOD NIGHT - Interactive JavaScript
   Stars, Fireflies, Scene Transitions & Ambiance
   ============================================= */

(function () {
    'use strict';

    // --- Star Canvas ---
    const canvas = document.getElementById('starCanvas');
    const ctx = canvas.getContext('2d');
    let stars = [];
    const STAR_COUNT = 250;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createStars() {
        stars = [];
        for (let i = 0; i < STAR_COUNT; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height * 0.75,
                radius: Math.random() * 2 + 0.3,
                alpha: Math.random() * 0.8 + 0.2,
                alphaSpeed: Math.random() * 0.008 + 0.002,
                alphaDir: Math.random() > 0.5 ? 1 : -1,
                hue: Math.random() > 0.85 ? (Math.random() * 40 + 200) : 0, // Some colored stars
                saturation: Math.random() * 30 + 20,
            });
        }
    }

    function drawStars() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        stars.forEach(star => {
            // Twinkle
            star.alpha += star.alphaSpeed * star.alphaDir;
            if (star.alpha >= 1) { star.alpha = 1; star.alphaDir = -1; }
            if (star.alpha <= 0.1) { star.alpha = 0.1; star.alphaDir = 1; }

            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

            if (star.hue > 0) {
                ctx.fillStyle = `hsla(${star.hue}, ${star.saturation}%, 85%, ${star.alpha})`;
            } else {
                ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
            }

            // Glow effect for brighter stars
            if (star.radius > 1.5) {
                ctx.shadowBlur = 8;
                ctx.shadowColor = star.hue > 0
                    ? `hsla(${star.hue}, 60%, 70%, 0.5)`
                    : 'rgba(255, 255, 255, 0.4)';
            } else {
                ctx.shadowBlur = 0;
            }

            ctx.fill();
        });

        ctx.shadowBlur = 0;
        requestAnimationFrame(drawStars);
    }

    resizeCanvas();
    createStars();
    drawStars();

    window.addEventListener('resize', () => {
        resizeCanvas();
        createStars();
    });

    // --- Shooting Stars ---
    const shootingContainer = document.getElementById('shootingStars');

    function createShootingStar() {
        const star = document.createElement('div');
        star.className = 'shooting-star';

        const startX = Math.random() * window.innerWidth * 0.7 + window.innerWidth * 0.1;
        const startY = Math.random() * window.innerHeight * 0.3;
        const angle = Math.random() * 30 + 20; // degrees
        const distance = Math.random() * 300 + 200;
        const duration = Math.random() * 1000 + 600;

        star.style.left = startX + 'px';
        star.style.top = startY + 'px';

        shootingContainer.appendChild(star);

        const endX = startX + Math.cos(angle * Math.PI / 180) * distance;
        const endY = startY + Math.sin(angle * Math.PI / 180) * distance;

        star.style.setProperty('--shoot-angle', angle + 'deg');
        if (star.querySelector('::after')) {
            // handled by CSS
        }

        const anim = star.animate([
            { left: startX + 'px', top: startY + 'px', opacity: 0 },
            { opacity: 1, offset: 0.1 },
            { left: endX + 'px', top: endY + 'px', opacity: 0 }
        ], {
            duration: duration,
            easing: 'ease-out',
            fill: 'forwards'
        });

        anim.onfinish = () => star.remove();
    }

    // Occasional shooting stars
    function scheduleShootingStar() {
        const delay = Math.random() * 6000 + 3000;
        setTimeout(() => {
            createShootingStar();
            scheduleShootingStar();
        }, delay);
    }
    scheduleShootingStar();

    // --- Fireflies ---
    const firefliesContainer = document.getElementById('fireflies');
    const FIREFLY_COUNT = 15;

    function createFirefly() {
        const firefly = document.createElement('div');
        firefly.className = 'firefly';

        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight * 0.5 + window.innerHeight * 0.3;

        firefly.style.left = x + 'px';
        firefly.style.top = y + 'px';

        firefliesContainer.appendChild(firefly);

        animateFirefly(firefly, x, y);
    }

    function animateFirefly(el, startX, startY) {
        const duration = Math.random() * 8000 + 6000;
        const newX = startX + (Math.random() - 0.5) * 200;
        const newY = startY + (Math.random() - 0.5) * 150;

        const clampedX = Math.max(0, Math.min(window.innerWidth, newX));
        const clampedY = Math.max(0, Math.min(window.innerHeight, newY));

        const anim = el.animate([
            {
                left: startX + 'px',
                top: startY + 'px',
                opacity: Math.random() * 0.6 + 0.2,
                transform: `scale(${Math.random() * 0.5 + 0.5})`
            },
            {
                left: clampedX + 'px',
                top: clampedY + 'px',
                opacity: Math.random() * 0.8 + 0.2,
                transform: `scale(${Math.random() * 0.5 + 0.8})`
            }
        ], {
            duration: duration,
            easing: 'ease-in-out',
            fill: 'forwards'
        });

        anim.onfinish = () => animateFirefly(el, clampedX, clampedY);
    }

    for (let i = 0; i < FIREFLY_COUNT; i++) {
        setTimeout(() => createFirefly(), Math.random() * 3000);
    }

    // --- Scene Management ---
    const scenes = document.querySelectorAll('.scene');
    const navDots = document.querySelectorAll('.nav-dot');
    let currentScene = 0;
    let isTransitioning = false;

    function goToScene(index) {
        if (index === currentScene || isTransitioning || index < 0 || index >= scenes.length) return;
        isTransitioning = true;

        // Remove active from current
        scenes[currentScene].classList.remove('scene-active');
        navDots[currentScene].classList.remove('active');

        // Add active to new
        currentScene = index;
        scenes[currentScene].classList.add('scene-active');
        navDots[currentScene].classList.add('active');

        setTimeout(() => {
            isTransitioning = false;
        }, 900);
    }

    // Click/tap to advance
    document.addEventListener('click', (e) => {
        // Don't advance if clicking nav dots or sound toggle
        if (e.target.closest('.nav-dots') || e.target.closest('.sound-toggle')) return;

        const next = currentScene + 1;
        if (next < scenes.length) {
            goToScene(next);
        } else {
            goToScene(0); // Loop back
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            const next = currentScene + 1;
            if (next < scenes.length) goToScene(next);
            else goToScene(0);
        }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const prev = currentScene - 1;
            if (prev >= 0) goToScene(prev);
        }
    });

    // Mouse wheel navigation
    let wheelCooldown = false;
    document.addEventListener('wheel', (e) => {
        if (wheelCooldown) return;
        wheelCooldown = true;

        if (e.deltaY > 0) {
            const next = currentScene + 1;
            if (next < scenes.length) goToScene(next);
        } else {
            const prev = currentScene - 1;
            if (prev >= 0) goToScene(prev);
        }

        setTimeout(() => { wheelCooldown = false; }, 1200);
    }, { passive: true });

    // Touch swipe navigation
    let touchStartY = 0;
    let touchStartX = 0;

    document.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
        touchStartX = e.touches[0].clientX;
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
        const touchEndY = e.changedTouches[0].clientY;
        const touchEndX = e.changedTouches[0].clientX;
        const diffY = touchStartY - touchEndY;
        const diffX = touchStartX - touchEndX;

        // Only register vertical swipes
        if (Math.abs(diffY) > Math.abs(diffX) && Math.abs(diffY) > 50) {
            if (diffY > 0) {
                const next = currentScene + 1;
                if (next < scenes.length) goToScene(next);
            } else {
                const prev = currentScene - 1;
                if (prev >= 0) goToScene(prev);
            }
        }
    }, { passive: true });

    // Nav dot click
    navDots.forEach((dot, index) => {
        dot.addEventListener('click', (e) => {
            e.stopPropagation();
            goToScene(index);
        });
    });

    // --- Ambient Sound ---
    const soundToggle = document.getElementById('soundToggle');
    const soundIcon = soundToggle.querySelector('.sound-icon');
    let audioCtx = null;
    let isPlaying = false;
    let ambientNodes = [];

    function createAmbientSound() {
        if (audioCtx) return;

        audioCtx = new (window.AudioContext || window.webkitAudioContext)();

        // Create a gentle, calming ambient drone
        const frequencies = [130.81, 196.00, 261.63, 329.63]; // C3, G3, C4, E4
        const masterGain = audioCtx.createGain();
        masterGain.gain.value = 0;
        masterGain.connect(audioCtx.destination);

        frequencies.forEach((freq, i) => {
            const osc = audioCtx.createOscillator();
            const oscGain = audioCtx.createGain();

            osc.type = 'sine';
            osc.frequency.value = freq;
            oscGain.gain.value = 0.04 - (i * 0.008);

            // Gentle LFO for movement
            const lfo = audioCtx.createOscillator();
            const lfoGain = audioCtx.createGain();
            lfo.frequency.value = 0.1 + (i * 0.05);
            lfoGain.gain.value = freq * 0.002;
            lfo.connect(lfoGain);
            lfoGain.connect(osc.frequency);
            lfo.start();

            osc.connect(oscGain);
            oscGain.connect(masterGain);
            osc.start();

            ambientNodes.push({ osc, lfo, oscGain });
        });

        // Gentle noise for "wind" texture
        const bufferSize = audioCtx.sampleRate * 2;
        const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * 0.005;
        }

        const noiseSource = audioCtx.createBufferSource();
        noiseSource.buffer = noiseBuffer;
        noiseSource.loop = true;

        const noiseFilter = audioCtx.createBiquadFilter();
        noiseFilter.type = 'lowpass';
        noiseFilter.frequency.value = 400;

        noiseSource.connect(noiseFilter);
        noiseFilter.connect(masterGain);
        noiseSource.start();

        // Fade in
        masterGain.gain.linearRampToValueAtTime(0.6, audioCtx.currentTime + 3);

        ambientNodes.push({ masterGain, noiseSource });
    }

    soundToggle.addEventListener('click', (e) => {
        e.stopPropagation();

        if (!isPlaying) {
            createAmbientSound();
            if (audioCtx && audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
            soundIcon.textContent = '🔊';
            isPlaying = true;
        } else {
            if (audioCtx) {
                audioCtx.suspend();
            }
            soundIcon.textContent = '🔇';
            isPlaying = false;
        }
    });

    // --- Parallax Moon on Mouse Move ---
    const moon = document.getElementById('moon');
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 10;
        moon.style.transform = `translate(${x}px, ${y}px)`;
    });

    // --- Tree border-bottom-width init ---
    document.querySelectorAll('.tree').forEach(tree => {
        const height = parseInt(tree.style.height);
        tree.style.borderBottomWidth = height + 'px';
    });

    // --- Console Easter Egg ---
    console.log('%c🌙 Good Night! Sweet Dreams! ✨', 'color: #c4b1d9; font-size: 20px; font-family: cursive;');
    console.log('%cMade with 💜 for someone special.', 'color: #9b7cc5; font-size: 14px;');

})();
