const new_year = document.querySelector(".new-year");
const days = document.querySelector(".Days");
const hours = document.querySelector(".Hours");
const minutes = document.querySelector(".Minuties");
const seconds = document.querySelector(".Second");

const date = new Date();

let currentYear = date.getFullYear();
let newYear = currentYear + 1;

setInterval(() => {
  const currentDate = new Date();

  // new year fix date and time
  const newYearDate = new Date(`january 01 ${newYear} 00:00:00`);

  // finding seconds form new_year_date to current_date
  const totalSeconds = (newYearDate - currentDate) / 1000;

  // finding days
  const daysLeft = Math.floor(totalSeconds / 3600 / 24);

  // finding hours
  const hoursLeft = Math.floor((totalSeconds / 3600) % 24);

  // finding minuties
  const minutesLeft = Math.floor((totalSeconds / 60) % 60);

  //finding seconds
  const secondsLeft = Math.floor(totalSeconds % 60);

  // now add in the Html page
  new_year.textContent = newYear;
  days.textContent = daysLeft;
  hours.textContent = hoursLeft;
  minutes.textContent = minutesLeft;
  seconds.textContent = secondsLeft;
}, 1000);
