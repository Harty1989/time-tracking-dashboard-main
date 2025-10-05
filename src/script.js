"use strict";

let data;
let period;

//getting data from array of objects daily
function getData(data) {
  //AddEventListener for list
  Array.from(list).forEach((li) =>
    li.addEventListener("click", () => trackActivity(li, data))
  );
}

//reading data from JSON data file
async function loadActivities() {
  try {
    const response = await fetch("data.json");
    data = await response.json();
    getData(data); //calling function
  } catch (err) {
    console.error("Error loading JSON:", err);
  }
}

//Call reading file
loadActivities();

//select elements from DOM
const list = document.getElementsByTagName("li");
const trackers = document.querySelectorAll(".tracker");

//select is it clicked daily, weekly, monthly
function trackActivity(li, data) {
  switch (li.textContent) {
    case (li.textContent = "Daily"):
      period = "daily";
      action(data, period);
      break;

    case (li.textContent = "Weekly"):
      period = "weekly";
      action(data, period);
      break;

    case (li.textContent = "Monthly"):
      period = "monthly";
      action(data, period);
      break;
  }
}

function action(data, period) {
  trackers.forEach((tracker, index) => {
    const obj = data[index]; // get the corresponding object
    const timeframe = obj.timeframes[period]; // use variable key

    tracker.innerHTML = `
      <h2>${obj.title}</h2>
      <div><img src="images/icon-ellipsis.svg" alt="icon-ellipsis"></div>
      <p class="hours">${timeframe.current}hrs</p>
      <p class="last">Last Week - ${timeframe.previous}hrs</p>
    `;
  });
}
