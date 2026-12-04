const targetDate = new Date(2026, 11, 6, 0, 0, 0);
const correctPasscode = "060906";

const memoryItems = [
    { src: "igatters/IMG_20261201_011051_425.jpg", caption: "Sweet Moment", date: "Our Moments", message: "One of my favorite photos of us - simple, sweet, and full of kilig." },
    { src: "igatters/IMG_20261201_011051_425_2.jpg", caption: "Smile Together", date: "Our Moments", message: "I love looking at our smiles here, bebeloves." },
    { src: "igatters/IMG_20261201_011051_426_1.jpg", caption: "Cute Shot", date: "Our Moments", message: "Even the most random shot feels special - as long as I am with you." },
    { src: "igatters/IMG_20261201_011051_657_3.jpg", caption: "Flowers & Smile", date: "Special Day", message: "I will never forget how happy I was on this day - thank you so much, love!" },
    { src: "igatters/IMG_20261201_011051_693_4.jpg", caption: "Gala Time", date: "Our Moments", message: "Every simple hangout with you - always turns into a happy memory." },
    { src: "igatters/IMG_20261201_011051_708_5.jpg", caption: "Quick Selfie", date: "Our Moments", message: "Just a quick selfie - with so many sweet stories behind it." },
    { src: "igatters/IMG_20261201_011102_440.jpg", caption: "Matchy Vibe", date: "Our Moments", message: "We look so good together here - no complaining allowed, bebeloves!" },
    { src: "igatters/IMG_20261201_011102_441_1.jpg", caption: "Smile For Us", date: "Our Moments", message: "A smile made just for the two of us - love you always." },
    { src: "igatters/IMG_20261201_011102_441_2.jpg", caption: "Skating Session", date: "Fun Day", message: "So much fun skating together - even when we almost slipped!" },
    { src: "igatters/IMG_20261201_011102_595_3.jpg", caption: "On The Ice", date: "Fun Day", message: "One of our favorite days out - we laughed so much here." },
    { src: "igatters/IMG_20261201_011102_618_4.jpg", caption: "Night Ride", date: "Evening Out", message: "Always take care on the road - thank you for always being there for me." },
    { src: "igatters/IMG_20261201_011102_665_5.jpg", caption: "Selfie Together", date: "Our Moments", message: "A simple picture - that means so much to my heart." },
    { src: "igatters/IMG_20261201_011106_156_1.jpg", caption: "Sweet Bouquet", date: "Special Day", message: "Thank you for the flowers and sweet surprises - bebeloves." },
    { src: "igatters/IMG_20261201_011106_157_2.jpg", caption: "Sweet Moment", date: "Our Moments", message: "I am always grateful - that you became my boyfriend." },
    { src: "igatters/IMG_20261201_011106_165.jpg", caption: "Outdoor Memory", date: "Date Day", message: "Fresh air outside - even better feeling whenever I am beside you." },
    { src: "igatters/IMG_20261201_011106_325_3.jpg", caption: "Ride Shot", date: "Our Moments", message: "Even on the ride - we are still side by side." },
    { src: "igatters/IMG_20261201_011106_357_4.jpg", caption: "Side By Side", date: "Our Moments", message: "Right beside you - that is where I feel most comfortable and happy." },
    { src: "igatters/IMG_20261201_011106_374_5.jpg", caption: "Food Trip", date: "Date Day", message: "Full stomach and a full heart - especially when I am on a food trip with you!" },
    { src: "igatters/IMG_20261201_011109_382.jpg", caption: "Mirror Shot", date: "Our Moments", message: "A mirror shot - we really match each other so well." },
    { src: "igatters/IMG_20261201_011109_383_1.jpg", caption: "Cute Pose", date: "Our Moments", message: "We look so cute here - ready to put in a frame!" },
    { src: "igatters/IMG_20261201_011109_383_2.jpg", caption: "Us Together", date: "Our Moments", message: "More photos like this - in the years still ahead of us." },
    { src: "igatters/IMG_20261201_011109_511_3.jpg", caption: "Treat Time", date: "Date Day", message: "We always deserve simple treats - after all the tiring days." },
    { src: "igatters/IMG_20261201_011109_559_4.jpg", caption: "Candid Us", date: "Our Moments", message: "Happier when unplanned - our smiles feel so natural here." },
    { src: "igatters/IMG_20261201_011109_569_5.jpg", caption: "Cake Celebration", date: "Special Day", message: "Cheers to our celebrations - and to many more coming!" },
    { src: "igatters/IMG_20261201_011112_268.jpg", caption: "Day Out", date: "Our Moments", message: "Another nice day - made even better just by being with you." },
    { src: "igatters/IMG_20261201_011112_268_1.jpg", caption: "Silly Laughs", date: "Silly Moments", message: "Our silly side - that is what makes us so fun together." },
    { src: "igatters/IMG_20261201_011112_270_2.jpg", caption: "Close Up Love", date: "Our Moments", message: "So close in this shot - please never drift away from me." },
    { src: "igatters/IMG_20261201_011112_366_3.jpg", caption: "Cozy Shot", date: "Our Moments", message: "Warm and calm feeling - whenever I talk to you or stay beside you." },
    { src: "igatters/IMG_20261201_011112_406_4.jpg", caption: "Campus Walk", date: "Our Moments", message: "Even when school gets busy - we still find time for each other." },
    { src: "igatters/IMG_20261201_011112_428_5.jpg", caption: "Little Gift", date: "Special Day", message: "Small or big - it is always your effort and love that matter most." },
    { src: "igatters/IMG_20261201_011115_657.jpg", caption: "Sitting Together", date: "Our Moments", message: "Just sitting together here - and thanking God that our paths crossed." },
    { src: "igatters/IMG_20261201_011115_658_1.jpg", caption: "Bebeloves", date: "Present", message: "Happy Anniversary, bebeloves - you are still the one I choose." },
    { src: "igatters/IMG_20261201_011115_664_2.jpg", caption: "Forever & Always", date: "Present", message: "From Grade 11 crush until now - I love you so much, bebeloves!" }
];

