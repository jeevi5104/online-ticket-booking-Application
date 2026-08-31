// ============================================================
// PORTAL.JS — Work Portal logic for all manager roles
// ============================================================

let currentRole = "";
let currentSection = "welcome";

// ── Role Config ───────────────────────────────────────────────
const roleConfig = {
  booking_manager: {
    label: "Booking Manager",
    avatar: "📋",
    color: "#6c3bfa",
    sections: [
      { id: "bm-dashboard", icon: "📊", label: "Dashboard" },
      { id: "bm-bookings",  icon: "🎟", label: "All Bookings" },
      { id: "bm-inventory", icon: "📦", label: "Ticket Inventory" }
    ]
  },
  support_agent: {
    label: "Customer Support Agent",
    avatar: "🎧",
    color: "#06b6d4",
    sections: [
      { id: "sa-dashboard", icon: "📊", label: "Dashboard" },
      { id: "sa-tickets",   icon: "🎫", label: "Support Tickets" }
    ]
  },
  finance_manager: {
    label: "Finance Manager",
    avatar: "💰",
    color: "#22c55e",
    sections: [
      { id: "fm-dashboard", icon: "📊", label: "Dashboard" },
      { id: "fm-payments",  icon: "💳", label: "Payments" },
      { id: "fm-refunds",   icon: "↩", label: "Refunds" },
      { id: "fm-discounts", icon: "🏷", label: "Discount Codes" }
    ]
  },
  event_manager: {
    label: "Event Manager",
    avatar: "🎭",
    color: "#f97316",
    sections: [
      { id: "em-dashboard", icon: "📊", label: "Dashboard" },
      { id: "em-events",    icon: "🎪", label: "Events" },
      { id: "em-venues",    icon: "🏛", label: "Venues" },
      { id: "em-schedules", icon: "📅", label: "Schedules" }
    ]
  }
};

// ── Switch Role ───────────────────────────────────────────────
function switchRole(role) {
  if (!role) return;
  currentRole = role;
  const cfg = roleConfig[role];

  // Update sidebar user card
  document.getElementById("sidebar-avatar").textContent = cfg.avatar;
  document.getElementById("sidebar-name").textContent = cfg.label;
  document.getElementById("sidebar-role-label").textContent = "Work Portal";

  // Render sidebar nav
  const nav = document.getElementById("sidebar-nav");
  nav.innerHTML = `
    <div class="sidebar-section">Navigation</div>
    ${cfg.sections.map(s => `
      <div class="sidebar-item" id="nav-${s.id}" onclick="showSection('${s.id}')">
        <span class="si-icon">${s.icon}</span>
        <span>${s.label}</span>
      </div>`).join("")}
    <div class="sidebar-section" style="margin-top:16px;">Actions</div>
    <div class="sidebar-item" onclick="window.location.href='../index.html'">
      <span class="si-icon">🔍</span><span>Browse Events</span>
    </div>
    <div class="sidebar-item" onclick="window.location.href='support.html'">
      <span class="si-icon">🎧</span><span>Customer Support</span>
    </div>
    <div class="sidebar-item" onclick="window.location.href='cancellation.html'">
      <span class="si-icon">↩</span><span>Cancellations</span>
    </div>`;

  // Show first section
  showSection(cfg.sections[0].id);
}

