function updateTime() {
  let date = new Date();
  let year = date.getFullYear();
  let month = date.getMonth();
  let currentDate = date.getDate();
  let weekday = date.getDay();
  let hour = date.getHours();
  let minutes = date.getMinutes();
  let seconds = date.getSeconds();

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  if (hour > 12) {
    hour = hour - 12;
  }

  hour = hour < 10 ? "0" + hour : hour;
  seconds = seconds < 10 ? "0" + seconds : seconds;
  minutes = minutes < 10 ? "0" + minutes : minutes;

  document.querySelector("#year").textContent = year;
  document.querySelector("#month").textContent = months[month];
  document.querySelector("#date").textContent = currentDate;
  document.querySelector("#weekday").textContent = days[weekday];
  document.querySelector("#hours").textContent = hour;
  document.querySelector("#minutes").textContent = minutes;
  document.querySelector("#seconds").textContent = seconds;

  document.querySelector("#meridian").textContent = hour > 12 ? "AM" : "PM";
}

setInterval(updateTime, 1000);
updateTime();
