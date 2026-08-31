// ============================================================
// APP.JS — Shared utilities, toast notifications, navigation
// ============================================================

// ── Toast Notifications ───────────────────────────────────────
function showToast(message, type = "info", duration = 4000) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  const icons = { success: "✓", error: "✕", warning: "⚠", info: "ℹ" };
  toast.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span><span class="toast-msg">${message}</span><button class="toast-close" onclick="this.parentElement.remove()">×</button>`;
  container.appendChild(toast);
  setTimeout(() => toast.classList.add("toast-show"), 10);
  setTimeout(() => { toast.classList.remove("toast-show"); setTimeout(() => toast.remove(), 400); }, duration);
}

// ── Modal ─────────────────────────────────────────────────────
function openModal(title, bodyHTML, footerHTML = "") {
  let overlay = document.getElementById("modal-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "modal-overlay";
    overlay.innerHTML = `<div class="modal-box" id="modal-box"><div class="modal-header"><h3 id="modal-title"></h3><button class="modal-close" onclick="closeModal()">×</button></div><div class="modal-body" id="modal-body"></div><div class="modal-footer" id="modal-footer"></div></div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
  }
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = bodyHTML;
  document.getElementById("modal-footer").innerHTML = footerHTML;
  overlay.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const overlay = document.getElementById("modal-overlay");
  if (overlay) { overlay.style.display = "none"; document.body.style.overflow = ""; }
}

// ── Loading Spinner ───────────────────────────────────────────
function showLoading(text = "Processing...") {
  let loader = document.getElementById("global-loader");
  if (!loader) {
    loader = document.createElement("div");
    loader.id = "global-loader";
    loader.innerHTML = `<div class="loader-box"><div class="spinner"></div><p id="loader-text"></p></div>`;
    document.body.appendChild(loader);
  }
  document.getElementById("loader-text").textContent = text;
  loader.style.display = "flex";
}

function hideLoading() {
  const loader = document.getElementById("global-loader");
  if (loader) loader.style.display = "none";
}

// ── Navigation helpers ────────────────────────────────────────
function navigate(url) { window.location.href = url; }

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// ── Booking Progress Steps ────────────────────────────────────
function renderProgressBar(containerId, currentStep) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const steps = [
    { num: 1, label: "Event Selection" },
    { num: 2, label: "Seat Selection" },
    { num: 3, label: "Payment" },
    { num: 4, label: "Confirmation" }
  ];
  container.innerHTML = `
    <div class="progress-steps">
      ${steps.map(s => `
        <div class="step ${s.num < currentStep ? 'done' : s.num === currentStep ? 'active' : ''}">
          <div class="step-circle">${s.num < currentStep ? '✓' : s.num}</div>
          <div class="step-label">${s.label}</div>
        </div>
        ${s.num < steps.length ? '<div class="step-line ' + (s.num < currentStep ? 'done' : '') + '"></div>' : ''}
      `).join('')}
    </div>`;
}

// ── Star Rating ───────────────────────────────────────────────
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = "";
  for (let i = 0; i < full; i++) stars += '<span class="star full">★</span>';
  if (half) stars += '<span class="star half">★</span>';
  for (let i = full + (half ? 1 : 0); i < 5; i++) stars += '<span class="star empty">★</span>';
  return `<span class="stars">${stars}</span><span class="rating-num">${rating}</span>`;
}

// ── Category badge ────────────────────────────────────────────
function categoryBadge(type) {
  const map = { Movie: "badge-movie", Concert: "badge-concert", Sports: "badge-sports", Cultural: "badge-cultural" };
  return `<span class="badge ${map[type] || 'badge-default'}">${type}</span>`;
}

