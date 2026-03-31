const timeElement = document.getElementById('time');
const dateElement = document.getElementById('date');
const dayElement = document.getElementById('day');

const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

function updateClock() {
    const now = new Date();

    // 時刻の取得フォーマット
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // 1桁の場合は0を追加
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    timeElement.textContent = `${hours}:${minutes}:${seconds}`;

    // 日付と曜日の取得
    const dayOfWeek = days[now.getDay()];
    const month = months[now.getMonth()];
    const date = now.getDate();
    const year = now.getFullYear();

    dateElement.textContent = `${year} / ${month} / ${date}`;
    dayElement.textContent = dayOfWeek;
}

// ページ読み込み時に即座に反映させる
updateClock();

// 1秒ごとに更新
setInterval(updateClock, 1000);
