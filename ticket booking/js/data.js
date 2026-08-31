// ============================================================
// DATA MODELS & MOCK DATA — Online Ticket Booking Application
// ============================================================

// ── Venues ───────────────────────────────────────────────────
const venues = [
  { venueId: "V001", venueName: "Grand Arena", location: "123 Main Street, New York, NY 10001", city: "New York", totalCapacity: 5000 },
  { venueId: "V002", venueName: "City Concert Hall", location: "456 Music Ave, Los Angeles, CA 90001", city: "Los Angeles", totalCapacity: 3000 },
  { venueId: "V003", venueName: "Metro Sports Complex", location: "789 Stadium Blvd, Chicago, IL 60601", city: "Chicago", totalCapacity: 8000 },
  { venueId: "V004", venueName: "Cultural Arts Center", location: "321 Culture Lane, Houston, TX 77001", city: "Houston", totalCapacity: 2000 },
  { venueId: "V005", venueName: "Sunset Amphitheater", location: "654 Sunset Blvd, Miami, FL 33101", city: "Miami", totalCapacity: 6000 },
  { venueId: "V006", venueName: "Downtown Cinema Plex", location: "987 Film Street, Seattle, WA 98101", city: "Seattle", totalCapacity: 1200 }
];

// ── Schedules ─────────────────────────────────────────────────
const schedules = [
  { scheduleId: "SCH001", eventId: "E001", date: "2026-09-15", time: "19:00", availableSeats: 250 },
  { scheduleId: "SCH002", eventId: "E001", date: "2026-09-16", time: "19:00", availableSeats: 180 },
  { scheduleId: "SCH003", eventId: "E001", date: "2026-09-17", time: "15:00", availableSeats: 300 },
  { scheduleId: "SCH004", eventId: "E002", date: "2026-09-20", time: "20:00", availableSeats: 150 },
  { scheduleId: "SCH005", eventId: "E002", date: "2026-09-21", time: "20:00", availableSeats: 200 },
  { scheduleId: "SCH006", eventId: "E003", date: "2026-10-05", time: "18:30", availableSeats: 500 },
  { scheduleId: "SCH007", eventId: "E003", date: "2026-10-06", time: "18:30", availableSeats: 480 },
  { scheduleId: "SCH008", eventId: "E004", date: "2026-09-25", time: "21:00", availableSeats: 80 },
  { scheduleId: "SCH009", eventId: "E004", date: "2026-09-26", time: "21:00", availableSeats: 120 },
  { scheduleId: "SCH010", eventId: "E005", date: "2026-10-10", time: "14:00", availableSeats: 350 },
  { scheduleId: "SCH011", eventId: "E005", date: "2026-10-11", time: "14:00", availableSeats: 400 },
  { scheduleId: "SCH012", eventId: "E006", date: "2026-09-30", time: "11:00", availableSeats: 600 },
  { scheduleId: "SCH013", eventId: "E006", date: "2026-09-30", time: "14:00", availableSeats: 550 },
  { scheduleId: "SCH014", eventId: "E006", date: "2026-09-30", time: "17:00", availableSeats: 580 },
  { scheduleId: "SCH015", eventId: "E007", date: "2026-10-15", time: "19:30", availableSeats: 220 },
  { scheduleId: "SCH016", eventId: "E008", date: "2026-11-01", time: "20:00", availableSeats: 900 }
];

