document.addEventListener('DOMContentLoaded', () => {

    let thwipSound;

    const initAudio = () => {
        if (!thwipSound) {
            thwipSound = new Tone.NoiseSynth({
                noise: {
                    type: 'white'
                },
                envelope: {
                    attack: 0.005,
                    decay: 0.1,
                    sustain: 0,
                    release: 0.1
                }
            }).toDestination();
        }
    };
    
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Start audio context on user interaction
            Tone.start();
            initAudio();
            
            if (thwipSound) {
                thwipSound.triggerAttackRelease("0.05");
            }
        });
    });

    const logo = document.querySelector('.logo-area');

    if (logo) {
        logo.addEventListener('mouseenter', () => {
        });
    }

    const hiddenElements = document.querySelectorAll('.hidden');

    if (hiddenElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        hiddenElements.forEach(el => observer.observe(el));
    }

    const profile = document.querySelector('.developer-profile');

    if (profile) {
        profile.addEventListener('mouseenter', () => {
            profile.classList.add('profile-hovered');
        });

        profile.addEventListener('mouseleave', () => {
            profile.classList.remove('profile-hovered');
        });
    }

    
    document.body.addEventListener('click', (e) => {
    
        if (e.target.tagName === 'A') {
            return;
        }

        const pow = document.createElement('span');
        pow.classList.add('pow-effect');
        
        const comicWords = ['ACK!', 'LUH!', 'OVER!', '🤔', 'BOOGSH!', 'OMG!', '']; // ADDED: Brought back the emoji
        pow.textContent = comicWords[Math.floor(Math.random() * comicWords.length)];
        
        // Position it at the click coordinates
        pow.style.position = 'absolute';
        pow.style.left = `${e.pageX}px`;
        pow.style.top = `${e.pageY}px`;
        
        // Add to body
        document.body.appendChild(pow);
        
        pow.addEventListener('animationend', () => {
            pow.remove();
        });
    });


    if (typeof(Storage) !== "undefined") {
        
        const themeToggle = document.getElementById('theme-toggle');

        function saveTheme(theme) {
            localStorage.setItem('theme', theme);
        }

        function updateButtonIcon() {
            if (document.body.classList.contains('dark-mode')) {
                themeToggle.textContent = '🌙'; 
                themeToggle.setAttribute('aria-label', 'Switch to light mode');
            } else {
                themeToggle.textContent = '☀️';
                themeToggle.setAttribute('aria-label', 'Switch to dark mode');
            }
        }

        if (themeToggle) {
            updateButtonIcon();

            themeToggle.addEventListener('click', () => {
                document.body.classList.toggle('dark-mode');

                if (document.body.classList.contains('dark-mode')) {
                    saveTheme('dark');
                } else {
                    saveTheme('light');
                }

                updateButtonIcon();
            });
        }

    } else {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.style.display = 'none';
        }
    }
});