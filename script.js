const openBtn = document.getElementById('btn');
const modal = document.getElementById('popupModal');
const closeBtn = document.querySelector('.close-btn');
const audio = document.getElementById('myAudio');
const applauseAudio = document.getElementById('applauseAudio');
const notification = document.getElementById('top-notification');
const micInstruction = document.getElementById('mic-instruction');
const flame = document.querySelector('.flame');
const smoke = document.querySelector('.smoke');

const birthdayDate = new Date("June 30, 2026 00:00:00").getTime(); 
let isRunning = false; 
const fullText = "Đã 6.940 ngày kể từ 30/06/2007 tức là lần đầu tiên cất tiếng khóc chào đời. Chúc Gấm tuổi 19 luôn rạng rỡ như những đóa hoa. Sinh nhật vui vẻ ✨";
const textContainer = document.querySelector('.mota-text');
let typeWriterTimeout; 

function typeWriter(text, i, fnCallback) {
    if (i < text.length) {
        textContainer.innerHTML = text.substring(0, i+1) + '<span></span>';
        typeWriterTimeout = setTimeout(function() {
            typeWriter(text, i + 1, fnCallback)
        }, 45); 
    } else if (typeof fnCallback == 'function') {
        setTimeout(fnCallback, 700);
    }
}

function celebrateBirthday() {
    if (isRunning) return;
    isRunning = true;
    
    flame.classList.remove('extinguished');
    smoke.classList.remove('active');
    void flame.offsetWidth; 
    void smoke.offsetWidth;
    flame.classList.add('extinguished');
    smoke.classList.add('active');
    audio.volume = 0;
    audio.play().catch(err => console.log("Không thể tự phát nhạc: ", err));
    let vol = 0;
    const fadeInterval = setInterval(() => {
        if (vol < 0.9) {
            vol += 0.1;
            audio.volume = vol;
        } else {
            clearInterval(fadeInterval);
        }
    }, 200);

    applauseAudio.currentTime = 0;
    applauseAudio.play().catch(err => console.log("Không thể tự phát tiếng vỗ tay: ", err));
    
    shootAdvancedConfetti();
    const intervalConfetti = setInterval(shootAdvancedConfetti, 2000);
    setTimeout(() => clearInterval(intervalConfetti), 4000);

    setTimeout(() => {
        modal.style.display = 'flex';
        clearTimeout(typeWriterTimeout);
        textContainer.innerHTML = ""; 
        typeWriter(fullText, 0, function() {
            isRunning = false;
        });
    }, 1200);
}

openBtn.addEventListener('click', () => {
    const now = new Date().getTime();
    
    if (now < birthdayDate) {
        notification.classList.add('show');
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
        return; 
    }
    if (modal.style.display === 'flex') {
        isRunning = false; 
    }
    celebrateBirthday();
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    isRunning = false; 
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        isRunning = false; 
    }
});

function shootAdvancedConfetti() {
    var duration = 1 * 1000;
    var end = Date.now() + duration;

    (function frame() {
        confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0, y: 0.85 } });
        confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1, y: 0.85 } });
        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}
const stvtBtn = document.querySelector('.mota.stvt');
if (stvtBtn) {
    stvtBtn.style.cursor = 'pointer';
    stvtBtn.addEventListener('click', function() {
        const iframe = document.getElementById('youtube-audio');
        if (iframe) {
            iframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
        }
    
        audio.pause(); 
        var duration = 4 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function() {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            
            confetti(Object.assign({}, defaults, { 
                particleCount, 
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
            }));
            confetti(Object.assign({}, defaults, { 
                particleCount, 
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
            }));
        }, 250);

        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerText = '❤️';
                heart.style.position = 'fixed';
                heart.style.bottom = '-20px';
                heart.style.left = Math.random() * 100 + 'vw'; 
                heart.style.fontSize = Math.random() * 20 + 20 + 'px';
                heart.style.zIndex = '9999';
                heart.style.transition = 'transform 3s linear, opacity 3s linear';
                heart.style.opacity = '1';
                heart.style.pointerEvents = 'none';
                
                document.body.appendChild(heart);

                setTimeout(() => {
                    heart.style.transform = `translateY(-105vh) translateX(${Math.random() * 100 - 50}px) rotate(${Math.random() * 360}deg)`;
                    heart.style.opacity = '0';
                }, 50);

                setTimeout(() => {
                    heart.remove();
                }, 3000);
            }, i * 150);
        }
    });
}

function initMicrophone() {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ audio: true })
        .then(function(stream) {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const analyser = audioContext.createAnalyser();
            const microphone = audioContext.createMediaStreamSource(stream);
            const javascriptNode = audioContext.createScriptProcessor(2048, 1, 1);

            analyser.smoothingTimeConstant = 0.75;
            analyser.fftSize = 1024;

            microphone.connect(analyser);
            analyser.connect(javascriptNode);
            javascriptNode.connect(audioContext.destination);

            javascriptNode.onaudioprocess = function() {
                const array = new Uint8Array(analyser.frequencyBinCount);
                analyser.getByteFrequencyData(array);
                let values = 0;

                for (let i = 0; i < array.length; i++) {
                    values += array[i];
                }

                const average = values / array.length;
                const now = new Date().getTime();
                if (average > 65 && now >= birthdayDate && !isRunning) {
                    celebrateBirthday();
                }
            };
        })
        .catch(function(err) {
            console.log("Microphone bị từ chối hoặc lỗi thiết bị, dùng nút thủ công làm dự phòng.", err);
        });
    }
}

const countdownDisplay = document.getElementById('countdown');
const countdownLabel = document.getElementById('countdown-label');

const timer = setInterval(() => {
    const now = new Date().getTime();
    const distance = birthdayDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownDisplay.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    
    if (distance < 0) {
        clearInterval(timer);
        countdownLabel.innerHTML = "🎉🎉 CHÚC MỪNG SINH NHẬT! 🎉🎉";
        countdownDisplay.innerHTML = "HÃY THỔI NẾN ĐỂ MỞ QUÀ!";
        countdownDisplay.style.color = "#FFD154";
        micInstruction.style.display = 'block';
        openBtn.innerText = "Bấm vào đây";
        initMicrophone();
    }
}, 1000);