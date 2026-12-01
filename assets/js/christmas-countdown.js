{
  const target = Date.parse(document.querySelector('#christmas-target').dateTime);
  const clock = document.querySelector('.waitlist-clock');
  const greeting = document.querySelector('.waitlist-greeting');
  const units = { days: 86400, hours: 3600, minutes: 60, seconds: 1 };
  const digits = Object.entries(units).map(([name, seconds]) => [
    clock.querySelector(`[data-countdown="${name}"]`), seconds,
  ]);
  let interval;

  function updateCountdown() {
    let remaining = Math.ceil((target - Date.now()) / 1000);
    if (remaining <= 0) {
      clock.hidden = true;
      greeting.hidden = false;
      clearInterval(interval);
      return;
    }

    for (const [element, seconds] of digits) {
      element.textContent = String(Math.floor(remaining / seconds)).padStart(2, '0');
      remaining %= seconds;
    }
    clock.hidden = false;
  }

  updateCountdown();
  if (!clock.hidden) interval = setInterval(updateCountdown, 1000);
}
