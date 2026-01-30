// DARK MODE
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem(
    "darkMode",
    document.body.classList.contains("dark-mode")
  );
}

window.onload = () => {
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
  }
};

// SHOW / HIDE ABOUT
function toggleAbout() {
  const about = document.getElementById("about");
  about.style.display = about.style.display === "none" ? "block" : "none";
}

// IMAGE SLIDER (JUST ADD IMAGES)
const images = [
  "images/slide1.png",
  "images/slide2.png",
  "images/slide3.png"
];
let index = 0;

function nextImage() {
  index = (index + 1) % images.length;
  document.getElementById("slider").src = images[index];
}

function prevImage() {
  index = (index - 1 + images.length) % images.length;
  document.getElementById("slider").src = images[index];
}

// TODO LIST
function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value === "") return;

  const li = document.createElement("li");
  li.textContent = input.value;
  li.onclick = () => li.remove();

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

// FORM VALIDATION
function validateForm(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const output = document.getElementById("formMessage");

  if (!email.includes("@")) {
    output.textContent = "❌ Invalid email address";
    output.style.color = "red";
    return;
  }

  if (message.length < 10) {
    output.textContent = "❌ Message must be at least 10 characters";
    output.style.color = "red";
    return;
  }

  output.textContent = "✅ Message sent successfully!";
  output.style.color = "green";
}