function showSection(sectionId) {
  document.querySelectorAll(".portal-section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".sidebar-item").forEach(i => i.classList.remove("active"));
  const section = document.getElementById(`section-${sectionId}`);
  if (section) section.classList.add("active");
  const navItem = document.getElementById(`nav-${sectionId}`);
  if (navItem) navItem.classList.add("active");
  currentSection = sectionId;

  // Render content
  const renders = {
    "bm-dashboard": renderBMDashboard,
    "bm-bookings":  renderBMBookings,
    "bm-inventory": renderBMInventory,
    "sa-dashboard": renderSADashboard,
    "sa-tickets":   renderSATickets,
    "fm-dashboard": renderFMDashboard,
    "fm-payments":  renderFMPayments,
    "fm-refunds":   renderFMRefunds,
    "fm-discounts": renderFMDiscounts,
    "em-dashboard": renderEMDashboard,
    "em-events":    renderEMEvents,
    "em-venues":    renderEMVenues,
    "em-schedules": renderEMSchedules
  };
  if (renders[sectionId]) renders[sectionId]();
}

// ── Status badge helpers ──────────────────────────────────────
function statusBadge(status) {
  const map = {
    "Confirmed":   "badge-success",
    "Cancelled":   "badge-danger",
    "Pending":     "badge-warning",
    "Completed":   "badge-success",
    "Refunded":    "badge-info",
    "Failed":      "badge-danger",
    "Open":        "badge-warning",
    "In Progress": "badge-info",
    "Resolved":    "badge-success",
    "Closed":      "badge-default",
    "Active":      "badge-success",
    "Inactive":    "badge-danger",
    "Expired":     "badge-danger"
  };
  return `<span class="badge ${map[status]||'badge-default'}">${escHtml(status)}</span>`;
}

function priorityBadge(priority) {
  const map = { High: "badge-danger", Medium: "badge-warning", Low: "badge-success" };
  return `<span class="badge ${map[priority]||'badge-default'}">${escHtml(priority)}</span>`;
}

function dotColor(status) {
  const map = { Confirmed:"dot-green", Cancelled:"dot-red", Pending:"dot-orange", Completed:"dot-green", Refunded:"dot-blue", Failed:"dot-red", Open:"dot-orange", "In Progress":"dot-blue", Resolved:"dot-green", Closed:"dot-gray", Active:"dot-green" };
  return map[status] || "dot-gray";
}

// ══════════════════════════════════════════════════════════════
// BOOKING MANAGER
// ══════════════════════════════════════════════════════════════

function renderBMDashboard() {
  const confirmed = bookings.filter(b => b.bookingStatus === "Confirmed");
  const cancelled = bookings.filter(b => b.bookingStatus === "Cancelled");
  const revenue = payments.filter(p => p.paymentStatus === "Completed").reduce((s, p) => s + p.amount, 0);
  const totalTickets = bookings.reduce((s, b) => s + b.ticketQuantity, 0);

  document.getElementById("bm-kpi-grid").innerHTML = `
    ${kpiCard("🎟", "purple", "Total Bookings", bookings.length, "All time")}
    ${kpiCard("✅", "green", "Confirmed", confirmed.length, `${((confirmed.length/bookings.length)*100||0).toFixed(0)}% of total`)}
    ${kpiCard("❌", "red", "Cancelled", cancelled.length, "Awaiting processing")}
    ${kpiCard("🏷", "orange", "Tickets Sold", totalTickets, "Across all events")}`;

  // Sales chart
  const cats = ["Movie","Concert","Sports","Cultural"];
  const catCounts = cats.map(c => {
    const evIds = events.filter(e => e.eventType === c).map(e => e.eventId);
    return bookings.filter(b => evIds.includes(b.eventId)).length;
  });
  const maxCat = Math.max(...catCounts, 1);
  const chartColors = ["#ef4444","#9333ea","#22c55e","#f59e0b"];
  document.getElementById("bm-sales-chart").innerHTML = cats.map((c, i) => `
    <div class="chart-bar-row">
      <span class="chart-bar-label">${c}</span>
      <div class="chart-bar-wrap">
        <div class="chart-bar-fill" style="width:${(catCounts[i]/maxCat)*100}%;background:${chartColors[i]};"></div>
      </div>
      <span class="chart-bar-val">${catCounts[i]}</span>
    </div>`).join("");

  // Recent bookings
  const tbody = document.getElementById("bm-recent-tbody");
  tbody.innerHTML = bookings.slice(-5).reverse().map(b => {
    const ev = getEventById(b.eventId);
    return `<tr>
      <td><code style="font-size:.8rem;">${escHtml(b.bookingNumber)}</code></td>
      <td>${escHtml(b.attendee?.fullName||"—")}</td>
      <td style="max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(ev?.eventName||"—")}</td>
      <td><strong>${formatCurrency(b.totalAmount)}</strong></td>
      <td>${statusBadge(b.bookingStatus)}</td>
    </tr>`;
  }).join("") || "<tr><td colspan='5' style='text-align:center;color:var(--muted);padding:24px;'>No bookings yet.</td></tr>";
}

function renderBMBookings() {
  const search = (document.getElementById("bm-search")?.value || "").toLowerCase();
  const statusF = document.getElementById("bm-status-filter")?.value || "";
  let list = [...bookings];
  if (search) list = list.filter(b =>
    b.bookingNumber.toLowerCase().includes(search) ||
    (b.attendee?.fullName||"").toLowerCase().includes(search) ||
    (getEventById(b.eventId)?.eventName||"").toLowerCase().includes(search));
  if (statusF) list = list.filter(b => b.bookingStatus === statusF);

  const tbody = document.getElementById("bm-bookings-tbody");
  tbody.innerHTML = list.map(b => {
    const ev = getEventById(b.eventId);
    const sch = getScheduleById(b.scheduleId);
    return `<tr>
      <td><code style="font-size:.78rem;">${escHtml(b.bookingNumber)}</code></td>
      <td style="max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(ev?.eventName||"—")}</td>
      <td>
        <p style="font-weight:600;font-size:.88rem;">${escHtml(b.attendee?.fullName||"—")}</p>
        <p style="font-size:.75rem;color:var(--muted);">${escHtml(b.attendee?.email||"")}</p>
      </td>
      <td style="font-size:.82rem;">${(b.selectedSeats||[]).join(", ")}</td>
      <td style="text-align:center;">${b.ticketQuantity}</td>
      <td><strong>${formatCurrency(b.totalAmount)}</strong></td>
      <td>${statusBadge(b.bookingStatus)}</td>
      <td style="font-size:.8rem;color:var(--muted);">${formatDateShort(b.createdAt)}</td>
      <td>
        <div class="table-actions">
          <button class="btn btn-xs btn-outline" onclick="viewBookingDetail('${b.bookingNumber}')">View</button>
          ${b.bookingStatus==="Confirmed" ? `<button class="btn btn-xs btn-danger" onclick="cancelBookingPortal('${b.bookingNumber}')">Cancel</button>` : ""}
        </div>
      </td>
    </tr>`;
  }).join("") || "<tr><td colspan='9' style='text-align:center;color:var(--muted);padding:24px;'>No bookings found.</td></tr>";
}

function renderBMInventory() {
  const el = document.getElementById("bm-inventory-grid");
  el.innerHTML = events.map(ev => {
    const types = getTicketTypesByEvent(ev.eventId);
    const venue = getVenueById(ev.venueId);
    const scheds = getSchedulesByEvent(ev.eventId);
    return `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 style="font-size:.95rem;font-weight:700;">${escHtml(ev.eventName)}</h3>
            <p style="font-size:.78rem;color:var(--muted);">${escHtml(venue?.venueName||"")} · ${scheds.length} schedule(s)</p>
          </div>
          ${statusBadge(ev.status)}
        </div>
        <div class="card-body" style="padding:0;">
          <table style="width:100%;font-size:.88rem;">
            <thead style="background:var(--light-2);">
              <tr><th style="padding:10px 16px;">Ticket Type</th><th style="padding:10px 16px;">Price</th><th style="padding:10px 16px;">Total</th><th style="padding:10px 16px;">Available</th><th style="padding:10px 16px;">Sold</th><th style="padding:10px 16px;">Stock</th></tr>
            </thead>
            <tbody>
              ${types.map(t => {
                const sold = t.quantity - t.availability;
                const pct = Math.round((sold/t.quantity)*100);
                return `<tr>
                  <td style="padding:12px 16px;font-weight:600;">${escHtml(t.ticketType)}</td>
                  <td style="padding:12px 16px;">${formatCurrency(t.ticketPrice)}</td>
                  <td style="padding:12px 16px;">${t.quantity}</td>
                  <td style="padding:12px 16px;color:${t.availability<20?'var(--danger)':'var(--success)'};">${t.availability}</td>
                  <td style="padding:12px 16px;">${sold}</td>
                  <td style="padding:12px 16px;width:120px;">
                    <div style="height:6px;background:var(--light-2);border-radius:20px;overflow:hidden;">
                      <div style="height:100%;width:${pct}%;background:${pct>80?'var(--danger)':pct>50?'var(--warning)':'var(--success)'};border-radius:20px;"></div>
                    </div>
                    <span style="font-size:.72rem;color:var(--muted);">${pct}% sold</span>
                  </td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>`;
  }).join("");
}

function viewBookingDetail(bookingNumber) {
  const b = getBookingByNumber(bookingNumber);
  if (!b) return;
  const ev = getEventById(b.eventId);
  const sch = getScheduleById(b.scheduleId);
  const pay = getPaymentByBooking(bookingNumber);
  const venue = ev ? getVenueById(ev.venueId) : null;
  openModal("Booking Details", `
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div style="background:var(--primary-light);border-radius:var(--radius-sm);padding:14px;text-align:center;">
        <p style="font-family:var(--font-mono);font-size:1.1rem;font-weight:800;color:var(--primary);">${escHtml(b.bookingNumber)}</p>
        <div style="margin-top:6px;">${statusBadge(b.bookingStatus)}</div>
      </div>
      <div class="grid-2" style="gap:12px;font-size:.88rem;">
        <div><p style="color:var(--muted);font-size:.75rem;">Event</p><p style="font-weight:600;">${escHtml(ev?.eventName||"—")}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Venue</p><p style="font-weight:600;">${escHtml(venue?.venueName||"—")}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Date</p><p style="font-weight:600;">${sch ? formatDateShort(sch.date) + " " + formatTime(sch.time) : "—"}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Attendee</p><p style="font-weight:600;">${escHtml(b.attendee?.fullName||"—")}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Email</p><p style="font-weight:600;">${escHtml(b.attendee?.email||"—")}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Phone</p><p style="font-weight:600;">${escHtml(b.attendee?.phone||"—")}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Ticket Type</p><p style="font-weight:600;">${escHtml(b.ticketType||"—")}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Qty</p><p style="font-weight:600;">${b.ticketQuantity}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Seats</p><p style="font-weight:600;">${(b.selectedSeats||[]).join(", ")||"—"}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Payment</p><p style="font-weight:600;">${escHtml(pay?.paymentMethod||"—")}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Discount</p><p style="font-weight:600;">${b.discountCode ? b.discountCode + " (−" + formatCurrency(b.discountAmount) + ")" : "None"}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Total Paid</p><p style="font-weight:800;color:var(--primary);font-size:1rem;">${formatCurrency(b.totalAmount)}</p></div>
      </div>
    </div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">Close</button>
     ${b.bookingStatus==="Confirmed" ? `<button class="btn btn-danger" onclick="cancelBookingPortal('${b.bookingNumber}');closeModal()">Cancel Booking</button>` : ""}`
  );
}

function cancelBookingPortal(bookingNumber) {
  const b = getBookingByNumber(bookingNumber);
  if (!b) return;
  if (b.bookingStatus === "Cancelled") { showToast("Booking already cancelled.", "warning"); return; }
  openModal("Cancel Booking", `
    <div class="alert alert-warning mb-16"><span class="alert-icon">⚠</span><span>Are you sure you want to cancel booking <strong>${escHtml(bookingNumber)}</strong>? This action cannot be undone.</span></div>
    <p style="font-size:.9rem;color:var(--muted);">Cancellation will be processed and the customer will be notified.</p>`,
    `<button class="btn btn-ghost" onclick="closeModal()">Keep Booking</button>
     <button class="btn btn-danger" onclick="confirmCancelPortal('${bookingNumber}')">Yes, Cancel</button>`
  );
}

function confirmCancelPortal(bookingNumber) {
  const b = bookings.find(b => b.bookingNumber === bookingNumber);
  if (b) {
    b.bookingStatus = "Cancelled";
    b.cancelledAt = new Date().toISOString();
    const pay = payments.find(p => p.bookingNumber === bookingNumber);
    if (pay) pay.paymentStatus = "Refunded";
    showToast(`Booking ${bookingNumber} cancelled successfully.`, "success");
  }
  closeModal();
  renderBMBookings();
}

// ══════════════════════════════════════════════════════════════
// SUPPORT AGENT
// ══════════════════════════════════════════════════════════════

function renderSADashboard() {
  const open = supportTickets.filter(t => t.status === "Open").length;
  const inProg = supportTickets.filter(t => t.status === "In Progress").length;
  const resolved = supportTickets.filter(t => t.status === "Resolved").length;
  const high = supportTickets.filter(t => t.priority === "High").length;

  document.getElementById("sa-kpi-grid").innerHTML = `
    ${kpiCard("🎫", "blue", "Total Tickets", supportTickets.length, "All time")}
    ${kpiCard("🔴", "orange", "Open", open, "Needs attention")}
    ${kpiCard("🔵", "purple", "In Progress", inProg, "Being resolved")}
    ${kpiCard("✅", "green", "Resolved", resolved, "Successfully closed")}`;

  // Priority chart
  const priorities = ["High","Medium","Low"];
  const priCounts = priorities.map(p => supportTickets.filter(t => t.priority === p).length);
  const maxP = Math.max(...priCounts, 1);
  const priColors = ["var(--danger)","var(--warning)","var(--success)"];
  document.getElementById("sa-priority-chart").innerHTML = priorities.map((p,i) => `
    <div class="chart-bar-row">
      <span class="chart-bar-label">${p} Priority</span>
      <div class="chart-bar-wrap"><div class="chart-bar-fill" style="width:${(priCounts[i]/maxP)*100}%;background:${priColors[i]};"></div></div>
      <span class="chart-bar-val">${priCounts[i]}</span>
    </div>`).join("");

  // Activity log
  document.getElementById("sa-activity-log").innerHTML = `
    <div class="timeline">
      ${supportTickets.slice(-4).reverse().map(t => `
        <div class="timeline-item">
          <div class="timeline-dot" style="background:${t.priority==="High"?"var(--danger)":t.priority==="Medium"?"var(--warning)":"var(--success)"};">
            <span style="color:#fff;font-size:.65rem;">${t.priority[0]}</span>
          </div>
          <div class="timeline-content">
            <p style="font-size:.88rem;font-weight:600;">${escHtml(t.ticketId)} — ${escHtml(t.issueType)}</p>
            <p style="font-size:.8rem;color:var(--muted);">${escHtml(t.customerName)}</p>
            <p class="timeline-time">${formatDateTime(t.createdAt)}</p>
          </div>
        </div>`).join("")}
    </div>`;
}

function renderSATickets() {
  const search = (document.getElementById("sa-search")?.value || "").toLowerCase();
  const statusF = document.getElementById("sa-status-filter")?.value || "";
  const priorityF = document.getElementById("sa-priority-filter")?.value || "";

  let list = [...supportTickets];
  if (search) list = list.filter(t =>
    t.ticketId.toLowerCase().includes(search) ||
    t.customerName.toLowerCase().includes(search) ||
    t.bookingNumber.toLowerCase().includes(search) ||
    t.issueType.toLowerCase().includes(search));
  if (statusF) list = list.filter(t => t.status === statusF);
  if (priorityF) list = list.filter(t => t.priority === priorityF);

  const tbody = document.getElementById("sa-tickets-tbody");
  tbody.innerHTML = list.map(t => `
    <tr>
      <td><code style="font-size:.78rem;">${escHtml(t.ticketId)}</code></td>
      <td>
        <p style="font-weight:600;font-size:.88rem;">${escHtml(t.customerName)}</p>
        <p style="font-size:.75rem;color:var(--muted);">${escHtml(t.customerEmail)}</p>
      </td>
      <td><code style="font-size:.75rem;">${escHtml(t.bookingNumber)}</code></td>
      <td style="font-size:.85rem;">${escHtml(t.issueType)}</td>
      <td>${priorityBadge(t.priority)}</td>
      <td>${statusBadge(t.status)}</td>
      <td style="font-size:.85rem;">${escHtml(t.assignedTo||"Unassigned")}</td>
      <td style="font-size:.78rem;color:var(--muted);">${formatDateShort(t.createdAt)}</td>
      <td>
        <div class="table-actions">
          <button class="btn btn-xs btn-outline" onclick="viewTicketDetail('${t.ticketId}')">View</button>
          ${t.status !== "Resolved" && t.status !== "Closed" ? `<button class="btn btn-xs btn-success" onclick="resolveTicket('${t.ticketId}')">Resolve</button>` : ""}
        </div>
      </td>
    </tr>`).join("") || "<tr><td colspan='9' style='text-align:center;color:var(--muted);padding:24px;'>No tickets found.</td></tr>";
}

function viewTicketDetail(ticketId) {
  const t = supportTickets.find(t => t.ticketId === ticketId);
  if (!t) return;
  const b = getBookingByNumber(t.bookingNumber);
  const ev = b ? getEventById(b.eventId) : null;
  openModal(`Support Ticket — ${t.ticketId}`, `
    <div style="display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;gap:10px;flex-wrap:wrap;">${statusBadge(t.status)} ${priorityBadge(t.priority)}</div>
      <div class="grid-2" style="gap:12px;font-size:.88rem;">
        <div><p style="color:var(--muted);font-size:.75rem;">Customer</p><p style="font-weight:600;">${escHtml(t.customerName)}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Email</p><p style="font-weight:600;">${escHtml(t.customerEmail)}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Booking #</p><p style="font-weight:600;font-family:var(--font-mono);font-size:.82rem;">${escHtml(t.bookingNumber)}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Issue Type</p><p style="font-weight:600;">${escHtml(t.issueType)}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Assigned To</p><p style="font-weight:600;">${escHtml(t.assignedTo||"Unassigned")}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Created</p><p style="font-weight:600;">${formatDateTime(t.createdAt)}</p></div>
      </div>
      <div style="background:var(--light-2);border-radius:var(--radius-sm);padding:14px;">
        <p style="font-size:.75rem;color:var(--muted);margin-bottom:6px;">Issue Description</p>
        <p style="font-size:.9rem;">${escHtml(t.description)}</p>
      </div>
      ${b ? `<div style="background:var(--primary-light);border-radius:var(--radius-sm);padding:14px;">
        <p style="font-size:.75rem;color:var(--muted);margin-bottom:4px;">Related Booking</p>
        <p style="font-weight:700;">${escHtml(ev?.eventName||"—")} · ${formatCurrency(b.totalAmount)}</p>
        <p style="font-size:.82rem;color:var(--muted);">${escHtml(b.ticketType)} × ${b.ticketQuantity} · Seats: ${(b.selectedSeats||[]).join(", ")}</p>
      </div>` : ""}
      <div>
        <label style="font-size:.82rem;font-weight:600;display:block;margin-bottom:6px;">Add Note</label>
        <textarea class="form-control" id="ticket-note" rows="3" placeholder="Add resolution notes..." style="resize:vertical;"></textarea>
      </div>
      <div>
        <label style="font-size:.82rem;font-weight:600;display:block;margin-bottom:6px;">Update Status</label>
        <select class="form-control" id="ticket-status-update">
          <option value="Open" ${t.status==="Open"?"selected":""}>Open</option>
          <option value="In Progress" ${t.status==="In Progress"?"selected":""}>In Progress</option>
          <option value="Resolved" ${t.status==="Resolved"?"selected":""}>Resolved</option>
          <option value="Closed" ${t.status==="Closed"?"selected":""}>Closed</option>
        </select>
      </div>
    </div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
     <button class="btn btn-primary" onclick="updateTicket('${ticketId}')">Save Changes</button>`
  );
}

function updateTicket(ticketId) {
  const t = supportTickets.find(t => t.ticketId === ticketId);
  if (!t) return;
  const note = document.getElementById("ticket-note")?.value;
  const newStatus = document.getElementById("ticket-status-update")?.value;
  if (newStatus) t.status = newStatus;
  if (note?.trim()) t.notes = [...(t.notes||[]), note.trim()];
  t.updatedAt = new Date().toISOString();
  showToast(`Ticket ${ticketId} updated to ${newStatus}.`, "success");
  closeModal();
  renderSATickets();
}

function resolveTicket(ticketId) {
  const t = supportTickets.find(t => t.ticketId === ticketId);
  if (t) { t.status = "Resolved"; t.updatedAt = new Date().toISOString(); }
  showToast(`Ticket ${ticketId} resolved.`, "success");
  renderSATickets();
}

function openCreateTicketModal() {
  openModal("Create Support Ticket", `
    <div style="display:flex;flex-direction:column;gap:14px;">
      <div class="modal-form-group">
        <label>Customer Name *</label>
        <input type="text" id="new-t-name" placeholder="Full name">
      </div>
      <div class="modal-form-group">
        <label>Customer Email *</label>
        <input type="email" id="new-t-email" placeholder="customer@email.com">
      </div>
      <div class="modal-form-group">
        <label>Booking Number</label>
        <input type="text" id="new-t-booking" placeholder="TKT-2026-XXXXXX">
      </div>
      <div class="modal-form-group">
        <label>Issue Type *</label>
        <select id="new-t-type">
          <option value="">Select issue type</option>
          <option>Booking Modification</option>
          <option>Payment Issue</option>
          <option>Seat Issue</option>
          <option>Cancellation Request</option>
          <option>Refund Request</option>
          <option>Event Information</option>
          <option>Other</option>
        </select>
      </div>
      <div class="modal-form-group">
        <label>Priority</label>
        <select id="new-t-priority">
          <option value="Low">Low</option>
          <option value="Medium" selected>Medium</option>
          <option value="High">High</option>
        </select>
      </div>
      <div class="modal-form-group">
        <label>Description *</label>
        <textarea id="new-t-desc" rows="3" placeholder="Describe the issue..." style="resize:vertical;"></textarea>
      </div>
    </div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
     <button class="btn btn-primary" onclick="createTicket()">Create Ticket</button>`
  );
}

function createTicket() {
  const name = document.getElementById("new-t-name")?.value?.trim();
  const email = document.getElementById("new-t-email")?.value?.trim();
  const issueType = document.getElementById("new-t-type")?.value;
  const desc = document.getElementById("new-t-desc")?.value?.trim();
  if (!name || !email || !issueType || !desc) { showToast("Please fill in all required fields.", "warning"); return; }
  const newTicket = {
    ticketId: generateId("SUP"),
    bookingNumber: document.getElementById("new-t-booking")?.value?.trim() || "N/A",
    customerName: name, customerEmail: email,
    issueType, priority: document.getElementById("new-t-priority")?.value || "Medium",
    description: desc, status: "Open",
    assignedTo: "Unassigned",
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), notes: []
  };
  supportTickets.push(newTicket);
  showToast(`Support ticket ${newTicket.ticketId} created.`, "success");
  closeModal();
  renderSATickets();
}

// ══════════════════════════════════════════════════════════════
// FINANCE MANAGER
// ══════════════════════════════════════════════════════════════

function renderFMDashboard() {
  const completed = payments.filter(p => p.paymentStatus === "Completed");
  const refunded = payments.filter(p => p.paymentStatus === "Refunded");
  const totalRevenue = completed.reduce((s, p) => s + p.amount, 0);
  const totalRefunded = refunded.reduce((s, p) => s + p.amount, 0);

  document.getElementById("fm-revenue-summary").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:20px;">
      <div>
        <p style="font-size:.8rem;opacity:.7;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">Total Revenue</p>
        <p style="font-size:2.4rem;font-weight:800;">${formatCurrency(totalRevenue)}</p>
        <p style="font-size:.82rem;opacity:.65;margin-top:4px;">${completed.length} completed transactions</p>
      </div>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:20px;">
        <div style="text-align:center;background:rgba(255,255,255,.12);border-radius:var(--radius);padding:16px 24px;">
          <p style="font-size:1.4rem;font-weight:800;">${formatCurrency(totalRefunded)}</p>
          <p style="font-size:.78rem;opacity:.7;margin-top:2px;">Total Refunded</p>
        </div>
        <div style="text-align:center;background:rgba(255,255,255,.12);border-radius:var(--radius);padding:16px 24px;">
          <p style="font-size:1.4rem;font-weight:800;">${payments.length}</p>
          <p style="font-size:.78rem;opacity:.7;margin-top:2px;">Transactions</p>
        </div>
      </div>
    </div>`;

  document.getElementById("fm-kpi-grid").innerHTML = `
    ${kpiCard("✅", "green", "Completed", completed.length, formatCurrency(totalRevenue))}
    ${kpiCard("↩", "blue", "Refunded", refunded.length, formatCurrency(totalRefunded))}
    ${kpiCard("⏳", "orange", "Pending", payments.filter(p=>p.paymentStatus==="Pending").length, "Awaiting")}
    ${kpiCard("❌", "red", "Failed", payments.filter(p=>p.paymentStatus==="Failed").length, "Failed")}`;

  // Payment methods chart
  const methods = ["Credit Card","Debit Card","PayPal","Digital Wallet"];
  const mCounts = methods.map(m => payments.filter(p => p.paymentMethod === m).length);
  const maxM = Math.max(...mCounts, 1);
  const mColors = ["var(--primary)","var(--accent)","#4338ca","var(--secondary)"];
  document.getElementById("fm-methods-chart").innerHTML = methods.map((m,i) => `
    <div class="chart-bar-row">
      <span class="chart-bar-label">${m}</span>
      <div class="chart-bar-wrap"><div class="chart-bar-fill" style="width:${(mCounts[i]/maxM)*100}%;background:${mColors[i]};"></div></div>
      <span class="chart-bar-val">${mCounts[i]}</span>
    </div>`).join("");

  // Recent transactions
  document.getElementById("fm-recent-tbody").innerHTML = payments.slice(-5).reverse().map(p => {
    const b = getBookingByNumber(p.bookingNumber);
    return `<tr>
      <td><code style="font-size:.78rem;">${escHtml(p.paymentId)}</code></td>
      <td><code style="font-size:.75rem;">${escHtml(p.bookingNumber)}</code></td>
      <td>${escHtml(p.paymentMethod)}</td>
      <td><strong>${formatCurrency(p.amount)}</strong></td>
      <td>${statusBadge(p.paymentStatus)}</td>
    </tr>`;
  }).join("") || "<tr><td colspan='5' style='text-align:center;color:var(--muted);padding:24px;'>No transactions.</td></tr>";
}

function renderFMPayments() {
  const search = (document.getElementById("fm-pay-search")?.value || "").toLowerCase();
  const statusF = document.getElementById("fm-pay-status")?.value || "";
  let list = [...payments];
  if (search) list = list.filter(p =>
    p.paymentId.toLowerCase().includes(search) ||
    p.bookingNumber.toLowerCase().includes(search) ||
    (p.transactionId||"").toLowerCase().includes(search));
  if (statusF) list = list.filter(p => p.paymentStatus === statusF);

  const tbody = document.getElementById("fm-payments-tbody");
  tbody.innerHTML = list.map(p => {
    const b = getBookingByNumber(p.bookingNumber);
    return `<tr>
      <td><code style="font-size:.78rem;">${escHtml(p.paymentId)}</code></td>
      <td><code style="font-size:.75rem;">${escHtml(p.bookingNumber)}</code></td>
      <td style="font-size:.85rem;">${escHtml(b?.attendee?.fullName||"—")}</td>
      <td>${escHtml(p.paymentMethod)}</td>
      <td><strong>${formatCurrency(p.amount)}</strong></td>
      <td>${statusBadge(p.paymentStatus)}</td>
      <td><code style="font-size:.72rem;">${escHtml(p.transactionId||"—")}</code></td>
      <td style="font-size:.78rem;color:var(--muted);">${formatDateTime(p.transactionDate)}</td>
    </tr>`;
  }).join("") || "<tr><td colspan='8' style='text-align:center;color:var(--muted);padding:24px;'>No payments found.</td></tr>";
}

function renderFMRefunds() {
  const tbody = document.getElementById("fm-refunds-tbody");
  tbody.innerHTML = refunds.map(r => `
    <tr>
      <td><code style="font-size:.78rem;">${escHtml(r.refundId)}</code></td>
      <td><code style="font-size:.75rem;">${escHtml(r.bookingNumber)}</code></td>
      <td>${formatCurrency(r.originalAmount)}</td>
      <td><strong style="color:var(--success);">${formatCurrency(r.refundAmount)}</strong></td>
      <td>${r.deductionPercentage}%</td>
      <td>${statusBadge(r.refundStatus)}</td>
      <td style="font-size:.85rem;">${escHtml(r.refundMethod)}</td>
      <td style="font-size:.78rem;color:var(--muted);">${formatDateTime(r.refundDate)}</td>
    </tr>`).join("") || "<tr><td colspan='8' style='text-align:center;color:var(--muted);padding:24px;'>No refunds found.</td></tr>";
}

function renderFMDiscounts() {
  const el = document.getElementById("fm-discounts-grid");
  el.innerHTML = discounts.map(d => {
    const usedPct = Math.round((d.usedCount / d.maxUses) * 100);
    return `
      <div class="discount-card">
        <div class="discount-card-code">${escHtml(d.discountCode)}</div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
          <span style="font-size:1.4rem;font-weight:800;color:var(--text);">${d.discountPercentage}% OFF</span>
          ${statusBadge(d.status)}
        </div>
        <p style="font-size:.82rem;color:var(--muted);margin-bottom:10px;">${escHtml(d.description)}</p>
        <div style="font-size:.78rem;color:var(--muted);display:flex;flex-direction:column;gap:3px;margin-bottom:12px;">
          <span>📅 Valid: ${escHtml(d.validFrom)} → ${escHtml(d.validTo)}</span>
          <span>💰 Min amount: ${formatCurrency(d.minAmount)}</span>
          <span>🔢 Used: ${d.usedCount} / ${d.maxUses}</span>
        </div>
        <div class="capacity-bar">
          <div class="capacity-fill" style="width:${usedPct}%;background:${usedPct>80?'var(--danger)':'var(--primary)'};"></div>
        </div>
        <p style="font-size:.72rem;color:var(--muted);margin-top:4px;">${usedPct}% usage</p>
      </div>`;
  }).join("");
}

function openAddDiscountModal() {
  openModal("Add Discount Code", `
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div class="modal-form-group"><label>Discount Code *</label><input type="text" id="new-d-code" placeholder="PROMO2026" style="text-transform:uppercase;" oninput="this.value=this.value.toUpperCase()"></div>
      <div class="modal-form-group"><label>Discount Percentage *</label><input type="number" id="new-d-pct" placeholder="20" min="1" max="100"></div>
      <div class="modal-form-group"><label>Description</label><input type="text" id="new-d-desc" placeholder="Brief description"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div class="modal-form-group"><label>Valid From *</label><input type="date" id="new-d-from"></div>
        <div class="modal-form-group"><label>Valid To *</label><input type="date" id="new-d-to"></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div class="modal-form-group"><label>Min Amount ($)</label><input type="number" id="new-d-min" placeholder="0" min="0"></div>
        <div class="modal-form-group"><label>Max Uses</label><input type="number" id="new-d-max" placeholder="100" min="1"></div>
      </div>
    </div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
     <button class="btn btn-primary" onclick="addDiscount()">Add Code</button>`
  );
}

function addDiscount() {
  const code = document.getElementById("new-d-code")?.value?.trim();
  const pct = parseInt(document.getElementById("new-d-pct")?.value);
  const from = document.getElementById("new-d-from")?.value;
  const to = document.getElementById("new-d-to")?.value;
  if (!code || !pct || !from || !to) { showToast("Please fill required fields.", "warning"); return; }
  if (discounts.find(d => d.discountCode === code)) { showToast("Discount code already exists.", "error"); return; }
  discounts.push({
    discountId: generateId("D"),
    discountCode: code,
    discountPercentage: pct,
    description: document.getElementById("new-d-desc")?.value || "",
    validFrom: from, validTo: to,
    minAmount: parseFloat(document.getElementById("new-d-min")?.value) || 0,
    maxUses: parseInt(document.getElementById("new-d-max")?.value) || 100,
    usedCount: 0, status: "Active"
  });
  showToast(`Discount code ${code} added.`, "success");
  closeModal();
  renderFMDiscounts();
}

// ══════════════════════════════════════════════════════════════
// EVENT MANAGER
// ══════════════════════════════════════════════════════════════

function renderEMDashboard() {
  const active = events.filter(e => e.status === "Active").length;
  const totalVenues = venues.length;
  const totalSchedules = schedules.length;
  const avgRating = (events.reduce((s,e) => s+e.rating, 0) / events.length).toFixed(1);

  document.getElementById("em-kpi-grid").innerHTML = `
    ${kpiCard("🎪", "purple", "Total Events", events.length, `${active} active`)}
    ${kpiCard("🏛", "blue", "Venues", totalVenues, "Registered")}
    ${kpiCard("📅", "orange", "Schedules", totalSchedules, "Upcoming")}
    ${kpiCard("⭐", "green", "Avg Rating", avgRating, "Customer rating")}`;

  // Upcoming events
  const upcoming = [...events].sort((a,b) => {
    const sa = getSchedulesByEvent(a.eventId)[0];
    const sb = getSchedulesByEvent(b.eventId)[0];
    return (sa?.date||"").localeCompare(sb?.date||"");
  }).slice(0, 5);

  document.getElementById("em-upcoming").innerHTML = `
    <div style="display:flex;flex-direction:column;gap:12px;">
      ${upcoming.map(ev => {
        const s = getSchedulesByEvent(ev.eventId)[0];
        const v = getVenueById(ev.venueId);
        return `<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border);">
          <div style="width:40px;height:40px;border-radius:var(--radius-sm);background:var(--primary-light);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0;">
            ${{movie:"🎬",concert:"🎵",sports:"🏆",cultural:"🎭"}[ev.category]||"🎟"}
          </div>
          <div style="flex:1;min-width:0;">
            <p style="font-weight:700;font-size:.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(ev.eventName)}</p>
            <p style="font-size:.75rem;color:var(--muted);">${s ? formatDateShort(s.date) : "TBA"} · ${escHtml(v?.city||"")}</p>
          </div>
          ${statusBadge(ev.status)}
        </div>`;
      }).join("")}
    </div>`;

  // Category chart
  const cats = ["Movie","Concert","Sports","Cultural"];
  const catCounts = cats.map(c => events.filter(e => e.eventType === c).length);
  const maxC = Math.max(...catCounts, 1);
  const catColors = ["#ef4444","#9333ea","#22c55e","#f59e0b"];
  document.getElementById("em-category-chart").innerHTML = cats.map((c,i) => `
    <div class="chart-bar-row">
      <span class="chart-bar-label">${c}</span>
      <div class="chart-bar-wrap"><div class="chart-bar-fill" style="width:${(catCounts[i]/maxC)*100}%;background:${catColors[i]};"></div></div>
      <span class="chart-bar-val">${catCounts[i]}</span>
    </div>`).join("");
}

function renderEMEvents() {
  const tbody = document.getElementById("em-events-tbody");
  tbody.innerHTML = events.map(ev => {
    const venue = getVenueById(ev.venueId);
    const schCount = getSchedulesByEvent(ev.eventId).length;
    const ttCount = getTicketTypesByEvent(ev.eventId).length;
    return `<tr>
      <td><code style="font-size:.78rem;">${escHtml(ev.eventId)}</code></td>
      <td style="font-weight:600;">${escHtml(ev.eventName)}</td>
      <td>${categoryBadge(ev.eventType)}</td>
      <td style="font-size:.85rem;">${escHtml(venue?.venueName||"—")}</td>
      <td style="text-align:center;">${schCount}</td>
      <td style="text-align:center;">${ttCount}</td>
      <td>${statusBadge(ev.status)}</td>
      <td>
        <div class="table-actions">
          <button class="btn btn-xs btn-outline" onclick="viewEventDetail('${ev.eventId}')">View</button>
          <button class="btn btn-xs btn-ghost" onclick="toggleEventStatus('${ev.eventId}')">Toggle Status</button>
        </div>
      </td>
    </tr>`;
  }).join("");
}

function viewEventDetail(eventId) {
  const ev = getEventById(eventId);
  if (!ev) return;
  const venue = getVenueById(ev.venueId);
  const scheds = getSchedulesByEvent(eventId);
  const types = getTicketTypesByEvent(eventId);
  openModal(ev.eventName, `
    <div style="display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;gap:8px;flex-wrap:wrap;">${categoryBadge(ev.eventType)} ${statusBadge(ev.status)}</div>
      <p style="font-size:.88rem;color:var(--muted);">${escHtml(ev.description)}</p>
      <div class="grid-2" style="gap:12px;font-size:.88rem;">
        <div><p style="color:var(--muted);font-size:.75rem;">Venue</p><p style="font-weight:600;">${escHtml(venue?.venueName||"—")}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Duration</p><p style="font-weight:600;">${escHtml(ev.duration)}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Language</p><p style="font-weight:600;">${escHtml(ev.language)}</p></div>
        <div><p style="color:var(--muted);font-size:.75rem;">Rating</p><p style="font-weight:600;">${ev.rating} ★</p></div>
      </div>
      <div>
        <p style="font-size:.82rem;font-weight:700;margin-bottom:8px;">Schedules (${scheds.length})</p>
        ${scheds.map(s => `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border);font-size:.82rem;">
          <span>${formatDateShort(s.date)} ${formatTime(s.time)}</span>
          <span style="color:${s.availableSeats<50?'var(--danger)':'var(--success)'};">${s.availableSeats} seats left</span>
        </div>`).join("")}
      </div>
      <div>
        <p style="font-size:.82rem;font-weight:700;margin-bottom:8px;">Ticket Types (${types.length})</p>
        ${types.map(t => `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border);font-size:.82rem;">
          <span><strong>${escHtml(t.ticketType)}</strong> · ${t.availability}/${t.quantity} available</span>
          <span style="font-weight:700;color:var(--primary);">${formatCurrency(t.ticketPrice)}</span>
        </div>`).join("")}
      </div>
    </div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">Close</button>`
  );
}