let audioCtx = null;
let alarmInterval = null;
let scanInterval = null;
let currentPin = "";
let attemptsLeft = 3;

function initAudio() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
            audioCtx = new AudioContextClass();
        }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function playBeep(freq = 880, duration = 0.16, type = 'sawtooth', volume = 0.13) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

function playChime() {
    initAudio();
    if (!audioCtx) return;
    playBeep(523.25, 0.18, 'sine', 0.14);
    setTimeout(() => playBeep(659.25, 0.18, 'sine', 0.14), 160);
    setTimeout(() => playBeep(783.99, 0.28, 'sine', 0.16), 320);
}

function startAlarmLoop() {
    initAudio();
    if (alarmInterval) clearInterval(alarmInterval);
    let toggle = false;
    alarmInterval = setInterval(() => {
        if (!audioCtx) return;
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        playBeep(toggle ? 980 : 740, 0.18, 'sawtooth', 0.12);
        toggle = !toggle;
    }, 600);
}

function stopAlarmLoop() {
    if (alarmInterval) {
        clearInterval(alarmInterval);
        alarmInterval = null;
    }
}

function revealPrankMessage() {
    stopAlarmLoop();
    if (scanInterval) {
        clearInterval(scanInterval);
        scanInterval = null;
    }

    const prankScreen = document.getElementById('prank-screen');
    const virusStage = document.getElementById('virus-stage');
    const prankStage = document.getElementById('prank-stage');

    if (virusStage) virusStage.style.display = 'none';
    if (prankScreen) prankScreen.classList.add('calm-mode');
    if (prankStage) prankStage.classList.add('active');
    document.title = "Happy Anniversary!";
    playChime();
}

function showAnnivPopup() {
    const popup = document.getElementById('anniv-popup');
    if (popup) {
        popup.classList.add('show');
        playChime();
    }
}

function closeAnnivPopup() {
    const popup = document.getElementById('anniv-popup');
    if (popup) {
        popup.classList.remove('show');
    }
}

function toggleConfessModal() {
    const modal = document.getElementById('confess-modal');
    if (modal) {
        modal.classList.toggle('show');
    }
}

function closeConfessModal(event) {
    if (event.target.id === 'confess-modal') {
        toggleConfessModal();
    }
}