// ── Events ────────────────────────────────────────────────────
const events = [
  {
    eventId: "E001", eventName: "Avengers: Secret Wars",
    eventType: "Movie", venueId: "V006", category: "movie",
    description: "A special premiere screening of the most anticipated Marvel film with cast Q&A. Experience the magic on the big screen with full Dolby Atmos surround sound and exclusive behind-the-scenes footage.",
    status: "Active", featured: true, rating: 4.8, duration: "182 min",
    language: "English", ageRating: "PG-13",
    tags: ["Marvel", "Action", "Sci-Fi"]
  },
  {
    eventId: "E002", eventName: "Taylor Swift: Eras World Tour",
    eventType: "Concert", venueId: "V001", category: "concert",
    description: "The most-anticipated concert tour of the decade. Experience all Taylor Swift eras live on stage with stunning visuals, pyrotechnics, and full-band performances across 3 unforgettable hours.",
    status: "Active", featured: true, rating: 4.9, duration: "180 min",
    language: "English", ageRating: "All Ages",
    tags: ["Pop", "Live Music", "World Tour"]
  },
  {
    eventId: "E003", eventName: "NBA Finals 2026",
    eventType: "Sports", venueId: "V003", category: "sports",
    description: "The pinnacle of basketball excellence. Watch the best teams in the NBA battle it out for the championship title in an electrifying finale packed with unforgettable moments.",
    status: "Active", featured: true, rating: 4.7, duration: "150 min",
    language: "English", ageRating: "All Ages",
    tags: ["Basketball", "NBA", "Championship"]
  },
  {
    eventId: "E004", eventName: "Bolshoi Ballet: Swan Lake",
    eventType: "Cultural", venueId: "V004", category: "cultural",
    description: "The world-renowned Bolshoi Ballet brings Swan Lake to life with breathtaking performances by principal dancers. A timeless classic enchanting audiences for over 150 years.",
    status: "Active", featured: true, rating: 4.9, duration: "140 min",
    language: "No Language", ageRating: "All Ages",
    tags: ["Ballet", "Classical", "Dance"]
  },
  {
    eventId: "E005", eventName: "Beyonce: Renaissance Tour",
    eventType: "Concert", venueId: "V005", category: "concert",
    description: "Beyonce returns with her spectacular Renaissance World Tour. Prepare for an immersive audio-visual experience with stunning choreography, elaborate stage design, and all your favorite hits.",
    status: "Active", featured: true, rating: 4.9, duration: "165 min",
    language: "English", ageRating: "All Ages",
    tags: ["R&B", "Pop", "Live Music"]
  },
  {
    eventId: "E006", eventName: "Dune: Part Three",
    eventType: "Movie", venueId: "V006", category: "movie",
    description: "The epic conclusion to Denis Villeneuve's Dune trilogy. Paul Atreides faces his ultimate destiny in this visually stunning science fiction masterpiece. Multiple daily screenings.",
    status: "Active", featured: false, rating: 4.6, duration: "156 min",
    language: "English", ageRating: "PG-13",
    tags: ["Sci-Fi", "Epic", "Drama"]
  },
  {
    eventId: "E007", eventName: "International Jazz Festival",
    eventType: "Concert", venueId: "V002", category: "concert",
    description: "An evening of world-class jazz featuring Grammy-winning artists from around the globe. Enjoy smooth melodies, improvised solos, and the magic of live jazz in an intimate concert hall.",
    status: "Active", featured: false, rating: 4.7, duration: "210 min",
    language: "Instrumental", ageRating: "All Ages",
    tags: ["Jazz", "Festival", "Live Music"]
  },
  {
    eventId: "E008", eventName: "FIFA World Cup Qualifier",
    eventType: "Sports", venueId: "V003", category: "sports",
    description: "High-stakes qualification match featuring top national teams competing for a spot in the FIFA World Cup. Experience the passion, intensity, and global unity of the beautiful game.",
    status: "Active", featured: true, rating: 4.8, duration: "120 min",
    language: "No Language", ageRating: "All Ages",
    tags: ["Football", "FIFA", "World Cup"]
  }
];

