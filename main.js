function secondrotation() {
  const second = document.querySelector(".second");
  const now = new Date();
  const seconds = now.getSeconds();
  const miliseconds = now.getMilliseconds();
  const degree = seconds * 6 + (miliseconds * 6) / 1000 - 90;
  second.style.transform = `rotate(${degree}deg)`;
  requestAnimationFrame(secondrotation);
}

secondrotation();

function minuterotation() {
  const minute = document.querySelector(".minute");
  const now = new Date();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const miliseconds = now.getMilliseconds();
  const degree =
    minutes * 6 + (seconds * 6) / 60 + (miliseconds * 6) / 60000 - 90;
  minute.style.transform = `rotate(${degree}deg)`;
  requestAnimationFrame(minuterotation);
}

minuterotation();

function hourrotation() {
  const hour = document.querySelector(".hour");
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const miliseconds = now.getMilliseconds();
  const degree =
    hours * 30 +
    minutes * 0.5 +
    seconds * (0.5 / 60) +
    miliseconds * (0.5 / 60000) -
    90;
  hour.style.transform = `rotate(${degree}deg)`;
  requestAnimationFrame(hourrotation);
}

hourrotation();
