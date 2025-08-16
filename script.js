// Krishna Janmashtami Website - Main JavaScript File
// Created with devotion for Lord Krishna

class KrishnaJanmashtamiWebsite {
    constructor() {
        this.currentSlide = 0;
        this.slides = [];
        this.dots = [];
        this.backgroundMusicPlaying = false;
        this.mainBhajanPlaying = false;
        this.specialBhajanPlaying = false;
        this.currentQuestionIndex = 0;
        this.quizAnswered = false;
        this.quizQuestions = [
            {
                question: "In which city was Lord Krishna born? | भगवान कृष्ण का जन्म किस नगर में हुआ था?",
                options: ["Vrindavan | वृंदावन", "Mathura | मथुरा", "Gokul | गोकुल", "Dwarka | द्वारका"],
                correct: 1
            },
            {
                question: "What is the name of Krishna's foster father? | कृष्ण के पालक पिता का नाम क्या था?",
                options: ["Vasudeva | वासुदेव", "Nanda | नंद", "Kamsa | कंस", "Akrura | अक्रूर"],
                correct: 1
            },
            {
                question: "Which river did Vasudeva cross to take baby Krishna to Gokul? | वासुदेव ने बालक कृष्ण को गोकुल ले जाने के लिए कौन सी नदी पार की?",
                options: ["Ganga | गंगा", "Yamuna | यमुना", "Saraswati | सरस्वती", "Narmada | नर्मदा"],
                correct: 1
            },
            {
                question: "What is Krishna's favorite food? | कृष्ण का प्रिय भोजन क्या है?",
                options: ["Laddu | लड्डू", "Butter | मक्खन", "Milk | दूध", "Fruits | फल"],
                correct: 1
            },
            {
                question: "In which epic did Krishna give the Bhagavad Gita? | कृष्ण ने किस महाकाव्य में भगवद्गीता का उपदेश दिया?",
                options: ["Ramayana | रामायण", "Mahabharata | महाभारत", "Puranas | पुराण", "Vedas | वेद"],
                correct: 1
            },
            {
                question: "Who was Krishna's beloved consort? | कृष्ण की प्रिय सखी कौन थी?",
                options: ["Rukmini | रुक्मिणी", "Radha | राधा", "Satyabhama | सत्यभामा", "Jambavati | जाम्बवती"],
                correct: 1
            },
            {
                question: "What instrument did Krishna play? | कृष्ण कौन सा वाद्य यंत्र बजाते थे?",
                options: ["Veena | वीणा", "Flute | बांसुरी", "Tabla | तबला", "Sitar | सितार"],
                correct: 1
            },
            {
                question: "Where did Krishna spend his childhood? | कृष्ण ने अपना बचपन कहाँ बिताया?",
                options: ["Mathura | मथुरा", "Gokul | गोकुल", "Dwarka | द्वारका", "Hastinapur | हस्तिनापुर"],
                correct: 1
            }
        ];
        
        this.init();
    }

    init() {
        this.createDivineElements();
        this.setupImageGallery();
        this.setupCountdown();
        this.setupMusicPlayer();
        this.setupMessageWall();
        this.setupQuiz();
        this.setupSmoothScrolling();
        this.setupLoadingAnimations();
        this.startContinuousAnimations();
        this.setupInitialAudioContext();
        this.forceAllImagesComplete(); // FORCE all images to show completely
        
        console.log('🕉️ Krishna Janmashtami Website Initialized with Divine Blessings 🕉️');
    }