// ── Ticket Types per Event ────────────────────────────────────
const ticketTypes = {
  "E001": [
    { typeId: "TT001", ticketType: "Standard", ticketPrice: 25.00, quantity: 200, availability: 180 },
    { typeId: "TT002", ticketType: "Premium", ticketPrice: 50.00, quantity: 80, availability: 50 },
    { typeId: "TT003", ticketType: "VIP", ticketPrice: 120.00, quantity: 20, availability: 15 }
  ],
  "E002": [
    { typeId: "TT004", ticketType: "General Admission", ticketPrice: 85.00, quantity: 300, availability: 220 },
    { typeId: "TT005", ticketType: "Floor Standing", ticketPrice: 150.00, quantity: 100, availability: 60 },
    { typeId: "TT006", ticketType: "VIP Package", ticketPrice: 350.00, quantity: 50, availability: 20 }
  ],
  "E003": [
    { typeId: "TT007", ticketType: "Upper Deck", ticketPrice: 45.00, quantity: 500, availability: 380 },
    { typeId: "TT008", ticketType: "Lower Bowl", ticketPrice: 95.00, quantity: 250, availability: 180 },
    { typeId: "TT009", ticketType: "Courtside", ticketPrice: 250.00, quantity: 50, availability: 20 }
  ],
  "E004": [
    { typeId: "TT010", ticketType: "Balcony", ticketPrice: 60.00, quantity: 80, availability: 60 },
    { typeId: "TT011", ticketType: "Stalls", ticketPrice: 100.00, quantity: 60, availability: 40 },
    { typeId: "TT012", ticketType: "Royal Circle", ticketPrice: 180.00, quantity: 20, availability: 12 }
  ],
  "E005": [
    { typeId: "TT013", ticketType: "General Admission", ticketPrice: 95.00, quantity: 400, availability: 280 },
    { typeId: "TT014", ticketType: "Pit", ticketPrice: 175.00, quantity: 100, availability: 45 },
    { typeId: "TT015", ticketType: "VIP Lounge", ticketPrice: 450.00, quantity: 30, availability: 10 }
  ],
  "E006": [
    { typeId: "TT016", ticketType: "Standard", ticketPrice: 18.00, quantity: 400, availability: 320 },
    { typeId: "TT017", ticketType: "Premium IMAX", ticketPrice: 35.00, quantity: 150, availability: 110 },
    { typeId: "TT018", ticketType: "4DX Experience", ticketPrice: 55.00, quantity: 80, availability: 60 }
  ],
  "E007": [
    { typeId: "TT019", ticketType: "General", ticketPrice: 55.00, quantity: 200, availability: 160 },
    { typeId: "TT020", ticketType: "Reserved", ticketPrice: 85.00, quantity: 80, availability: 55 },
    { typeId: "TT021", ticketType: "VIP Table", ticketPrice: 200.00, quantity: 20, availability: 12 }
  ],
  "E008": [
    { typeId: "TT022", ticketType: "Terrace", ticketPrice: 40.00, quantity: 600, availability: 480 },
    { typeId: "TT023", ticketType: "Main Stand", ticketPrice: 80.00, quantity: 250, availability: 180 },
    { typeId: "TT024", ticketType: "Executive Box", ticketPrice: 300.00, quantity: 40, availability: 25 }
  ]
};

// ── Discounts ─────────────────────────────────────────────────
const discounts = [
  { discountId: "D001", discountCode: "WELCOME20", discountPercentage: 20, description: "Welcome discount for new customers", validFrom: "2026-01-01", validTo: "2026-12-31", minAmount: 50, maxUses: 1000, usedCount: 234, status: "Active" },
  { discountId: "D002", discountCode: "SUMMER15", discountPercentage: 15, description: "Summer season special offer", validFrom: "2026-06-01", validTo: "2026-12-31", minAmount: 30, maxUses: 500, usedCount: 412, status: "Active" },
  { discountId: "D003", discountCode: "VIP30", discountPercentage: 30, description: "VIP member exclusive discount", validFrom: "2026-01-01", validTo: "2026-12-31", minAmount: 100, maxUses: 200, usedCount: 45, status: "Active" },
  { discountId: "D004", discountCode: "STUDENT10", discountPercentage: 10, description: "Student discount with valid ID", validFrom: "2026-01-01", validTo: "2026-12-31", minAmount: 20, maxUses: 2000, usedCount: 876, status: "Active" },
  { discountId: "D005", discountCode: "EXPIRED50", discountPercentage: 50, description: "Expired promotional code", validFrom: "2025-01-01", validTo: "2025-12-31", minAmount: 0, maxUses: 100, usedCount: 100, status: "Expired" }
];