function updateTimer() {
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const headingEl = document.getElementById('timer-heading');
    const subnoteEl = document.getElementById('timer-subnote');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) {
        return;
    }

    const now = new Date();
    const diff = targetDate - now;

    if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        daysEl.innerText = days;
        hoursEl.innerText = hours;
        minutesEl.innerText = minutes;
        secondsEl.innerText = seconds;

        if (headingEl) headingEl.innerText = "Counting Down To 3 Years (Dec 6)";
        if (subnoteEl) subnoteEl.innerText = "Almost 3 years with you, bebeloves - turning 3 this December 6!";
    } else {
        const elapsed = now - targetDate;
        const days = Math.floor(elapsed / (1000 * 60 * 60 * 24));
        const hours = Math.floor((elapsed / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((elapsed / (1000 * 60)) % 60);
        const seconds = Math.floor((elapsed / 1000) % 60);

        daysEl.innerText = days;
        hoursEl.innerText = hours;
        minutesEl.innerText = minutes;
        secondsEl.innerText = seconds;

        if (headingEl) headingEl.innerText = "Officially 3 Years Together! ♥";
        if (subnoteEl) subnoteEl.innerText = "Happy 3rd Anniversary, bebeloves - since December 6!";
    }
}

setInterval(updateTimer, 1000);
updateTimer();

function openGift() {
    stopAlarmLoop();
    const prankScreen = document.getElementById('prank-screen');
    if (prankScreen) {
        prankScreen.classList.add('hidden');
    }
    const solveModal = document.getElementById('solve-first-modal');
    if (solveModal) {
        solveModal.classList.add('show');
        playChime();
    }
}

function goToScreenlock() {
    const solveModal = document.getElementById('solve-first-modal');
    if (solveModal) {
        solveModal.classList.remove('show');
    }
    const lockScreen = document.getElementById('phone-lock-screen');
    if (lockScreen) {
        lockScreen.classList.add('show');
    }
    updatePinDots();
}

function updatePinDots() {
    const dots = document.querySelectorAll('#pin-dots span');
    dots.forEach((dot, index) => {
        if (index < currentPin.length) {
            dot.classList.add('filled');
        } else {
            dot.classList.remove('filled');
        }
    });
}

function pressKey(num) {
    if (attemptsLeft <= 0 || currentPin.length >= 6) return;
    initAudio();
    playBeep(700, 0.08, 'sine', 0.1);
    currentPin += num;
    updatePinDots();

    if (currentPin.length === 6) {
        setTimeout(checkPasscode, 180);
    }
}

function deleteKey() {
    if (attemptsLeft <= 0 || currentPin.length === 0) return;
    currentPin = currentPin.slice(0, -1);
    updatePinDots();
}

function clearPin() {
    if (attemptsLeft <= 0) return;
    currentPin = "";
    updatePinDots();
}

function checkPasscode() {
    const errorEl = document.getElementById('lock-error');
    const attemptsEl = document.getElementById('attempts-left');
    const phoneFrame = document.getElementById('phone-frame');

    if (currentPin === correctPasscode) {
        sessionStorage.setItem('giftOpened', 'true');
        const lockScreen = document.getElementById('phone-lock-screen');
        if (lockScreen) {
            lockScreen.classList.remove('show');
        }
        document.title = "Our Little Scrapbook";
        showAnnivPopup();
        return;
    }

    attemptsLeft--;
    if (attemptsEl) {
        attemptsEl.innerText = attemptsLeft;
    }
    currentPin = "";
    updatePinDots();

    if (phoneFrame) {
        phoneFrame.classList.remove('shake');
        void phoneFrame.offsetWidth;
        phoneFrame.classList.add('shake');
    }
    playBeep(320, 0.25, 'sawtooth', 0.15);

    if (attemptsLeft <= 0) {
        if (errorEl) {
            errorEl.innerText = "No attempts left!";
        }
        const keypad = document.getElementById('keypad');
        const lockIcon = document.getElementById('lock-icon');
        const lockTitle = document.getElementById('lock-title');
        const lockedPerm = document.getElementById('locked-permanent');
        if (keypad) keypad.style.display = 'none';
        if (lockIcon) lockIcon.innerText = "🚫";
        if (lockTitle) lockTitle.innerText = "Access Denied";
        if (lockedPerm) lockedPerm.classList.add('show');
    } else if (errorEl) {
        errorEl.innerText = "Wrong passcode! Try solving the problems again.";
    }
}

function renderMemoriesGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;

    grid.innerHTML = '';

    memoryItems.forEach(item => {
        const wrapper = document.createElement('div');
        wrapper.className = 'hanging-wrapper';

        const pin = document.createElement('div');
        pin.className = 'hanging-pin';

        const string = document.createElement('div');
        string.className = 'hanging-string';

        const card = document.createElement('div');
        card.className = 'memory-card';
        card.onclick = function() {
            this.classList.toggle('flipped');
        };

        card.innerHTML = `
            <div class="memory-card-inner">
                <div class="memory-face memory-front">
                    <div class="heart-badge">♥</div>
                    <img src="${item.src}" alt="${item.caption}">
                    <div class="polaroid-caption">${item.caption}</div>
                    <div class="polaroid-date">${item.date}</div>
                </div>
                <div class="memory-face memory-back">
                    <div class="memory-back-heart">♥</div>
                    <div class="memory-back-title">${item.caption}</div>
                    <p class="memory-back-msg">${item.message}</p>
                    <span class="memory-back-hint">Tap again to see photo</span>
                </div>
            </div>
        `;

        wrapper.appendChild(pin);
        wrapper.appendChild(string);
        wrapper.appendChild(card);
        grid.appendChild(wrapper);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const prankScreen = document.getElementById('prank-screen');
    const virusStage = document.getElementById('virus-stage');
    const prankStage = document.getElementById('prank-stage');
    const virusBar = document.getElementById('virus-bar');
    const virusStatus = document.getElementById('virus-status');
    const virusLog = document.getElementById('virus-log');

    const logs = [
        "A MALICIOUS ITEM HAS BEEN DETECTED",
        "SYSTEM FILES COMPROMISED... DO NOT CLOSE",
        "SCANNING DEVICE MEMORY AND STORAGE...",
        "CRITICAL THREAT FOUND IN SYSTEM..."
    ];

    if (prankScreen) {
        if (sessionStorage.getItem('giftOpened') === 'true') {
            prankScreen.classList.add('hidden');
            document.title = "Our Little Scrapbook";
        } else if (virusStage && prankStage && virusBar && virusStatus) {
            document.addEventListener('click', () => {
                initAudio();
            }, { once: true });

            startAlarmLoop();

            const totalDuration = 5000;
            const startTime = Date.now();

            scanInterval = setInterval(() => {
                const elapsed = Date.now() - startTime;
                const remainingMs = Math.max(0, totalDuration - elapsed);
                const remainingSec = Math.ceil(remainingMs / 1000);
                const progress = Math.min(100, (elapsed / totalDuration) * 100);

                virusBar.style.width = progress.toFixed(1) + '%';
                virusStatus.innerText = `Scanning system... ${Math.floor(progress)}% (${remainingSec}s remaining)`;

                if (virusLog) {
                    const logIndex = Math.min(logs.length - 1, Math.floor((progress / 100) * logs.length));
                    virusLog.innerText = logs[logIndex];
                }

                if (elapsed >= totalDuration) {
                    revealPrankMessage();
                }
            }, 150);
        }
    }

    renderMemoriesGallery();
});

function toggleLetter() {
    const letter = document.getElementById('letter-box');
    if (letter) {
        letter.classList.toggle('open');
    }
}

const canvas = document.getElementById('particles');
if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const dots = [];
    const colors = ['rgba(178, 58, 72, 0.35)', 'rgba(176, 137, 104, 0.45)', 'rgba(213, 189, 175, 0.5)'];

    for (let i = 0; i < 65; i++) {
        dots.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 3 + 1.5,
            speed: Math.random() * 0.45 + 0.15,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }

    function animateDots() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        dots.forEach(dot => {
            ctx.beginPath();
            ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
            ctx.fillStyle = dot.color;
            ctx.fill();

            dot.y -= dot.speed;
            if (dot.y < 0) {
                dot.y = canvas.height;
                dot.x = Math.random() * canvas.width;
            }
        });
        requestAnimationFrame(animateDots);
    }

    animateDots();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}