const timeElement = document.getElementById('time');
const msElement = document.getElementById('ms');
const dateElement = document.getElementById('date');
const dayElement = document.getElementById('day');
const secondRingElement = document.getElementById('second-ring');
const weatherStatusElement = document.getElementById('weather-status');

const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

// 時計とリングの更新
function updateClock() {
    const now = new Date();
    
    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');
    let milliseconds = now.getMilliseconds();
    
    timeElement.textContent = `${hours}:${minutes}:${seconds}`;
    msElement.textContent = `.${String(milliseconds).padStart(3, '0')}`;
    
    const totalSeconds = now.getSeconds() + (milliseconds / 1000);
    const rotationDegree = totalSeconds * 6;
    secondRingElement.style.transform = `rotate(${rotationDegree}deg)`;
    
    dateElement.textContent = `${now.getFullYear()} / ${months[now.getMonth()]} / ${now.getDate()}`;
    dayElement.textContent = days[now.getDay()];
    
    requestAnimationFrame(updateClock);
}

// テーマ切り替えとCSS変数読み取り
let currentThemeColors = {};
function applyThemeColors() {
    const style = getComputedStyle(document.body);
    currentThemeColors = {
        clear1: style.getPropertyValue('--particle-clear-1').trim() || 'rgba(0, 255, 255, 0.5)',
        clear2: style.getPropertyValue('--particle-clear-2').trim() || 'rgba(255, 0, 255, 0.5)',
        rain: style.getPropertyValue('--particle-rain').trim() || 'rgba(0, 255, 255, 0.7)',
        snow: style.getPropertyValue('--particle-snow').trim() || 'rgba(255, 255, 255, 0.8)',
        cloud: style.getPropertyValue('--particle-cloud').trim() || 'rgba(0, 255, 255, 0.05)'
    };
    // パーティクルの色を即座に更新する
    particles.forEach(p => p.updateColor());
}

document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const themeClass = e.target.getAttribute('data-theme');
        document.body.className = themeClass; // classを上書き
        applyThemeColors();
    });
});

// 天気表示関連クラス
const weatherCanvas = document.getElementById('weatherCanvas');
const ctx = weatherCanvas.getContext('2d');
let particles = [];
let weatherType = 'clear';

function resizeCanvas() {
    weatherCanvas.width = window.innerWidth;
    weatherCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// パーティクルクラス
class Particle {
    constructor(type) {
        this.type = type;
        this.reset();
        this.updateColor();
    }
    
    updateColor() {
        switch(this.type) {
            case 'rain': this.color = currentThemeColors.rain; break;
            case 'snow': this.color = currentThemeColors.snow; break;
            case 'cloudy': this.color = currentThemeColors.cloud; break;
            case 'clear':
            default:
                this.color = Math.random() > 0.5 ? currentThemeColors.clear1 : currentThemeColors.clear2;
                break;
        }
    }

    reset() {
        this.x = Math.random() * weatherCanvas.width;
        this.y = Math.random() * weatherCanvas.height;
        this.size = Math.random() * 3 + 1;
        
        switch(this.type) {
            case 'rain':
                this.y = Math.random() * weatherCanvas.height - weatherCanvas.height;
                this.speedY = Math.random() * 20 + 10;
                this.speedX = Math.random() * 2 - 1;
                this.length = Math.random() * 20 + 10;
                break;
            case 'snow':
                this.y = Math.random() * weatherCanvas.height - weatherCanvas.height;
                this.speedY = Math.random() * 2 + 1;
                this.speedX = Math.random() * 2 - 1;
                break;
            case 'cloudy':
                this.x = Math.random() * weatherCanvas.width - weatherCanvas.width;
                this.speedX = Math.random() * 1 + 0.2;
                this.speedY = Math.random() * 0.5 - 0.25;
                this.size = Math.random() * 50 + 20;
                break;
            case 'clear':
            default:
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * -1 - 0.5;
                break;
        }
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        if (this.y > weatherCanvas.height || this.x > weatherCanvas.width || this.x < 0 || this.y < -50) {
            this.reset();
            if (this.type === 'rain' || this.type === 'snow') {
                this.y = -50;
                this.x = Math.random() * weatherCanvas.width;
            }
        }
    }
    
    draw(ctx) {
        ctx.fillStyle = this.color || currentThemeColors.clear1;
        if (this.type === 'rain') {
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x + this.speedX, this.y + this.length);
            ctx.strokeStyle = this.color || currentThemeColors.rain;
            ctx.lineWidth = 1.5;
            ctx.stroke();
        } else if (this.type === 'cloudy') {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillRect(this.x, this.y, this.size, this.size);
        }
    }
}

function initParticles(type) {
    particles = [];
    let count = 100;
    if (type === 'rain') count = 200;
    if (type === 'snow') count = 150;
    if (type === 'cloudy') count = 40;
    
    for (let i = 0; i < count; i++) {
        particles.push(new Particle(type));
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, weatherCanvas.width, weatherCanvas.height);
    particles.forEach(p => {
        p.update();
        p.draw(ctx);
    });
    requestAnimationFrame(animateParticles);
}

// 渋川市の天気取得関数 (Open-Meteo)
async function fetchWeather() {
    try {
        const lat = 36.4950;
        const lon = 139.0033;
        
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
        const data = await response.json();
        const code = data.current_weather.weathercode;
        
        let weatherName = "CLEAR SKY";
        weatherType = 'clear';
        
        if (code === 0) { weatherName = "CLEAR"; weatherType = 'clear'; }
        else if (code >= 1 && code <= 3) { weatherName = `CLOUDY`; weatherType = 'cloudy'; }
        else if (code >= 45 && code <= 48) { weatherName = `FOG`; weatherType = 'cloudy'; }
        else if (code >= 51 && code <= 67) { weatherName = `RAIN`; weatherType = 'rain'; }
        else if (code >= 71 && code <= 77) { weatherName = `SNOW`; weatherType = 'snow'; }
        else if (code >= 80 && code <= 82) { weatherName = `HEAVY RAIN`; weatherType = 'rain'; }
        else if (code >= 85 && code <= 86) { weatherName = `HEAVY SNOW`; weatherType = 'snow'; }
        else if (code >= 95 && code <= 99) { weatherName = `THUNDERSTORM`; weatherType = 'rain'; }
        
        weatherStatusElement.textContent = weatherName;
        initParticles(weatherType);
        
    } catch (err) {
        console.error("Weather App Error:", err);
        weatherStatusElement.textContent = "API_ERROR";
        weatherStatusElement.style.color = "#ff0000";
        initParticles('clear');
    }
}

// 初期化
applyThemeColors();
updateClock();
animateParticles();
fetchWeather();

setInterval(fetchWeather, 10 * 60 * 1000);