// ── Existing Bookings ─────────────────────────────────────────
let bookings = [
  {
    bookingId: "BK001", bookingNumber: "TKT-2026-001234",
    eventId: "E002", scheduleId: "SCH004",
    attendee: { fullName: "John Smith", email: "john.smith@email.com", phone: "+1-555-0101" },
    selectedSeats: ["A1", "A2"], ticketType: "Floor Standing",
    ticketQuantity: 2, unitPrice: 150.00, subtotal: 300.00,
    discountCode: "SUMMER15", discountAmount: 45.00, taxAmount: 22.95,
    totalAmount: 277.95, bookingStatus: "Confirmed",
    paymentId: "PAY001", createdAt: "2026-08-15T10:30:00Z"
  },
  {
    bookingId: "BK002", bookingNumber: "TKT-2026-001235",
    eventId: "E003", scheduleId: "SCH006",
    attendee: { fullName: "Sarah Johnson", email: "sarah.j@email.com", phone: "+1-555-0102" },
    selectedSeats: ["C5", "C6", "C7"], ticketType: "Lower Bowl",
    ticketQuantity: 3, unitPrice: 95.00, subtotal: 285.00,
    discountCode: null, discountAmount: 0, taxAmount: 22.80,
    totalAmount: 307.80, bookingStatus: "Confirmed",
    paymentId: "PAY002", createdAt: "2026-08-20T14:15:00Z"
  },
  {
    bookingId: "BK003", bookingNumber: "TKT-2026-001236",
    eventId: "E001", scheduleId: "SCH001",
    attendee: { fullName: "Mike Davis", email: "mike.d@email.com", phone: "+1-555-0103" },
    selectedSeats: ["B3", "B4"], ticketType: "Premium",
    ticketQuantity: 2, unitPrice: 50.00, subtotal: 100.00,
    discountCode: "WELCOME20", discountAmount: 20.00, taxAmount: 6.40,
    totalAmount: 86.40, bookingStatus: "Cancelled",
    paymentId: "PAY003", createdAt: "2026-08-10T09:00:00Z",
    cancelledAt: "2026-08-12T11:00:00Z", refundId: "REF001"
  },
  {
    bookingId: "BK004", bookingNumber: "TKT-2026-001237",
    eventId: "E005", scheduleId: "SCH010",
    attendee: { fullName: "Emily Chen", email: "emily.chen@email.com", phone: "+1-555-0104" },
    selectedSeats: ["D1", "D2"], ticketType: "Pit",
    ticketQuantity: 2, unitPrice: 175.00, subtotal: 350.00,
    discountCode: "VIP30", discountAmount: 105.00, taxAmount: 19.60,
    totalAmount: 264.60, bookingStatus: "Confirmed",
    paymentId: "PAY004", createdAt: "2026-08-25T16:45:00Z"
  }
];

// ── Payments ──────────────────────────────────────────────────
let payments = [
  { paymentId: "PAY001", bookingNumber: "TKT-2026-001234", paymentMethod: "Credit Card", amount: 277.95, paymentStatus: "Completed", transactionDate: "2026-08-15T10:32:00Z", transactionId: "TXN-8A9B2C", cardLast4: "4242" },
  { paymentId: "PAY002", bookingNumber: "TKT-2026-001235", paymentMethod: "PayPal", amount: 307.80, paymentStatus: "Completed", transactionDate: "2026-08-20T14:17:00Z", transactionId: "TXN-3D4E5F", cardLast4: null },
  { paymentId: "PAY003", bookingNumber: "TKT-2026-001236", paymentMethod: "Credit Card", amount: 86.40, paymentStatus: "Refunded", transactionDate: "2026-08-10T09:02:00Z", transactionId: "TXN-6G7H8I", cardLast4: "1234" },
  { paymentId: "PAY004", bookingNumber: "TKT-2026-001237", paymentMethod: "Debit Card", amount: 264.60, paymentStatus: "Completed", transactionDate: "2026-08-25T16:47:00Z", transactionId: "TXN-9J0K1L", cardLast4: "5678" }
];