function toggleEventStatus(eventId) {
  const ev = events.find(e => e.eventId === eventId);
  if (ev) {
    ev.status = ev.status === "Active" ? "Inactive" : "Active";
    showToast(`Event status changed to ${ev.status}.`, "info");
    renderEMEvents();
  }
}

function renderEMVenues() {
  const el = document.getElementById("em-venues-grid");
  el.innerHTML = venues.map(v => {
    const vEvents = events.filter(e => e.venueId === v.venueId).length;
    const usedPct = Math.min(Math.round((vEvents/8)*100), 100);
    return `
      <div class="venue-card">
        <div style="display:flex;align-items:flex-start;gap:12px;">
          <div style="font-size:2rem;">🏛</div>
          <div style="flex:1;">
            <p style="font-weight:700;font-size:.95rem;">${escHtml(v.venueName)}</p>
            <p style="font-size:.78rem;color:var(--muted);">📍 ${escHtml(v.city)}</p>
          </div>
        </div>
        <p style="font-size:.82rem;color:var(--muted);">${escHtml(v.location)}</p>
        <div style="display:flex;justify-content:space-between;font-size:.82rem;margin-top:4px;">
          <span>Capacity: <strong>${v.totalCapacity.toLocaleString()}</strong></span>
          <span>Events: <strong>${vEvents}</strong></span>
        </div>
        <div class="capacity-bar">
          <div class="capacity-fill" style="width:${usedPct}%;"></div>
        </div>
      </div>`;
  }).join("");
}