    // Background Animation Elements
    createDivineElements() {
        const background = document.getElementById('divineBackground');
        if (!background) return;
        
        // Create floating diyas
        for (let i = 0; i < 8; i++) {
            const diya = document.createElement('div');
            diya.className = 'floating-diya';
            diya.style.left = Math.random() * 100 + '%';
            diya.style.top = Math.random() * 100 + '%';
            diya.style.animationDelay = Math.random() * 6 + 's';
            background.appendChild(diya);
        }
        
        // Create falling flowers
        const flowers = ['🌸', '🌺', '🌼', '🌻', '🌷', '🏵️', '💐', '🌹', '🪷'];
        for (let i = 0; i < 15; i++) {
            const flower = document.createElement('div');
            flower.className = 'falling-flower';
            flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
            flower.style.left = Math.random() * 100 + '%';
            flower.style.animationDelay = Math.random() * 8 + 's';
            flower.style.animationDuration = (Math.random() * 3 + 5) + 's';
            background.appendChild(flower);
        }
        
        // Create peacock feathers
        for (let i = 0; i < 6; i++) {
            const feather = document.createElement('div');
            feather.className = 'peacock-feather';
            feather.textContent = '🪶';
            feather.style.left = Math.random() * 100 + '%';
            feather.style.top = Math.random() * 100 + '%';
            feather.style.animationDelay = Math.random() * 3 + 's';
            background.appendChild(feather);
        }
    }

