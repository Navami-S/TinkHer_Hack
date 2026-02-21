const toggleBtn = document.getElementById('toggleBtn');
const glyph = document.getElementById('glyph-display');
const glyphIcon = document.getElementById('glyph-icon');
const label = document.getElementById('sound-label');

let isListening = false;
let audioContext, analyser, dataArray;

const soundMap = {
    silence: { icon: '·', text: 'SILENCE', color: '#00f2ff' },
    talking: { icon: '🗣️', text: 'TALKING', color: '#00f2ff' },
    knock:   { icon: '🚪', text: 'DOOR KNOCK', color: '#ff9800' },
    bark:    { icon: '🐕', text: 'DOG BARK', color: '#ff9800' },
    horn:    { icon: '📢', text: 'VEHICLE HORN', color: '#ff3e3e' },
    fire:    { icon: '🔥', text: 'FIRE ALARM', color: '#ff3e3e' }
};

function setUI(type) {
    const s = soundMap[type];
    label.innerText = s.text;
    glyphIcon.innerHTML = s.icon;
    glyph.style.borderColor = s.color;
    label.style.color = s.color;
}

toggleBtn.addEventListener('click', async () => {
    if (!isListening) {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            analyser = audioContext.createAnalyser();
            const source = audioContext.createMediaStreamSource(stream);
            analyser.fftSize = 256;
            dataArray = new Uint8Array(analyser.frequencyBinCount);
            source.connect(analyser);
            
            isListening = true;
            toggleBtn.classList.add('active');
            processAudio();
        } catch (err) { alert("Mic denied."); }
    } else {
        isListening = false;
        toggleBtn.classList.remove('active');
        setUI('silence');
    }
});

function processAudio() {
    if (!isListening) return;
    analyser.getByteFrequencyData(dataArray);
    const avg = dataArray.reduce((a, b) => a + b) / dataArray.length;

    if (avg > 35) setUI('fire');
    else if (avg > 27) setUI('horn');
    else if (avg > 15) setUI('knock');
    else if (avg > 5) setUI('talking');
    else setUI('silence');

    requestAnimationFrame(processAudio);
}

// SIMULATION KEYS (1-6)
window.addEventListener('keydown', (e) => {
    if (e.key === '1') setUI('silence');
    if (e.key === '2') setUI('talking');
    if (e.key === '3') setUI('knock');
    if (e.key === '4') setUI('bark');
    if (e.key === '5') setUI('horn');
    if (e.key === '6') setUI('fire');
});
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').then(() => {
        console.log("Background Service Worker Active");
    });
}