function renderEMSchedules() {
  // Populate event filter
  const select = document.getElementById("em-sched-event");
  if (select && select.options.length <= 1) {
    events.forEach(ev => {
      const opt = document.createElement("option");
      opt.value = ev.eventId;
      opt.textContent = ev.eventName;
      select.appendChild(opt);
    });
  }
  const filterEventId = select?.value || "";
  let list = [...schedules];
  if (filterEventId) list = list.filter(s => s.eventId === filterEventId);

  const tbody = document.getElementById("em-schedules-tbody");
  tbody.innerHTML = list.map(s => {
    const ev = getEventById(s.eventId);
    return `<tr>
      <td><code style="font-size:.78rem;">${escHtml(s.scheduleId)}</code></td>
      <td style="font-size:.85rem;">${escHtml(ev?.eventName||"—")}</td>
      <td style="font-weight:600;">${formatDate(s.date)}</td>
      <td>${formatTime(s.time)}</td>
      <td style="color:${s.availableSeats<50?'var(--danger)':'var(--success)'};font-weight:600;">${s.availableSeats}</td>
      <td>
        <div class="table-actions">
          <button class="btn btn-xs btn-ghost" onclick="editSchedule('${s.scheduleId}')">Edit</button>
        </div>
      </td>
    </tr>`;
  }).join("") || "<tr><td colspan='6' style='text-align:center;color:var(--muted);padding:24px;'>No schedules found.</td></tr>";
}

