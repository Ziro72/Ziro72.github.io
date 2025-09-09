const releaseDate = new Date('2026-08-01T00:00:00');

const daysCell = document.getElementById('days');
const hoursCell = document.getElementById('hours');
const minutesCell = document.getElementById('minutes');
const secondsCell = document.getElementById('seconds');

updateCountdown();
setInterval(updateCountdown, 1000);

function countIntRem(interval, atomic, module) {
  return Math.floor(interval % (module * atomic) / atomic);
}

function getTimeStr(count) {
  return count < 10 ? `0${count}` : count;
}

function updateCountdown() {
  const currentTime = new Date();
  const difference = Math.floor((releaseDate - currentTime) / 1000);
  if (difference < 0) {
    daysCell.textContent = '00';
    hoursCell.textContent = '00';
    minutesCell.textContent = '00';
    secondsCell.textContent = '00';
    return;
  }
  
  daysCell.textContent = getTimeStr(countIntRem(difference, 60 * 60 * 24, Infinity));
  hoursCell.textContent = getTimeStr(countIntRem(difference, 60 * 60, 24));
  minutesCell.textContent = getTimeStr(countIntRem(difference, 60, 60));
  secondsCell.textContent = getTimeStr(countIntRem(difference, 1, 60));
}