// ── Refunds ───────────────────────────────────────────────────
let refunds = [
  { refundId: "REF001", bookingNumber: "TKT-2026-001236", originalAmount: 86.40, refundAmount: 77.76, deductionPercentage: 10, refundStatus: "Completed", refundDate: "2026-08-13T10:00:00Z", refundMethod: "Original Payment Method", reason: "Customer requested cancellation" }
];

// ── Support Tickets ───────────────────────────────────────────
let supportTickets = [
  { ticketId: "SUP001", bookingNumber: "TKT-2026-001234", customerName: "John Smith", customerEmail: "john.smith@email.com", issueType: "Booking Modification", description: "I need to change the seat selection for my booking.", status: "Open", priority: "Medium", assignedTo: "Agent Sarah", createdAt: "2026-08-16T09:00:00Z", updatedAt: "2026-08-16T09:00:00Z", notes: [] },
  { ticketId: "SUP002", bookingNumber: "TKT-2026-001235", customerName: "Sarah Johnson", customerEmail: "sarah.j@email.com", issueType: "Payment Issue", description: "My payment was charged twice for this booking.", status: "In Progress", priority: "High", assignedTo: "Agent Mike", createdAt: "2026-08-21T11:30:00Z", updatedAt: "2026-08-22T10:00:00Z", notes: ["Investigating with payment gateway."] }
];

// ── App State ─────────────────────────────────────────────────
const AppState = {
  currentBooking: {
    event: null, schedule: null, ticketType: null,
    ticketQuantity: 1, selectedSeats: [], attendee: null,
    discount: null, subtotal: 0, discountAmount: 0,
    taxAmount: 0, totalAmount: 0
  },
  currentRole: "customer",
  toastQueue: []
};

// ── Seat Map Generator ────────────────────────────────────────
function generateSeatMap(rows, seatsPerRow, bookedSeats = []) {
  const seatMap = [];
  const rowLabels = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let s = 1; s <= seatsPerRow; s++) {
      const seatId = `${rowLabels[r]}${s}`;
      row.push({
        seatId,
        row: rowLabels[r],
        number: s,
        status: bookedSeats.includes(seatId) ? "booked" : "available",
        type: r < 2 ? "vip" : r < 5 ? "premium" : "standard"
      });
    }
    seatMap.push(row);
  }
  return seatMap;
}

// ── Pre-booked seats per event schedule ──────────────────────
const preBookedSeats = {
  "SCH001": ["A1","A2","A3","B1","B2","C3","C4","D5","E2","E3","F1"],
  "SCH002": ["A4","A5","B3","B4","C1","C2","D3","E5","F4"],
  "SCH003": ["A1","B5","C2","D4","E1"],
  "SCH004": ["A1","A2","A3","A4","B1","B2","C1","C2","D1","E1","E2"],
  "SCH005": ["A1","B3","C5","D2","E4","F1","F2"],
  "SCH006": ["A1","A2","A3","A4","A5","B1","B2","B3","C1","C2","D1","D2","E3","E4","F5"],
  "SCH007": ["A2","B4","C3","D5","E1","F2","F3"],
  "SCH008": ["A1","A2","B1","B2","C1","D3"],
  "SCH009": ["A3","B5","C2","D4","E1"],
  "SCH010": ["A1","A2","A3","B1","B2","B3","C1","C2","D4","D5"],
  "SCH011": ["A4","B5","C3","D1","E2"],
  "SCH012": ["A1","B2","C3","D4","E5"],
  "SCH013": ["A2","B3","C4","D5","E1"],
  "SCH014": ["A3","B4","C5","D1","E2"],
  "SCH015": ["A1","A2","B3","C4","D5"],
  "SCH016": ["A1","A2","A3","A4","A5","B1","B2","B3","B4","C1","C2","C3","D4","D5","E1"]
};