// ── Build booking summary HTML ────────────────────────────────
function buildOrderSummary(b) {
  const event = getEventById(b.event?.eventId || b.eventId);
  const venue = event ? getVenueById(event.venueId) : null;
  const schedule = b.schedule || getScheduleById(b.scheduleId);
  return `
    <div class="order-summary-card">
      <h4>Order Summary</h4>
      <div class="summary-row"><span>${event?.eventName || "—"}</span></div>
      <div class="summary-row"><span class="label">Date & Time</span><span>${schedule ? formatDate(schedule.date) + " · " + formatTime(schedule.time) : "—"}</span></div>
      <div class="summary-row"><span class="label">Venue</span><span>${venue?.venueName || "—"}</span></div>
      <div class="summary-row"><span class="label">Ticket Type</span><span>${b.ticketType?.ticketType || b.ticketType || "—"}</span></div>
      <div class="summary-row"><span class="label">Quantity</span><span>${b.ticketQuantity}</span></div>
      ${b.selectedSeats?.length ? `<div class="summary-row"><span class="label">Seats</span><span>${b.selectedSeats.join(", ")}</span></div>` : ""}
      <hr>
      <div class="summary-row"><span class="label">Subtotal</span><span>${formatCurrency(b.subtotal)}</span></div>
      ${b.discountAmount > 0 ? `<div class="summary-row discount"><span class="label">Discount (${b.discount?.discountCode || b.discountCode})</span><span>−${formatCurrency(b.discountAmount)}</span></div>` : ""}
      <div class="summary-row"><span class="label">Tax (8%)</span><span>${formatCurrency(b.taxAmount)}</span></div>
      <div class="summary-row total"><span class="label"><strong>Total</strong></span><span><strong>${formatCurrency(b.totalAmount)}</strong></span></div>
    </div>`;
}

// ── Notification Bell updater ─────────────────────────────────
function updateNotifBell() {
  const unread = (AppState.notifications || []).filter(n => !n.read).length;
  document.querySelectorAll(".notif-count").forEach(el => {
    el.textContent = unread;
    el.style.display = unread > 0 ? "inline-flex" : "none";
  });
}

// ── QR Code (CSS-art fallback, lightweight) ───────────────────
function generateQRPlaceholder(text) {
  // Visual QR-like placeholder using a grid
  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = ((hash << 5) - hash) + text.charCodeAt(i);
  let cells = "";
  for (let r = 0; r < 21; r++) {
    for (let c = 0; c < 21; c++) {
      // Corner squares
      const inCorner = (r < 7 && c < 7) || (r < 7 && c > 13) || (r > 13 && c < 7);
      const borderCorner = r === 0 || r === 6 || c === 0 || c === 6 || r === 1 || r === 5 || c === 1 || c === 5;
      let dark = false;
      if (inCorner) dark = (r === 0 || r === 6 || c === 0 || c === 6) || (r >= 2 && r <= 4 && c >= 2 && c <= 4);
      else dark = (((hash >> (r * 3 + c)) & 1) === 1);
      cells += `<div class="qr-cell ${dark ? 'dark' : 'light'}"></div>`;
    }
  }
  return `<div class="qr-grid" title="${text}">${cells}</div>`;
}

// ── Input validation helpers ──────────────────────────────────
function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
function isValidPhone(phone) { return /^[\+\d\s\-\(\)]{7,15}$/.test(phone); }
function isValidName(name) { return name && name.trim().length >= 2; }

function validateAttendeeForm(data) {
  const errors = [];
  if (!isValidName(data.fullName)) errors.push("Full name must be at least 2 characters.");
  if (!isValidEmail(data.email)) errors.push("Please enter a valid email address.");
  if (!isValidPhone(data.phone)) errors.push("Please enter a valid phone number.");
  return errors;
}

// ── Inline field error ─────────────────────────────────────────
function setFieldError(fieldId, msg) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  let err = field.parentElement.querySelector(".field-error");
  if (!err) { err = document.createElement("p"); err.className = "field-error"; field.parentElement.appendChild(err); }
  if (msg) { err.textContent = msg; field.classList.add("input-error"); }
  else { err.textContent = ""; field.classList.remove("input-error"); }
}

function clearFieldErrors(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.querySelectorAll(".field-error").forEach(e => e.textContent = "");
  form.querySelectorAll(".input-error").forEach(e => e.classList.remove("input-error"));
}

// ── Simulation helpers ────────────────────────────────────────
function simulatePayment(method, amount) {
  // Simulate success 90% of the time
  return new Promise(resolve => {
    setTimeout(() => {
      const success = Math.random() > 0.1;
      resolve({
        success,
        transactionId: success ? "TXN-" + Math.random().toString(36).substr(2, 8).toUpperCase() : null,
        errorMsg: success ? null : "Payment declined. Please check your card details."
      });
    }, 2000);
  });
}

// ── Escape HTML ───────────────────────────────────────────────
function escHtml(str) {
  if (!str) return "";
  return String(str).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}
