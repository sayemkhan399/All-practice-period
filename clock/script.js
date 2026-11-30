const digitalClock = document.getElementById('digital-clock');
const hourHand = document.getElementById('hour-hand');
const minuteHand = document.getElementById('minute-hand');
const secondHand = document.getElementById('second-hand');

function updateClock() {
  const now = new Date();
  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours();

  const secondsDeg = seconds * 6; // 360 / 60
  const minutesDeg = minutes * 6 + seconds * 0.1; // 360 / 60
  const hoursDeg = (hours % 12) * 30 + minutes * 0.5; // 360 / 12

  secondHand.style.transform = `translateX(-50%) rotate(${secondsDeg}deg)`;
  minuteHand.style.transform = `translateX(-50%) rotate(${minutesDeg}deg)`;
  hourHand.style.transform = `translateX(-50%) rotate(${hoursDeg}deg)`;
  // Format digital time
  const formatTime = (num) => num.toString().padStart(2, '0');
  const digitalTime = `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`;
  digitalClock.textContent = digitalTime;
}

setInterval(updateClock, 1000);
updateClock(); // Initial call
