function getEventBy(id) {
  return Array.isArray(events)
    ? events.find((item) => String(item.id) === String(id))
    : null;
}

//view details
function goToDetails(id) {
  const dialog = document.getElementById("details-dialog");
  if (!dialog) return;

  const event = getEventBy(id);

  const eventDetail = Array.isArray(eventDetails)
    ? eventDetails.find((item) => String(item.id) === String(id))
    : null;

  if (!event) return;

  dialog.dataset.eventId = String(id);
  createDetailsDialogContent(event, eventDetail);

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.open = true;
  }
}

function createDetailsDialogContent(event, eventDetail) {
  const content = document.getElementById("details-content");

  content.replaceChildren();

  const title = document.createElement("h2");
  title.id = "details-title";
  title.textContent = event.title;
  content.append(title);

  const date = document.createElement("p");
  date.append(document.createTextNode("Date: "));
  const dateValue = document.createElement("strong");
  dateValue.textContent = event.date;
  date.append(dateValue);
  content.append(date);

  const location = document.createElement("p");
  location.append(document.createTextNode("Location: "));
  const locationValue = document.createElement("strong");
  locationValue.textContent = event.location;
  location.append(locationValue);
  content.append(location);

  const category = document.createElement("p");
  category.append(document.createTextNode("Category: "));
  const categoryValue = document.createElement("strong");
  categoryValue.textContent = event.category;
  category.append(categoryValue);
  content.append(category);

  const spots = document.createElement("p");
  spots.append(document.createTextNode("Spots Left: "));
  const spotsValue = document.createElement("strong");
  spotsValue.textContent = event.spotsLeft;
  spots.append(spotsValue);
  content.append(spots);

  //   const description = document.createElement("p");
  //   description.textContent = event.description;
  //   content.append(description);

  //details
  const schedule = document.createElement("p");
  schedule.append(document.createTextNode("Schedule: "));
  const scheduleValue = document.createElement("strong");
  const scheduleParts = [
    ["Doors open", eventDetail.schedule.doorsOpen],
    ["Start time", eventDetail.schedule.startTime],
    ["End time", eventDetail.schedule.endTime],
  ].filter(([, value]) => value);
  scheduleValue.textContent = scheduleParts
    .map(([label, value]) => `${label}: ${value}`)
    .join(" · ");
  schedule.append(scheduleValue);
  content.append(schedule);

  const audience = document.createElement("p");
  audience.append(document.createTextNode("Audience: "));
  const audienceValue = document.createElement("strong");
  audienceValue.textContent = eventDetail.audience;
  audience.append(audienceValue);
  content.append(audience);

  const appendList = (headingText, items) => {
    if (!Array.isArray(items) || items.length === 0) return;
    const heading = document.createElement("h3");
    heading.textContent = headingText;
    const list = document.createElement("ul");
    items.forEach((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      list.append(listItem);
    });
    content.append(heading, list);
  };

  appendList("What to bring", eventDetail.whatToBring);
  appendList("Provided", eventDetail.provided);

  const accessibility = document.createElement("p");
  accessibility.append(document.createTextNode("Accessibility: "));
  const accessibilityValue = document.createElement("strong");
  accessibilityValue.textContent = eventDetail.accessibility;
  accessibility.append(accessibilityValue);
  content.append(accessibility);

  const registrationInfo = document.createElement("p");
  registrationInfo.append(document.createTextNode("Registration: "));
  const registerationValue = document.createElement("strong");
  registerationValue.textContent = eventDetail.registrationInfo;
  registrationInfo.append(registerationValue);
  content.append(registrationInfo);
}

const detailsDialog = document.getElementById("details-dialog");
const closeDetailsButton = document.getElementById("close-details");

if (detailsDialog && closeDetailsButton) {
  const closeDetailsDialog = () => {
    if (typeof detailsDialog.close === "function") {
      detailsDialog.close();
    } else {
      detailsDialog.open = false;
    }
  };

  closeDetailsButton.addEventListener("click", closeDetailsDialog);

  detailsDialog.addEventListener("click", (event) => {
    if (event.target === detailsDialog) {
      closeDetailsDialog();
    }
  });
}

//Bookmark
function toggleBookmark(id, button) {
  const image = button.querySelector(".bookmark-img");
  if (!image) return;

  const isBookmarked = button.getAttribute("aria-pressed") !== "true";

  const event = getEventBy(id);

  image.src = isBookmarked ? "img/bookmark-on.png" : "img/bookmark-off.png";
  button.setAttribute("aria-pressed", String(isBookmarked));
  button.setAttribute(
    "aria-label",
    `${isBookmarked ? "Remove bookmark for" : "Bookmark"} ${event.title}`,
  );

  saveBookmark(id, isBookmarked);
}

function saveBookmark(id, isBookmarked) {
  try {
    const saved = JSON.parse(localStorage.getItem("bookmarks") || "[]");
    const updated = saved.filter(
      (bookmark) => String(bookmark.eventId) !== String(id),
    );

    if (isBookmarked) {
      updated.push({ eventId: id, isBookmarked: "yes" });
    }

    localStorage.setItem("bookmarks", JSON.stringify(updated));
  } catch (error) {
    console.error("Error saving bookmark:", error);
  }
}
