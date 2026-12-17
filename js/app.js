// Neighbourly events app
// v0.3 - last updated by contractor

// TODO: move this somewhere safe before launch
var NEWSLETTER_API_KEY = "DEMO-KEY-not-real-123";
//console.log("newsletter key loaded", NEWSLETTER_API_KEY);

var events = [];
var eventDetails = [];
var rsvps = [];
var bookmarks = [];

async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function loadEvents() {
  try {
    events = await getJSON("data/events.json");
    eventDetails = await getJSON("data/eventsDetails.json");
    sortEvents();
    renderEvents(events);
    fillEventSelect();
  } catch (error) {
    console.error("Error loading events:", error);
  }
}

function sortEvents() {
  events.sort(function (a, b) {
    if (a.date > b.date) return 1;
    return -1;
  });
}

function getSavedBookmarks() {
  try {
    const saved = JSON.parse(localStorage.getItem("bookmarks") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.error("Error loading bookmarks:", error);
    return [];
  }
}

function renderEvents(list) {
  var container = document.getElementById("events");
  container.innerHTML = "";
  for (var i = 0; i < list.length; i++) {
    var ev = list[i];
    var status;
    if (ev.spotsLeft === 0) {
      status = "Full";
    } else {
      status = ev.spotsLeft + " spots left";
    }

    const isBookmarked = getSavedBookmarks().some(
      (bookmark) =>
        String(bookmark.eventId) === String(ev.id) &&
        bookmark.isBookmarked === "yes",
    );

    container.innerHTML += `
      <div class="card">
        <h3>${ev.title}</h3>
        <div class="event-meta">${ev.date} &middot; ${ev.location} &middot; ${ev.category}</div>
        <p class="event-desc">${ev.description}</p>
        <div class="spots">${status}</div>

        <div class="card-actions">
         <div class="rsvp-btn" onclick="goToRsvp(${ev.id})">RSVP</div>
         <button type="button" class="details-btn" onclick="goToDetails(${ev.id})">View Details</button>
         <button type="button" class="bookmark-btn" onclick="toggleBookmark(${ev.id}, this)" 
                aria-label="${isBookmarked ? "Remove bookmark for" : "Bookmark"} ${ev.title}"
                aria-pressed="${isBookmarked}">
           <img
             src="${isBookmarked ? "img/bookmark-on.png" : "img/bookmark-off.png"}"
             alt=""
            class="bookmark-img"
          >
          </button>
         </div>
      </div>
    `;
  }
}

function fillEventSelect() {
  var select = document.getElementById("event-select");
  for (var i = 0; i < events.length; i++) {
    select.innerHTML +=
      '<option value="' + events[i].id + '">' + events[i].title + "</option>";
  }
}

function goToRsvp(id) {
  document.getElementById("event-select").value = id;
  location.href = "#rsvp";
}

// search
document.getElementById("search").addEventListener("input", function () {
  var term = document.getElementById("search").value;
  var results = [];
  for (var i = 0; i < events.length; i++) {
    if (events[i].title.toLowerCase().includes(term.toLowerCase())) {
      results.push(events[i]);
    }
  }
  renderEvents(results);
});

// category filter
var buttons = document.querySelectorAll(".filter-btn");
for (var b = 0; b < buttons.length; b++) {
  buttons[b].addEventListener("click", function (e) {
    var category = e.target.dataset.category;
    if (category == "all") {
      renderEvents(events);
      return;
    }
    var results = [];
    for (var i = 0; i < events.length; i++) {
      if (events[i].category == category) {
        results.push(events[i]);
      }
    }
    renderEvents(results);
  });
}

// weather for the centre (Toronto)
async function loadWeather() {
  try {
    const weatherAPI =
      "https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current_weather=true";
    const data = await getJSON(weatherAPI);
    document.getElementById("weather").textContent =
      "Today at the centre: " +
      data.current_weather.temperature +
      data.current_weather_units.temperature;
  } catch (error) {
    console.error("Error fetching weather data:", error);
  }
}

// RSVP form
document.getElementById("rsvp-form").addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var eventId = document.getElementById("event-select").value;

  if (name == "") {
    alert("Please enter your name");
  }

  var ev;
  for (var i = 0; i < events.length; i++) {
    if (events[i].id == eventId) ev = events[i];
  }

  try {
    rsvps.push({ name: name, email: email, event: ev.title });
    let rsvpsJSON = JSON.stringify(rsvps);
    localStorage.setItem("rsvps", rsvpsJSON);

    document.getElementById("success").textContent =
      "Thanks " + name + ", see you there!";
    renderRecent();
  } catch (error) {
    console.error("Error saving RSVP:", error);
  }
});

function renderRecent() {
  rsvps = JSON.parse(localStorage.getItem("rsvps")) || [];
  var list = document.getElementById("recent-list");
  list.innerHTML = "";
  for (var i = 0; i < rsvps.length; i++) {
    list.innerHTML +=
      "<li>" + rsvps[i].name + " is going to " + rsvps[i].event + "</li>";
  }
}

function init() {
  loadEvents();
  loadWeather();
  renderRecent();
}

init();
