const noBtn = document.getElementById("no-btn");
const yesBtn = document.getElementById("yes-btn");
const successOverlay = document.getElementById("success-overlay");
const heartsBg = document.getElementById("hearts-bg");
const petalsEl = document.getElementById("petals");

const ESCAPE_RADIUS = 100; // ~2 cm
const ACTIVATION_RADIUS = 220;

// Hearts & Petals
function spawnHeart() {
  const el = document.createElement("div");
  el.className = "heart-float";
  el.textContent = ["❤️", "🩷", "💕", "🌸"][Math.floor(Math.random() * 5)];
  el.style.left = Math.random() * 100 + "vw";
  el.style.fontSize = 0.9 + Math.random() * 1.3 + "rem";
  const dur = 8 + Math.random() * 10;
  el.style.animationDuration = dur + "s";
  heartsBg.appendChild(el);
  setTimeout(() => el.remove(), (dur + 5) * 1000);
}
for (let i = 0; i < 12; i++) setTimeout(spawnHeart, i * 300);
setInterval(spawnHeart, 850);

function spawnPetal() {
  const el = document.createElement("div");
  el.className = "petal";
  el.style.left = Math.random() * 100 + "vw";
  const dur = 7 + Math.random() * 8;
  el.style.animationDuration = dur + "s";
  petalsEl.appendChild(el);
  setTimeout(() => el.remove(), (dur + 6) * 1000);
}
for (let i = 0; i < 8; i++) setTimeout(spawnPetal, i * 500);
setInterval(spawnPetal, 1100);

// No Button Logic - Strict 2cm escape + return to original
noBtn.style.transition = "transform 0.18s cubic-bezier(0.23, 1, 0.32, 1)";

document.addEventListener("mousemove", (e) => {
  const rect = noBtn.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const dx = centerX - e.clientX;
  const dy = centerY - e.clientY;
  const distance = Math.hypot(dx, dy);

  if (distance < ACTIVATION_RADIUS && distance > 8) {
    // Move away only 2cm
    const angle = Math.atan2(dy, dx);
    const moveX = Math.cos(angle) * ESCAPE_RADIUS;
    const moveY = Math.sin(angle) * ESCAPE_RADIUS;

    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
  } else {
    // Return to original position when cursor is far
    noBtn.style.transform = "translate(0px, 0px)";
  }
});

// Yes Button
yesBtn.addEventListener("click", () => {
  for (let i = 0; i < 25; i++) setTimeout(spawnHeart, i * 55);
  successOverlay.classList.add("show");
});
