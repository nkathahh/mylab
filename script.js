const DEFAULT_SONG = 'song.mp3';   
const DEFAULT_NAME = 'Default Song is already loaded. To change, click "Choose File" and select a new audio file.';

const audio = document.getElementById('audio');
const fileInput = document.getElementById('fileInput');
const playBtn = document.getElementById('playBtn');
const muteBtn = document.getElementById('muteBtn');
const loopBtn = document.getElementById('loopBtn');
const seekBar = document.getElementById('seekBar');
const currentTime = document.getElementById('currentTime');
const duration = document.getElementById('duration');
const volumeBar = document.getElementById('volumeBar');
const volPct = document.getElementById('volPct');
const speedSelect = document.getElementById('speedSelect');
const trackName = document.getElementById('trackName');
const skipBackBtn = document.getElementById('skipBackBtn');
const skipFwdBtn = document.getElementById('skipFwdBtn');

// Loading my default song on page open
audio.src = DEFAULT_SONG;
trackName.textContent = DEFAULT_NAME;

function fmt(s) {
    if (isNaN(s)) return '0:00';
    const m = Math.floor(s / 60);
    const sec = String(Math.floor(s % 60)).padStart(2, '0');
    return `${m}:${sec}`;
}

// Loading a new file from the file picker
fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    if (!file) return;
    audio.src = URL.createObjectURL(file);
    trackName.textContent = file.name;
    audio.play();
});

playBtn.addEventListener('click', () => {
    if (audio.paused) { audio.play(); } else { audio.pause(); }
});

audio.addEventListener('play', () => { playBtn.textContent = '⏸ Pause'; });
audio.addEventListener('pause', () => { playBtn.textContent = '▶ Play'; });

audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        seekBar.value = (audio.currentTime / audio.duration) * 100;
        currentTime.textContent = fmt(audio.currentTime);
    }
});

audio.addEventListener('loadedmetadata', () => {
    duration.textContent = fmt(audio.duration);
});

seekBar.addEventListener('input', () => {
    audio.currentTime = (seekBar.value / 100) * audio.duration;
});

volumeBar.addEventListener('input', () => {
    audio.volume = volumeBar.value;
    volPct.textContent = Math.round(volumeBar.value * 100) + '%';
});

muteBtn.addEventListener('click', () => {
    audio.muted = !audio.muted;
    muteBtn.textContent = audio.muted ? '🔊 Unmute' : '🔇 Mute';
    muteBtn.classList.toggle('active', audio.muted);
});

loopBtn.addEventListener('click', () => {
    audio.loop = !audio.loop;
    loopBtn.classList.toggle('active', audio.loop);
    loopBtn.textContent = audio.loop ? '🔁 Loop ON' : '🔁 Loop';
});

skipBackBtn.addEventListener('click', () => { audio.currentTime = Math.max(0, audio.currentTime - 10); });
skipFwdBtn.addEventListener('click', () => { audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10); });

speedSelect.addEventListener('change', () => { audio.playbackRate = parseFloat(speedSelect.value); });