// ── Helpers ───────────────────────────────────────────────────
function getEventById(id) { return events.find(e => e.eventId === id); }
function getVenueById(id) { return venues.find(v => v.venueId === id); }
function getSchedulesByEvent(eventId) { return schedules.filter(s => s.eventId === eventId); }
function getScheduleById(id) { return schedules.find(s => s.scheduleId === id); }
function getTicketTypesByEvent(eventId) { return ticketTypes[eventId] || []; }
function getBookingByNumber(number) { return bookings.find(b => b.bookingNumber === number); }
function getPaymentByBooking(number) { return payments.find(p => p.bookingNumber === number); }

function validateDiscount(code, amount) {
  const discount = discounts.find(d => d.discountCode.toUpperCase() === code.toUpperCase());
  if (!discount) return { valid: false, message: "Invalid discount code." };
  if (discount.status !== "Active") return { valid: false, message: "This discount code has expired." };
  const today = "2026-08-31";
  if (today < discount.validFrom || today > discount.validTo)
    return { valid: false, message: "This code is not valid for today's date." };
  if (amount < discount.minAmount)
    return { valid: false, message: `Minimum order of $${discount.minAmount} required for this code.` };
  if (discount.usedCount >= discount.maxUses)
    return { valid: false, message: "This code has reached its usage limit." };
  return { valid: true, discount };
}

function isCancellationEligible(booking) {
  if (booking.bookingStatus === "Cancelled") return { eligible: false, reason: "Already cancelled." };
  const schedule = getScheduleById(booking.scheduleId);
  if (!schedule) return { eligible: false, reason: "Schedule not found." };
  const eventDate = new Date(schedule.date);
  const today = new Date("2026-08-31");
  const daysUntil = Math.ceil((eventDate - today) / (1000 * 60 * 60 * 24));
  if (daysUntil <= 0) return { eligible: false, reason: "Event has already passed." };
  return { eligible: true, daysUntil };
}

function calculateRefundAmount(booking) {
  const check = isCancellationEligible(booking);
  if (!check.eligible) return { eligible: false, reason: check.reason, refundAmount: 0, deduction: 100 };
  let deduction = 0, refundPct = 100;
  if (check.daysUntil > 7)       { refundPct = 100; deduction = 0; }
  else if (check.daysUntil > 3)  { refundPct = 80;  deduction = 20; }
  else if (check.daysUntil > 1)  { refundPct = 50;  deduction = 50; }
  else                            { refundPct = 0;   deduction = 100; }
  return {
    eligible: refundPct > 0, daysUntil: check.daysUntil,
    refundAmount: +(booking.totalAmount * refundPct / 100).toFixed(2),
    deduction, refundPct
  };
}

function generateBookingNumber() { return `TKT-2026-${Math.floor(100000 + Math.random() * 900000)}`; }
function generateId(prefix) { return prefix + Math.floor(1000 + Math.random() * 9000); }

function formatCurrency(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
}
function formatDate(d) {
  return new Date(d).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}
function formatDateShort(d) {
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}
function formatTime(t) {
  const [h, m] = t.split(":");
  const hr = parseInt(h), ampm = hr >= 12 ? "PM" : "AM";
  return `${hr % 12 || 12}:${m} ${ampm}`;
}
function formatDateTime(iso) {
  return new Date(iso).toLocaleString("en-US", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

function saveBookingState() {
  try { localStorage.setItem("tkb_booking", JSON.stringify(AppState.currentBooking)); } catch(e) {}
}
function loadBookingState() {
  try {
    const d = localStorage.getItem("tkb_booking");
    if (d) AppState.currentBooking = JSON.parse(d);
  } catch(e) {}
}
function clearBookingState() {
  try { localStorage.removeItem("tkb_booking"); } catch(e) {}
  AppState.currentBooking = { event: null, schedule: null, ticketType: null, ticketQuantity: 1, selectedSeats: [], attendee: null, discount: null, subtotal: 0, discountAmount: 0, taxAmount: 0, totalAmount: 0 };
}

// Load on startup
loadBookingState();
