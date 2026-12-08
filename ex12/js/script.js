const form = document.getElementById("form-lich");
const dayInput = document.getElementById("ngay");
const monthInput = document.getElementById("thang");
const yearInput = document.getElementById("nam");
const dayOutput = document.getElementById("ngay-hien-thi");
const monthOutput = document.getElementById("thang-hien-thi");
const yearOutput = document.getElementById("nam-hien-thi");
const weekdayOutput = document.getElementById("thu-hien-thi");
const greetingOutput = document.getElementById("loi-chao");
const messageOutput = document.getElementById("thong-bao");

function updateGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    greetingOutput.textContent = "Chào buổi sáng!";
  } else if (hour < 18) {
    greetingOutput.textContent = "Chào buổi chiều!";
  } else {
    greetingOutput.textContent = "Chào buổi tối!";
  }
}

function updateCalendar(day, month, year) {
  const date = new Date(0);
  date.setHours(12, 0, 0, 0);
  date.setFullYear(year, month - 1, day);

  const isValidDate =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;

  if (!isValidDate) {
    messageOutput.textContent = "Ngày, tháng hoặc năm không hợp lệ.";
    return false;
  }

  const weekday = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
  }).format(date);

  dayOutput.textContent = day;
  monthOutput.textContent = `Tháng ${month}`;
  yearOutput.textContent = year;
  weekdayOutput.textContent =
    weekday.charAt(0).toLocaleUpperCase("vi-VN") + weekday.slice(1);
  messageOutput.textContent = "";

  return true;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const day = Number(dayInput.value);
  const month = Number(monthInput.value);
  const year = Number(yearInput.value);

  if (
    !Number.isInteger(day) ||
    !Number.isInteger(month) ||
    !Number.isInteger(year) ||
    day < 1 || day > 31 ||
    month < 1 || month > 12 ||
    year < 1 || year > 9999
  ) {
    messageOutput.textContent = "Vui lòng nhập ngày, tháng và năm hợp lệ.";
    return;
  }

  updateCalendar(day, month, year);
});

updateCalendar(Number(dayInput.value), Number(monthInput.value), Number(yearInput.value));
updateGreeting();
window.setInterval(updateGreeting, 60_000);