function editSchedule(schId) {
  const s = schedules.find(s => s.scheduleId === schId);
  if (!s) return;
  const ev = getEventById(s.eventId);
  openModal("Edit Schedule", `
    <div style="display:flex;flex-direction:column;gap:12px;">
      <p style="font-size:.9rem;font-weight:600;">${escHtml(ev?.eventName||"")}</p>
      <div class="modal-form-group"><label>Date</label><input type="date" id="edit-s-date" value="${s.date}"></div>
      <div class="modal-form-group"><label>Time</label><input type="time" id="edit-s-time" value="${s.time}"></div>
      <div class="modal-form-group"><label>Available Seats</label><input type="number" id="edit-s-seats" value="${s.availableSeats}" min="0"></div>
    </div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
     <button class="btn btn-primary" onclick="saveSchedule('${schId}')">Save</button>`
  );
}

function saveSchedule(schId) {
  const s = schedules.find(s => s.scheduleId === schId);
  if (!s) return;
  s.date = document.getElementById("edit-s-date")?.value || s.date;
  s.time = document.getElementById("edit-s-time")?.value || s.time;
  s.availableSeats = parseInt(document.getElementById("edit-s-seats")?.value) || s.availableSeats;
  showToast("Schedule updated.", "success");
  closeModal();
  renderEMSchedules();
}

