// Set countdown duration (e.g., 16 hours from now)
let countdownTime = new Date().getTime() + (16 * 60 * 60 * 1000);

// Update countdown every second
let timer = setInterval(function () {
  let now = new Date().getTime();
  let distance = countdownTime - now;

  if (distance < 0) {
    clearInterval(timer);
    document.getElementById("countdown").innerHTML = "⏰ Offer Expired!";
    return;
  }

  // Time calculations
  let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Display result
  document.getElementById("countdown").innerHTML =
    "Hurry, Ends in " + hours + ":" + minutes.toString().padStart(2, "0") + ":" + seconds.toString().padStart(2, "0") + " Hours!";
}, 1000);
// Select all main buttons (SEO, SMM, GMB, COMBO)
const mainButtons = document.querySelectorAll('.service-btn');

// Select all combo buttons (SEO+GMB, SMM+GMB)
const comboButtons = document.querySelectorAll('.combo-btn');

// Handle click for main buttons
mainButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from all
    mainButtons.forEach(b => b.classList.remove('active'));
    // Add active to clicked
    btn.classList.add('active');
  });
});

// Handle click for combo buttons
comboButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from all
    comboButtons.forEach(b => b.classList.remove('active'));
    // Add active to clicked
    btn.classList.add('active');
  });
});
// small UI helper: show current selection (replace/extend with modal/redirect)
function showSelection() {
  const list = activeServices();
  // replace this line with custom behavior (redirect, update form field, show summary, etc.)
  console.info('Selected services:', list);
  // optional user-visible feedback
  // e.g. toast or small text update. For demo we use console + optional small temporary label:
  const existing = document.getElementById('selectionSummary');
  if (existing) existing.remove();
  const summary = document.createElement('div');
  summary.id = 'selectionSummary';
  summary.style.textAlign = 'center';
  summary.style.marginTop = '8px';
  summary.style.fontSize = '14px';
  summary.style.color = '#333';
  summary.textContent = list.length ? 'Selected: ' + list.join(', ') : 'No service selected';
  document.getElementById('comboBtns').insertAdjacentElement('afterend', summary);
  setTimeout(()=> { if (summary) summary.style.opacity = '1'; }, 10);
}

// Initialize derived button states on page load
updateDerivedButtons();

// Add click action for buttons
document.querySelectorAll(".btn").forEach(button => {
  button.addEventListener("click", () => {
    let planName = button.closest(".card").querySelector("h3").innerText;
    alert("Thank you for choosing the " + planName + " Plan!");
  });
});