    // Image Gallery Management
    setupImageGallery() {
        this.slides = document.querySelectorAll('.gallery-slide');
        this.dots = document.querySelectorAll('.gallery-dot');
        this.galleryContainer = document.querySelector('.gallery-container');
        
        if (this.slides.length === 0) return;
        
        // Auto-advance gallery (paused on hover)
        this.autoAdvanceInterval = setInterval(() => this.nextSlide(), 5000);
        
        // Pause auto-advance on hover
        const gallery = document.querySelector('.image-gallery');
        if (gallery) {
            gallery.addEventListener('mouseenter', () => {
                clearInterval(this.autoAdvanceInterval);
            });
            
            gallery.addEventListener('mouseleave', () => {
                this.autoAdvanceInterval = setInterval(() => this.nextSlide(), 5000);
            });
        }
        
        // Gallery dot controls
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.showSlide(index));
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') this.prevSlide();
            if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') this.nextSlide();
            if (e.key === ' ') {
                e.preventDefault();
                this.toggleAutoAdvance();
            }
        });
        
        // Touch/Swipe support
        this.setupTouchNavigation();
        
        // Image loading optimization
        this.preloadAdjacentImages();
        
        // Initialize image display modes
        this.initializeImageModes();
    }

    showSlide(index, direction = 'next') {
        if (this.slides.length === 0) return;
        
        const currentSlide = this.slides[this.currentSlide];
        const currentDot = this.dots[this.currentSlide];
        
        // Add transition classes
        currentSlide.classList.remove('active');
        currentSlide.classList.add(direction === 'next' ? 'prev' : 'next');
        currentDot.classList.remove('active');
        
        this.currentSlide = index;
        
        const newSlide = this.slides[this.currentSlide];
        const newDot = this.dots[this.currentSlide];
        
        // Set up new slide
        newSlide.classList.remove('prev', 'next');
        newSlide.classList.add('active');
        newDot.classList.add('active');
        
        // Clean up after transition
        setTimeout(() => {
            currentSlide.classList.remove('prev', 'next');
        }, 1000);
        
        // Preload adjacent images
        this.preloadAdjacentImages();
        
        // Show notification with image info
        const imageAlt = newSlide.querySelector('img').alt;
        this.showNotification(`🖼️ ${imageAlt}`, 'info');
    }

    nextSlide() {
        const next = (this.currentSlide + 1) % this.slides.length;
        this.showSlide(next, 'next');
    }

    prevSlide() {
        const prev = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.showSlide(prev, 'prev');
    }

    // Touch/Swipe Navigation
    setupTouchNavigation() {
        if (!this.galleryContainer) return;
        
        let startX = 0;
        let startY = 0;
        let endX = 0;
        let endY = 0;
        let isTouch = false;
        
        this.galleryContainer.addEventListener('touchstart', (e) => {
            isTouch = true;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });
        
        this.galleryContainer.addEventListener('touchmove', (e) => {
            if (!isTouch) return;
            endX = e.touches[0].clientX;
            endY = e.touches[0].clientY;
        }, { passive: true });
        
        this.galleryContainer.addEventListener('touchend', (e) => {
            if (!isTouch) return;
            isTouch = false;
            
            const deltaX = endX - startX;
            const deltaY = endY - startY;
            const minSwipeDistance = 50;
            
            // Check if horizontal swipe is more significant than vertical
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
                if (deltaX > 0) {
                    this.prevSlide(); // Swipe right = previous
                } else {
                    this.nextSlide(); // Swipe left = next
                }
            }
        }, { passive: true });
        
        // Mouse drag support for desktop
        let isDragging = false;
        let mouseStartX = 0;
        
        this.galleryContainer.addEventListener('mousedown', (e) => {
            isDragging = true;
            mouseStartX = e.clientX;
            this.galleryContainer.style.cursor = 'grabbing';
        });
        
        this.galleryContainer.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
        });
        
        this.galleryContainer.addEventListener('mouseup', (e) => {
            if (!isDragging) return;
            isDragging = false;
            this.galleryContainer.style.cursor = 'grab';
            
            const deltaX = e.clientX - mouseStartX;
            const minDragDistance = 50;
            
            if (Math.abs(deltaX) > minDragDistance) {
                if (deltaX > 0) {
                    this.prevSlide();
                } else {
                    this.nextSlide();
                }
            }
        });
        
        this.galleryContainer.addEventListener('mouseleave', () => {
            isDragging = false;
            this.galleryContainer.style.cursor = 'grab';
        });
        
        // Set initial cursor
        this.galleryContainer.style.cursor = 'grab';
    }

    // Preload Adjacent Images
    preloadAdjacentImages() {
        const prevIndex = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        const nextIndex = (this.currentSlide + 1) % this.slides.length;
        
        [prevIndex, nextIndex].forEach(index => {
            const img = this.slides[index].querySelector('img');
            if (img && !img.complete) {
                const preloadImg = new Image();
                preloadImg.src = img.src;
                
                // Set up aspect ratio detection when image loads
                preloadImg.onload = () => {
                    this.setImageDisplayMode(this.slides[index], preloadImg);
                };
            }
        });
    }

    // SIMPLIFIED - Force all images to show completely
    setImageDisplayMode(slide, img) {
        const slideIndex = Array.from(this.slides).indexOf(slide);
        
        // Remove ALL classes that might cause cropping
        slide.classList.remove('portrait', 'landscape', 'square', 'face-focus', 'upper-body-focus', 'full-scene', 'divine-couple', 'baby-focus');
        
        // FORCE complete image display via inline styles
        img.style.objectFit = 'contain';
        img.style.objectPosition = 'center';
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.maxWidth = '100%';
        img.style.maxHeight = '100%';
        img.style.transform = 'none';
        
        console.log(`🖼️ Image ${slideIndex + 1} FORCED to show completely: ${img.naturalWidth}x${img.naturalHeight}`);
    }

    // Initialize Image Display Modes
    initializeImageModes() {
        this.slides.forEach(slide => {
            const img = slide.querySelector('img');
            if (img) {
                if (img.complete && img.naturalWidth > 0) {
                    this.setImageDisplayMode(slide, img);
                } else {
                    img.onload = () => {
                        this.setImageDisplayMode(slide, img);
                    };
                    
                    // Fallback for error handling
                    img.onerror = () => {
                        slide.classList.add('error');
                        console.log(`Failed to load image: ${img.src}`);
                    };
                }
            }
        });
    }

    // Toggle Auto Advance
    toggleAutoAdvance() {
        if (this.autoAdvanceInterval) {
            clearInterval(this.autoAdvanceInterval);
            this.autoAdvanceInterval = null;
            this.showNotification('⏸️ Auto-advance paused | ऑटो-एडवांस रुका', 'info');
        } else {
            this.autoAdvanceInterval = setInterval(() => this.nextSlide(), 5000);
            this.showNotification('▶️ Auto-advance resumed | ऑटो-एडवांस शुरू', 'info');
        }
    }

    // ULTIMATE FORCE - Always show complete image
    adjustImagePosition(position) {
        const currentSlide = this.slides[this.currentSlide];
        const img = currentSlide.querySelector('img');
        
        if (!img) return;
        
        // FORCE complete image display with inline styles
        img.style.objectFit = 'contain';
        img.style.objectPosition = 'center';
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.maxWidth = '100%';
        img.style.maxHeight = '100%';
        img.style.transform = 'none';
        
        // Update position buttons
        document.querySelectorAll('.position-btn').forEach(btn => btn.classList.remove('active'));
        
        // All buttons do the same thing - show complete image
        document.querySelector('.position-btn[onclick*="contain"]')?.classList.add('active');
        this.showNotification('🖼️ FORCED: Complete 800x600 image always visible | जबरन: पूरी 800x600 तस्वीर हमेशा दिखाई', 'success');
    }

    // Countdown Timer
    setupCountdown() {
        this.updateCountdown();
        setInterval(() => this.updateCountdown(), 1000);
    }

    updateCountdown() {
        const now = new Date().getTime();
        const today = new Date();
        let targetDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1, 0, 0, 0);
        
        // If it's already past midnight today, target tomorrow midnight
        if (now > targetDate.getTime()) {
            targetDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1, 0, 0, 0);
        }
        
        const distance = targetDate.getTime() - now;
        
        if (distance < 0) {
            const countdownElement = document.getElementById('countdown');
            if (countdownElement) {
                countdownElement.innerHTML = '<h2 style="color: #FFD700; font-family: Dancing Script, cursive;">🎉 Happy Janmashtami! 🎉<br>जन्माष्टमी की शुभकामनाएं!</h2>';
            }
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        this.updateCountdownDisplay('days', days);
        this.updateCountdownDisplay('hours', hours);
        this.updateCountdownDisplay('minutes', minutes);
        this.updateCountdownDisplay('seconds', seconds);
    }

    updateCountdownDisplay(id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value.toString().padStart(2, '0');
        }
    }

    // Music Player
    setupMusicPlayer() {
        // Set initial volume and prepare audio elements
        const backgroundMusic = document.getElementById('backgroundMusic');
        const mainBhajan = document.getElementById('mainBhajan');
        const specialBhajan = document.getElementById('specialBhajan');
        
        if (backgroundMusic) {
            backgroundMusic.volume = 0.3;
            backgroundMusic.preload = 'auto';
            backgroundMusic.load();
        }
        if (mainBhajan) {
            mainBhajan.volume = 0.7;
            mainBhajan.preload = 'auto';
            mainBhajan.load();
        }
        if (specialBhajan) {
            specialBhajan.volume = 0.8;
            specialBhajan.preload = 'auto';
            specialBhajan.load();
        }
        
        // Add global functions for music control
        window.toggleBackgroundMusic = () => this.simpleToggleBackgroundMusic();
        window.toggleMainBhajan = () => this.simpleToggleMainBhajan();
        window.toggleSpecialBhajan = () => this.simpleToggleSpecialBhajan();
        window.setVolume = (type, volume) => this.setVolume(type, volume);
        
        // Add global functions for image positioning
        window.adjustImagePosition = (position) => this.adjustImagePosition(position);
    }

    toggleBackgroundMusic() {
        const audio = document.getElementById('backgroundMusic');
        if (!audio) return;
        
        if (this.backgroundMusicPlaying) {
            audio.pause();
            this.backgroundMusicPlaying = false;
            this.updateMusicButton('background', '🎵 Play Background Music');
            this.showNotification('🎵 Background music paused | बैकग्राउंड संगीत रुका', 'info');
        } else {
            // Reset audio to beginning and try to play
            audio.currentTime = 0;
            const playPromise = audio.play();
            
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    this.backgroundMusicPlaying = true;
                    this.updateMusicButton('background', '⏸️ Pause Background Music');
                    this.showNotification('🎵 Background music playing | बैकग्राउंड संगीत चल रहा है', 'success');
                }).catch(e => {
                    console.log('Background music play failed:', e);
                    this.showNotification('🔊 Click anywhere on page first, then try music | पहले पेज पर कहीं क्लिक करें, फिर संगीत चलाएं', 'info');
                    this.enableAudioAfterInteraction('background');
                });
            }
        }
    }

    toggleMainBhajan() {
        const audio = document.getElementById('mainBhajan');
        if (!audio) return;
        
        if (this.mainBhajanPlaying) {
            audio.pause();
            this.mainBhajanPlaying = false;
            this.updateMusicButton('bhajan', '🎤 Play Bhajan');
            this.showNotification('🎤 Krishna bhajan paused | कृष्ण भजन रुका', 'info');
        } else {
            // Reset audio to beginning and try to play
            audio.currentTime = 0;
            const playPromise = audio.play();
            
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    this.mainBhajanPlaying = true;
                    this.updateMusicButton('bhajan', '⏸️ Pause Bhajan');
                    this.showNotification('🎤 Krishna bhajan playing | कृष्ण भजन चल रहा है', 'success');
                }).catch(e => {
                    console.log('Main bhajan play failed:', e);
                    this.showNotification('🔊 Click anywhere on page first, then try music | पहले पेज पर कहीं क्लिक करें, फिर संगीत चलाएं', 'info');
                    this.enableAudioAfterInteraction('bhajan');
                });
            }
        }
    }

    toggleSpecialBhajan() {
        const audio = document.getElementById('specialBhajan');
        if (!audio) return;
        
        if (this.specialBhajanPlaying) {
            audio.pause();
            this.specialBhajanPlaying = false;
            this.updateMusicButton('special', '🎼 Play Special Bhajan');
            this.showNotification('🎼 Special bhajan paused | विशेष भजन रुका', 'info');
        } else {
            // Reset audio to beginning and try to play
            audio.currentTime = 0;
            const playPromise = audio.play();
            
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    this.specialBhajanPlaying = true;
                    this.updateMusicButton('special', '⏸️ Pause Special Bhajan');
                    this.showNotification('🎼 Special bhajan playing | विशेष भजन चल रहा है', 'success');
                }).catch(e => {
                    console.log('Special bhajan play failed:', e);
                    this.showNotification('🔊 Click anywhere on page first, then try music | पहले पेज पर कहीं क्लिक करें, फिर संगीत चलाएं', 'info');
                    this.enableAudioAfterInteraction('special');
                });
            }
        }
    }

    updateMusicButton(type, text) {
        const buttons = document.querySelectorAll('.music-btn, .audio-btn');
        buttons.forEach(btn => {
            if ((type === 'background' && btn.textContent.includes('Background')) ||
                (type === 'bhajan' && btn.textContent.includes('Krishna Bhajan')) ||
                (type === 'special' && btn.textContent.includes('Special Bhajan'))) {
                btn.textContent = text;
            }
        });
    }

    setVolume(type, volume) {
        const audio = document.getElementById(type === 'background' ? 'backgroundMusic' : 'mainBhajan');
        if (audio) {
            audio.volume = volume / 100;
        }
    }

    // SIMPLE AUDIO FUNCTIONS - Direct approach without complex error handling
    simpleToggleBackgroundMusic() {
        const audio = document.getElementById('backgroundMusic');
        if (!audio) return;
        
        if (audio.paused) {
            audio.currentTime = 0;
            audio.play().then(() => {
                this.backgroundMusicPlaying = true;
                this.updateMusicButton('background', '⏸️ Pause Background Music');
                this.showNotification('🎵 Background music playing | बैकग्राउंड संगीत चल रहा है', 'success');
            }).catch(() => {
                this.showNotification('🔊 Please click play again | कृपया फिर से प्ले पर क्लिक करें', 'info');
            });
        } else {
            audio.pause();
            this.backgroundMusicPlaying = false;
            this.updateMusicButton('background', '🎵 Play Background Music');
            this.showNotification('🎵 Background music paused | बैकग्राउंड संगीत रुका', 'info');
        }
    }

    simpleToggleMainBhajan() {
        const audio = document.getElementById('mainBhajan');
        if (!audio) return;
        
        if (audio.paused) {
            audio.currentTime = 0;
            audio.play().then(() => {
                this.mainBhajanPlaying = true;
                this.updateMusicButton('bhajan', '⏸️ Pause Bhajan');
                this.showNotification('🎤 Krishna bhajan playing | कृष्ण भजन चल रहा है', 'success');
            }).catch(() => {
                this.showNotification('🔊 Please click play again | कृपया फिर से प्ले पर क्लिक करें', 'info');
            });
        } else {
            audio.pause();
            this.mainBhajanPlaying = false;
            this.updateMusicButton('bhajan', '🎤 Play Bhajan');
            this.showNotification('🎤 Krishna bhajan paused | कृष्ण भजन रुका', 'info');
        }
    }

    simpleToggleSpecialBhajan() {
        const audio = document.getElementById('specialBhajan');
        if (!audio) return;
        
        if (audio.paused) {
            audio.currentTime = 0;
            audio.play().then(() => {
                this.specialBhajanPlaying = true;
                this.updateMusicButton('special', '⏸️ Pause Special Bhajan');
                this.showNotification('🎼 Special bhajan playing | विशेष भजन चल रहा है', 'success');
            }).catch(() => {
                this.showNotification('🔊 Please click play again | कृपया फिर से प्ले पर क्लिक करें', 'info');
            });
        } else {
            audio.pause();
            this.specialBhajanPlaying = false;
            this.updateMusicButton('special', '🎼 Play Special Bhajan');
            this.showNotification('🎼 Special bhajan paused | विशेष भजन रुका', 'info');
        }
    }

    // Setup initial audio context
    setupInitialAudioContext() {
        // Enable audio context on first user interaction
        const enableAudioContext = () => {
            // Resume audio context if suspended
            if (this.audioContext && this.audioContext.state === 'suspended') {
                this.audioContext.resume();
            }
            
            // Set up all audio elements for playback
            const audioElements = ['backgroundMusic', 'mainBhajan', 'specialBhajan'];
            audioElements.forEach(id => {
                const audio = document.getElementById(id);
                if (audio) {
                    audio.load(); // Reload audio element
                    audio.muted = false; // Ensure not muted
                }
            });
            
            this.showNotification('🔊 Audio enabled! Music ready to play | ऑडियो सक्षम! संगीत चलाने के लिए तैयार', 'success');
            
            // Remove event listeners after first interaction
            document.removeEventListener('click', enableAudioContext);
            document.removeEventListener('touchstart', enableAudioContext);
            document.removeEventListener('keydown', enableAudioContext);
        };

        // Add event listeners for first user interaction
        document.addEventListener('click', enableAudioContext, { once: true });
        document.addEventListener('touchstart', enableAudioContext, { once: true });
        document.addEventListener('keydown', enableAudioContext, { once: true });
    }

    // Enable audio after user interaction
    enableAudioAfterInteraction(audioType) {
        const enableAudio = () => {
            switch(audioType) {
                case 'background':
                    this.toggleBackgroundMusic();
                    break;
                case 'bhajan':
                    this.toggleMainBhajan();
                    break;
                case 'special':
                    this.toggleSpecialBhajan();
                    break;
            }
            // Remove the event listener after first interaction
            document.removeEventListener('click', enableAudio);
            document.removeEventListener('touchstart', enableAudio);
            document.removeEventListener('keydown', enableAudio);
        };

        // Add event listeners for user interaction
        document.addEventListener('click', enableAudio, { once: true });
        document.addEventListener('touchstart', enableAudio, { once: true });
        document.addEventListener('keydown', enableAudio, { once: true });
    }

    // Message Wall
    setupMessageWall() {
        const messageInput = document.getElementById('messageInput');
        if (messageInput) {
            messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.addMessage();
                }
            });
        }
        
        // Add global function for message submission
        window.addMessage = () => this.addMessage();
    }

    addMessage() {
        const input = document.getElementById('messageInput');
        const container = document.getElementById('messagesContainer');
        
        if (!input || !container || input.value.trim() === '') return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message-item';
        messageDiv.innerHTML = `
            <strong>🙏 Devotee:</strong> ${this.sanitizeHTML(input.value.trim())} 
            <span style="color: #FFD700;">🌟</span>
            <small style="opacity: 0.7; font-size: 0.8rem; display: block; margin-top: 5px;">
                ${new Date().toLocaleTimeString('en-IN', { 
                    hour: '2-digit', 
                    minute: '2-digit',
                    hour12: true 
                })}
            </small>
        `;
        
        container.insertBefore(messageDiv, container.firstChild);
        input.value = '';
        
        // Limit to 15 messages
        const messages = container.querySelectorAll('.message-item');
        if (messages.length > 15) {
            messages[messages.length - 1].remove();
        }
        
        // Show success notification
        this.showNotification('Your divine message has been shared! 🙏', 'success');
    }

    sanitizeHTML(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Quiz System
    setupQuiz() {
        window.selectOption = (element, isCorrect) => this.selectOption(element, isCorrect);
        window.nextQuestion = () => this.nextQuestion();
        
        this.loadQuestion();
    }

    selectOption(element, isCorrect) {
        if (this.quizAnswered) return;
        
        const options = document.querySelectorAll('.quiz-option');
        options.forEach(opt => opt.classList.remove('selected'));
        element.classList.add('selected');
        
        const resultDiv = document.getElementById('quizResult');
        const nextBtn = document.getElementById('nextBtn');
        
        this.quizAnswered = true;
        
        if (isCorrect) {
            resultDiv.className = 'quiz-result correct';
            resultDiv.innerHTML = '🎉 Correct! Well done! | सही उत्तर! बहुत बढ़िया! 🎉<br><small>May Krishna bless you with more wisdom!</small>';
            this.showNotification('Correct answer! Krishna is pleased! 🎉', 'success');
        } else {
            resultDiv.className = 'quiz-result incorrect';
            resultDiv.innerHTML = '❌ Incorrect. Keep learning about Krishna! | गलत उत्तर। कृष्ण के बारे में और जानें! 📚<br><small>Every question is a step towards divine knowledge.</small>';
            this.showNotification('Keep learning about Lord Krishna! 📚', 'info');
        }
        
        resultDiv.style.display = 'block';
        nextBtn.style.display = 'inline-block';
    }

    nextQuestion() {
        this.currentQuestionIndex = (this.currentQuestionIndex + 1) % this.quizQuestions.length;
        this.loadQuestion();
        
        document.getElementById('quizResult').style.display = 'none';
        document.getElementById('nextBtn').style.display = 'none';
        this.quizAnswered = false;
    }

    loadQuestion() {
        const question = this.quizQuestions[this.currentQuestionIndex];
        
        const questionElement = document.getElementById('quizQuestion');
        if (questionElement) {
            questionElement.textContent = question.question;
        }
        
        const optionsContainer = document.getElementById('quizOptions');
        if (optionsContainer) {
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'quiz-option';
                optionDiv.textContent = option;
                optionDiv.onclick = () => this.selectOption(optionDiv, index === question.correct);
                optionsContainer.appendChild(optionDiv);
            });
        }
    }

    // Smooth Scrolling
    setupSmoothScrolling() {
        document.querySelectorAll('.nav-item').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Loading Animations
    setupLoadingAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('loading');
                }
            });
        }, observerOptions);

        // Observe all sections
        document.querySelectorAll('.section').forEach(section => {
            observer.observe(section);
        });
    }

    // Continuous Animations
    startContinuousAnimations() {
        // Continuous flower falling
        setInterval(() => {
            this.createFallingFlower();
        }, 2000);
        
        // Random divine blessings
        setInterval(() => {
            this.showRandomBlessing();
        }, 30000);
    }

    createFallingFlower() {
        const background = document.getElementById('divineBackground');
        if (!background) return;
        
        const flowers = ['🌸', '🌺', '🌼', '🌻', '🌷', '🏵️', '💐', '🌹', '🪷'];
        const flower = document.createElement('div');
        flower.className = 'falling-flower';
        flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        flower.style.left = Math.random() * 100 + '%';
        flower.style.animationDuration = (Math.random() * 3 + 5) + 's';
        
        background.appendChild(flower);
        
        // Remove after animation
        setTimeout(() => {
            if (flower.parentNode) {
                flower.parentNode.removeChild(flower);
            }
        }, 8000);
    }

    showRandomBlessing() {
        const blessings = [
            '🕉️ Hare Krishna! 🕉️',
            '🙏 Radhe Radhe! 🙏',
            '✨ Krishna\'s blessings upon you ✨',
            '💙 May Krishna guide your path 💙',
            '🌟 Divine grace flows through you 🌟'
        ];
        
        const blessing = blessings[Math.floor(Math.random() * blessings.length)];
        this.showNotification(blessing, 'blessing');
    }

    // Notification System
    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.divine-notification');
        existingNotifications.forEach(notification => notification.remove());
        
        const notification = document.createElement('div');
        notification.className = `divine-notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                ${message}
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;
        
        // Add notification styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'rgba(76, 175, 80, 0.9)' : 
                        type === 'blessing' ? 'rgba(255, 215, 0, 0.9)' : 
                        'rgba(33, 150, 243, 0.9)'};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
            z-index: 1000;
            animation: slideInRight 0.5s ease;
            max-width: 300px;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 4 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOutRight 0.5s ease';
                setTimeout(() => notification.remove(), 500);
            }
        }, 4000);
    }

    // Utility Methods
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    // Theme Management
    toggleTheme() {
        const body = document.body;
        body.classList.toggle('light-theme');
        
        const theme = body.classList.contains('light-theme') ? 'light' : 'dark';
        localStorage.setItem('krishna-theme', theme);
        
        this.showNotification(`Theme changed to ${theme} mode`, 'info');
    }

    loadSavedTheme() {
        const savedTheme = localStorage.getItem('krishna-theme');
        if (savedTheme === 'light') {
            document.body.classList.add('light-theme');
        }
    }

    // Audio Context Management
    initializeAudioContext() {
        // Create audio context for better audio control
        if (typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined') {
            this.audioContext = new (AudioContext || webkitAudioContext)();
        }
    }

    // Enhanced Image Loading
    preloadImages() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // Performance Monitoring
    logPerformance() {
        if ('performance' in window) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const perfData = performance.timing;
                    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                    console.log(`🕉️ Krishna Website loaded in ${pageLoadTime}ms`);
                }, 0);
            });
        }
    }

    // Error Handling
    setupErrorHandling() {
        window.addEventListener('error', (e) => {
            console.error('Krishna Website Error:', e.error);
            this.showNotification('A small technical issue occurred, but Krishna\'s blessings continue! 🙏', 'info');
        });
    }
}

// Additional CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .notification-close:hover {
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
    }
`;
document.head.appendChild(notificationStyles);

// Initialize the website when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const krishnaWebsite = new KrishnaJanmashtamiWebsite();
    
    // Make it globally accessible for debugging
    window.krishnaWebsite = krishnaWebsite;
    
    console.log('🕉️ Hare Krishna! Website initialized with divine blessings! 🕉️');
});

// Service Worker Registration (for better performance)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('🕉️ Service Worker registered successfully');
            })
            .catch(error => {
                console.log('Service Worker registration failed');
            });
    });
}