function openAddScheduleModal() {
  openModal("Add Schedule", `
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div class="modal-form-group">
        <label>Event *</label>
        <select id="new-s-event">
          <option value="">Select event</option>
          ${events.map(e => `<option value="${e.eventId}">${escHtml(e.eventName)}</option>`).join("")}
        </select>
      </div>
      <div class="modal-form-group"><label>Date *</label><input type="date" id="new-s-date"></div>
      <div class="modal-form-group"><label>Time *</label><input type="time" id="new-s-time"></div>
      <div class="modal-form-group"><label>Available Seats *</label><input type="number" id="new-s-seats" placeholder="200" min="1"></div>
    </div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
     <button class="btn btn-primary" onclick="addSchedule()">Add</button>`
  );
}

function addSchedule() {
  const eventId = document.getElementById("new-s-event")?.value;
  const date = document.getElementById("new-s-date")?.value;
  const time = document.getElementById("new-s-time")?.value;
  const seats = parseInt(document.getElementById("new-s-seats")?.value);
  if (!eventId || !date || !time || !seats) { showToast("Please fill in all fields.", "warning"); return; }
  schedules.push({ scheduleId: generateId("SCH"), eventId, date, time, availableSeats: seats });
  showToast("Schedule added.", "success");
  closeModal();
  renderEMSchedules();
}

