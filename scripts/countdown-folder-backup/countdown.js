(() => {
  const timer = document.getElementById("timer");
  if (!timer) return;

  const eventDate = Date.parse(
    timer.closest("#countdown").dataset.eventDate || "2026-12-25T00:00:00-07:00"
  );

  function updateCountdown() {
    const remaining = eventDate - Date.now();
    if (remaining <= 0) {
      timer.textContent = "Merry Christmas from Wildflower Bliss Lodge!";
      return false;
    }

    const totalSeconds = Math.ceil(remaining / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor(totalSeconds / 3600) % 24;
    const minutes = Math.floor(totalSeconds / 60) % 60;
    const seconds = totalSeconds % 60;

    timer.textContent = `${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
    return true;
  }

  if (updateCountdown()) {
    const interval = setInterval(() => {
      if (!updateCountdown()) clearInterval(interval);
    }, 1000);
  }
})();