function openAddEventModal() {
  openModal("Add New Event", `
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div class="modal-form-group"><label>Event Name *</label><input type="text" id="new-ev-name" placeholder="Event title"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div class="modal-form-group">
          <label>Type *</label>
          <select id="new-ev-type">
            <option value="Movie">Movie</option>
            <option value="Concert">Concert</option>
            <option value="Sports">Sports</option>
            <option value="Cultural">Cultural</option>
          </select>
        </div>
        <div class="modal-form-group">
          <label>Venue *</label>
          <select id="new-ev-venue">
            ${venues.map(v => `<option value="${v.venueId}">${escHtml(v.venueName)}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="modal-form-group"><label>Description</label><textarea id="new-ev-desc" rows="3" style="resize:vertical;" placeholder="Event description..."></textarea></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div class="modal-form-group"><label>Duration</label><input type="text" id="new-ev-dur" placeholder="120 min"></div>
        <div class="modal-form-group"><label>Language</label><input type="text" id="new-ev-lang" placeholder="English"></div>
      </div>
    </div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
     <button class="btn btn-primary" onclick="addEvent()">Add Event</button>`
  );
}

function addEvent() {
  const name = document.getElementById("new-ev-name")?.value?.trim();
  const type = document.getElementById("new-ev-type")?.value;
  const venue = document.getElementById("new-ev-venue")?.value;
  if (!name || !type || !venue) { showToast("Please fill required fields.", "warning"); return; }
  const catMap = { Movie:"movie", Concert:"concert", Sports:"sports", Cultural:"cultural" };
  const newEvent = {
    eventId: generateId("E"),
    eventName: name, eventType: type, venueId: venue,
    category: catMap[type] || "movie",
    description: document.getElementById("new-ev-desc")?.value || "",
    duration: document.getElementById("new-ev-dur")?.value || "TBD",
    language: document.getElementById("new-ev-lang")?.value || "English",
    ageRating: "All Ages", status: "Active", featured: false, rating: 4.0, tags: []
  };
  events.push(newEvent);
  ticketTypes[newEvent.eventId] = [];
  showToast(`Event "${name}" added.`, "success");
  closeModal();
  renderEMEvents();
}

function openAddVenueModal() {
  openModal("Add New Venue", `
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div class="modal-form-group"><label>Venue Name *</label><input type="text" id="new-v-name" placeholder="Arena name"></div>
      <div class="modal-form-group"><label>City *</label><input type="text" id="new-v-city" placeholder="New York"></div>
      <div class="modal-form-group"><label>Full Address</label><input type="text" id="new-v-addr" placeholder="123 Main Street, New York, NY"></div>
      <div class="modal-form-group"><label>Total Capacity *</label><input type="number" id="new-v-cap" placeholder="5000" min="1"></div>
    </div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
     <button class="btn btn-primary" onclick="addVenue()">Add Venue</button>`
  );
}

function addVenue() {
  const name = document.getElementById("new-v-name")?.value?.trim();
  const city = document.getElementById("new-v-city")?.value?.trim();
  const cap = parseInt(document.getElementById("new-v-cap")?.value);
  if (!name || !city || !cap) { showToast("Please fill required fields.", "warning"); return; }
  venues.push({
    venueId: generateId("V"),
    venueName: name, city,
    location: document.getElementById("new-v-addr")?.value || city,
    totalCapacity: cap
  });
  showToast(`Venue "${name}" added.`, "success");
  closeModal();
  renderEMVenues();
}

// ── Shared KPI card builder ───────────────────────────────────
function kpiCard(icon, colorClass, label, value, sub) {
  return `
    <div class="stat-card">
      <div class="stat-icon ${colorClass}">${icon}</div>
      <div>
        <div class="stat-value">${escHtml(String(value))}</div>
        <div class="stat-label">${escHtml(label)}</div>
        <div class="stat-change">${escHtml(String(sub))}</div>
      </div>
    </div>`;
}

// ── Init ──────────────────────────────────────────────────────
updateNotifBell();
