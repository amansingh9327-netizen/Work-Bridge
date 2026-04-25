// ===== WORKBRIDGE — App Logic =====

// ── DATA ─────────────────────────────────────────────────────────
const services = [
  { icon:'📚', name:'Tutor',       sub:'All Subjects',        count:'240+' },
  { icon:'🔧', name:'Plumber',     sub:'Repairs & Fitting',   count:'180+' },
  { icon:'⚡', name:'Electrician', sub:'Wiring & Repair',     count:'210+' },
  { icon:'🏠', name:'House Help',  sub:'Cleaning & Cook',     count:'320+' },
  { icon:'🎨', name:'Painter',     sub:'Interior & Exterior', count:'95+'  },
  { icon:'🔩', name:'Carpenter',   sub:'Furniture & Fix',     count:'130+' },
  { icon:'📦', name:'Movers',      sub:'Packing & Shifting',  count:'80+'  },
  { icon:'👶', name:'Nanny',       sub:'Child Care',          count:'150+' },
  { icon:'🌿', name:'Gardener',    sub:'Plants & Lawn',       count:'60+'  },
  { icon:'🖥️', name:'Technician',  sub:'AC & Appliances',     count:'190+' },
  { icon:'🚗', name:'Driver',      sub:'Local & Outstation',  count:'110+' },
  { icon:'💆', name:'Therapist',   sub:'Massage & Wellness',  count:'70+'  },
];

const workers = [
  {
    id: 0, emoji:'👨‍🏫', name:'Rahul Sharma', role:'Math & Science Tutor',
    rating:'4.9', reviews:120, exp:'6 yrs', rate:'₹350/hr', badge:'Top Rated', city:'Ropar',
    about: 'Experienced educator with a passion for making complex subjects simple. I have helped 200+ students crack competitive exams including JEE, NEET, and board exams.',
    provides: ['Mathematics (Class 6–12)', 'Physics & Chemistry', 'JEE / NEET Preparation', 'Board Exam Coaching', 'Doubt Clearing Sessions', 'Weekend Crash Courses'],
    notProvides: ['Arts & Humanities', 'Language Coaching', 'Below Class 6'],
    languages: ['Hindi', 'English'],
    availability: 'Mon–Sat, 7am–9pm',
    workerReviews: [
      { name:'Priti S.', rating:5, text:'Rahul sir is excellent! My son scored 94% in boards after just 3 months of coaching.' },
      { name:'Amit K.',  rating:5, text:'Very patient and thorough. Explains concepts with real-life examples. Highly recommended!' },
      { name:'Neha R.',  rating:4, text:'Good teacher, flexible timings. Helped my daughter a lot with her weak topics.' },
    ]
  },
  {
    id: 1, emoji:'🔧', name:'Suresh Kumar', role:'Expert Plumber',
    rating:'4.8', reviews:88, exp:'9 yrs', rate:'₹250/hr', badge:'Verified', city:'Ropar',
    about: 'Certified plumber with 9 years of hands-on experience in residential and commercial plumbing. Fast, clean, and reliable — I fix it right the first time.',
    provides: ['Pipe Leakage & Repair', 'Tap & Faucet Fitting', 'Bathroom Fitting', 'Drain Cleaning & Blockage', 'Water Tank Cleaning', 'Geyser Installation'],
    notProvides: ['Electrical Work', 'Gas Pipeline', 'Swimming Pool Maintenance'],
    languages: ['Hindi', 'Marathi'],
    availability: 'Mon–Sun, 8am–8pm',
    workerReviews: [
      { name:'Kavita M.', rating:5, text:'Fixed our bathroom leak in under an hour. Very professional and left the place clean!' },
      { name:'Rohit P.',  rating:5, text:'Suresh bhai is the best. Always on time, fair pricing, and great work quality.' },
      { name:'Sonia T.',  rating:4, text:'Good work, explained the problem clearly before starting. Will book again.' },
    ]
  },
  {
    id: 2, emoji:'⚡', name:'Vikram Singh', role:'Electrician',
    rating:'4.7', reviews:65, exp:'5 yrs', rate:'₹300/hr', badge:'Verified', city:'Ropar',
    about: 'Licensed electrician specializing in home wiring, appliance repair, and electrical safety audits. I follow all safety codes and use quality materials.',
    provides: ['Home Wiring & Rewiring', 'Switchboard & Socket Repair', 'Fan & Light Installation', 'Short Circuit Fix', 'MCB & Fuse Replacement', 'Electrical Safety Audit'],
    notProvides: ['Plumbing Work', 'AC Installation (Outdoor)', 'Industrial Wiring'],
    languages: ['Hindi', 'Kannada', 'English'],
    availability: 'Mon–Sat, 9am–7pm',
    workerReviews: [
      { name:'Arjun B.',  rating:5, text:'Very knowledgeable. Fixed our wiring issue quickly and explained what went wrong.' },
      { name:'Deepa R.',  rating:4, text:'Professional and safe. Did a great job on our full home rewiring.' },
      { name:'Sunil K.',  rating:5, text:'On time, fair pricing. Highly recommend for any electrical issues.' },
    ]
  },
  {
    id: 3, emoji:'🏠', name:'Priya Devi', role:'House Help & Cook',
    rating:'4.9', reviews:200, exp:'8 yrs', rate:'₹180/hr', badge:'Top Rated', city:'Ropar',
    about: 'Dedicated and trustworthy house helper with 8 years of experience. I specialize in deep cleaning, daily household chores, and cooking authentic South Indian and North Indian cuisine.',
    provides: ['Daily Cleaning & Sweeping', 'Utensil Washing', 'Cooking (South & North Indian)', 'Laundry & Ironing', 'Grocery Assistance', 'Baby & Elder Care'],
    notProvides: ['Outdoor Gardening', 'Vehicle Cleaning', 'Pet Care'],
    languages: ['Tamil', 'Hindi', 'Telugu'],
    availability: 'Mon–Sun, 6am–6pm',
    workerReviews: [
      { name:'Lakshmi V.', rating:5, text:'Priya is like family now. Very honest, hardworking, and cooks amazingly well!' },
      { name:'Sunita P.',  rating:5, text:'Best house help I have ever hired. Thorough cleaning every single time.' },
      { name:'Anita M.',   rating:4, text:'Very reliable. She never misses a day and always does great work.' },
    ]
  },
  {
    id: 4, emoji:'🎨', name:'Anil Verma', role:'Interior Painter',
    rating:'4.6', reviews:44, exp:'4 yrs', rate:'₹280/hr', badge:'New', city:'Ropar',
    about: 'Creative and detail-oriented painter with expertise in interior design painting, texture work, and wall art. I use premium paints and ensure zero mess during the job.',
    provides: ['Interior Wall Painting', 'Texture & Design Painting', 'Wood & Metal Painting', 'Waterproofing Coat', 'Touch-up & Patch Work', 'Colour Consultation'],
    notProvides: ['Exterior Painting (High-rise)', 'Industrial Painting', 'Wallpaper Installation'],
    languages: ['Hindi', 'Marathi'],
    availability: 'Mon–Sat, 8am–6pm',
    workerReviews: [
      { name:'Meena R.',  rating:5, text:'Anil did an incredible texture job on our living room wall. Everyone loves it!' },
      { name:'Ravi S.',   rating:4, text:'Good work, took a little longer than expected but quality is excellent.' },
      { name:'Pooja N.',  rating:5, text:'Professional, clean, and creative. Very happy with our newly painted home.' },
    ]
  },
  {
    id: 5, emoji:'🔩', name:'Mohan Das', role:'Carpenter',
    rating:'4.8', reviews:95, exp:'11 yrs', rate:'₹320/hr', badge:'Verified', city:'Ropar',
    about: 'Master carpenter with 11 years of experience in custom furniture making, repairs, and modular fittings. I work with wood, plywood, and MDF with precision and care.',
    provides: ['Custom Furniture Making', 'Furniture Repair & Polish', 'Door & Window Fitting', 'Modular Kitchen Work', 'Cabinet & Shelf Installation', 'Bed & Wardrobe Assembly'],
    notProvides: ['Metal Fabrication', 'Glass Work', 'Heavy Demolition'],
    languages: ['Hindi', 'Telugu'],
    availability: 'Mon–Sat, 9am–7pm',
    workerReviews: [
      { name:'Dev S.',    rating:5, text:'Mohan built us a beautiful custom wardrobe. Precise work and on-time delivery.' },
      { name:'Anjali K.', rating:5, text:'Fixed our old furniture like new. Very skilled and reasonably priced.' },
      { name:'Suresh V.', rating:4, text:'Good craftsman. Completed our modular kitchen work neatly.' },
    ]
  },
  {
    id: 6, emoji:'💆', name:'Neha Kapoor', role:'Massage Therapist',
    rating:'5.0', reviews:310, exp:'7 yrs', rate:'₹400/hr', badge:'Top Rated', city:'Ropar',
    about: 'Certified wellness therapist trained in Swedish, deep tissue, and Ayurvedic massage. I bring all equipment and oils to your home for a complete spa experience.',
    provides: ['Swedish Relaxation Massage', 'Deep Tissue Massage', 'Ayurvedic Abhyanga', 'Head & Neck Massage', 'Foot Reflexology', 'Prenatal Massage'],
    notProvides: ['Medical Treatment / Physiotherapy', 'Chiropractic Adjustment', 'Waxing / Beauty Services'],
    languages: ['Hindi', 'English', 'Rajasthani'],
    availability: 'Tue–Sun, 10am–8pm',
    workerReviews: [
      { name:'Ritu M.',    rating:5, text:'Neha is absolutely amazing. Best massage I have ever had. Completely stress-free after!' },
      { name:'Priya A.',   rating:5, text:'Very professional, brings all her own equipment. The Ayurvedic massage was divine.' },
      { name:'Kamna S.',   rating:5, text:'Booked for my mother — she loved it so much we booked again the next week!' },
    ]
  },
  {
    id: 7, emoji:'🖥️', name:'Ravi Tiwari', role:'AC & Appliance Tech',
    rating:'4.7', reviews:77, exp:'6 yrs', rate:'₹350/hr', badge:'Verified', city:'Ropar',
    about: 'Certified appliance technician specializing in AC servicing, washing machine repair, and all major home appliances. I carry spare parts for most brands.',
    provides: ['AC Service & Gas Refill', 'AC Installation & Removal', 'Washing Machine Repair', 'Refrigerator Repair', 'Microwave & Oven Repair', 'Geyser & Water Purifier Service'],
    notProvides: ['TV & Electronics Repair', 'Computer / Laptop Repair', 'Generator Service'],
    languages: ['Hindi', 'Awadhi'],
    availability: 'Mon–Sun, 9am–8pm',
    workerReviews: [
      { name:'Alok S.',   rating:5, text:'Ravi fixed our AC in record time. Very knowledgeable about all brands.' },
      { name:'Reena T.',  rating:4, text:'Good service, washing machine works perfectly now. Fair pricing too.' },
      { name:'Manoj K.',  rating:5, text:'Very professional and carries all tools. Fixed our fridge the same day!' },
    ]
  },
];

const globalReviews = [
  { name:'Anjali M.', initial:'A', service:'Plumbing',    rating:5, text:'Super professional and fixed the leakage within an hour. Highly recommend WorkBridge!', city:'Ropar'     },
  { name:'Rohan K.',  initial:'R', service:'Tutoring',    rating:5, text:'Found an excellent Math tutor for my daughter. She improved significantly in 3 weeks!', city:'Ropar'    },
  { name:'Sunita P.', initial:'S', service:'House Help',  rating:4, text:'Priya is amazing — punctual, thorough and trustworthy. Booking was seamless.',          city:'Ropar' },
  { name:'Arjun T.',  initial:'A', service:'Electrician', rating:5, text:'Fast response, quality work. Fixed all wiring issues and explained everything clearly.', city:'Ropar'      },
  { name:'Meena R.',  initial:'M', service:'Painting',    rating:5, text:'Beautifully done interior painting. Anil was clean, careful and finished on time!',     city:'Ropar'   },
  { name:'Dev S.',    initial:'D', service:'AC Repair',   rating:4, text:'AC was fixed same day. Technician was knowledgeable and pricing was transparent.',       city:'Ropar' },
];

// ── PAGE NAVIGATION ──────────────────────────────────────────────
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  var page = document.getElementById(id);
  if (page) {
    page.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('.nav-links a').forEach(function(a) {
    a.classList.toggle('active-link', a.dataset.page === id);
  });
  if (id === 'workers-page') renderWorkersBrowse(workers);
}

// ── TOAST ────────────────────────────────────────────────────────
function showToast(msg, duration) {
  duration = duration || 3000;
  var t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(function(){ t.classList.remove('show'); }, duration);
}

// ── HELPERS ──────────────────────────────────────────────────────
function setText(id, val) {
  var node = document.getElementById(id);
  if (node) node.textContent = val;
}

function starsHTML(rating) {
  var full = Math.floor(parseFloat(rating));
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

// ── SERVICES ─────────────────────────────────────────────────────
function renderServices() {
  var grid = document.getElementById('services-grid');
  if (!grid) return;
  grid.innerHTML = services.map(function(s) {
    return '<div class="service-card" onclick="filterByService(\''+s.name+'\')">'
      + '<span class="count">'+s.count+'</span>'
      + '<span class="icon">'+s.icon+'</span>'
      + '<h3>'+s.name+'</h3>'
      + '<p>'+s.sub+'</p>'
      + '</div>';
  }).join('');
}

// ── WORKER CARD (for listing pages) ──────────────────────────────
function workerCardHTML(w) {
  return '<div class="worker-card" onclick="openProfile('+w.id+')" style="cursor:pointer;">'
    + '<div class="worker-img"><span class="badge">'+w.badge+'</span>'+w.emoji+'</div>'
    + '<div class="worker-body">'
    + '<h3>'+w.name+'</h3>'
    + '<div class="worker-meta">'
    + '<span class="stars">'+starsHTML(w.rating)+'</span>'
    + '<span class="dot-sep">·</span>'
    + '<span>'+w.rating+' ('+w.reviews+')</span>'
    + '<span class="dot-sep">·</span>'
    + '<span>'+w.city+'</span>'
    + '</div>'
    + '<div style="font-size:0.85rem;color:var(--gray-500);">'+w.role+' • '+w.exp+' exp</div>'
    + '<div class="worker-footer">'
    + '<span class="worker-rate">'+w.rate+'</span>'
    + '<button class="btn btn-primary" onclick="event.stopPropagation();openProfile('+w.id+')">View Profile</button>'
    + '</div></div></div>';
}

function renderWorkers(list) {
  list = list || workers;
  var grid = document.getElementById('workers-grid');
  if (grid) grid.innerHTML = list.map(workerCardHTML).join('');
}

function renderWorkersBrowse(list) {
  list = list || workers;
  var grid = document.getElementById('workers-grid-browse');
  if (grid) grid.innerHTML = list.map(workerCardHTML).join('');
}

// ── GLOBAL REVIEWS ───────────────────────────────────────────────
function renderReviews() {
  var track = document.getElementById('reviews-track');
  if (!track) return;
  track.innerHTML = globalReviews.map(function(r) {
    return '<div class="review-card">'
      + '<div class="review-header">'
      + '<div class="reviewer-avatar">'+r.initial+'</div>'
      + '<div class="reviewer-info"><h4>'+r.name+'</h4><span>'+r.city+'</span></div>'
      + '<div class="stars" style="margin-left:auto;">'+'★'.repeat(r.rating)+'</div>'
      + '</div>'
      + '<p class="review-text">"'+r.text+'"</p>'
      + '<span class="review-service">'+r.service+'</span>'
      + '</div>';
  }).join('');
}

// ── WORKER PROFILE PAGE ──────────────────────────────────────────
function openProfile(id) {
  var w = workers[id];
  if (!w) return;

  // Rating bar percentages (simulated)
  var ratingNum = parseFloat(w.rating);
  var pct5 = Math.round(ratingNum * 18);
  var pct4 = Math.round((5 - ratingNum) * 25 + 8);
  var pct3 = 100 - pct5 - pct4;
  if (pct3 < 2) pct3 = 2;

  var providesHTML = w.provides.map(function(p) {
    return '<li class="profile-service-item yes"><span class="pi-icon">✓</span>'+p+'</li>';
  }).join('');

  var notProvidesHTML = w.notProvides.map(function(p) {
    return '<li class="profile-service-item no"><span class="pi-icon">✗</span>'+p+'</li>';
  }).join('');

  var reviewsHTML = w.workerReviews.map(function(r, i) {
    var avatarColors = ['#f5c518','#0a0a0a','#e0d5c8'];
    var avatarTxt    = ['#0a0a0a','#f5c518','#0a0a0a'];
    return '<div class="profile-review-card">'
      + '<div class="profile-review-header">'
      + '<div class="reviewer-avatar" style="background:'+avatarColors[i % 3]+';color:'+avatarTxt[i % 3]+';">'+r.name[0]+'</div>'
      + '<div><strong style="font-family:var(--font-display);">'+r.name+'</strong>'
      + '<div class="stars" style="font-size:0.85rem;">'+'★'.repeat(r.rating)+'☆'.repeat(5-r.rating)+'</div></div>'
      + '</div>'
      + '<p style="font-size:0.9rem;color:var(--gray-700);margin-top:10px;line-height:1.6;">"'+r.text+'"</p>'
      + '</div>';
  }).join('');

  var profileHTML =
    // Back button
    '<div style="margin-bottom:24px;">'
    + '<button class="btn btn-outline" onclick="history.back(); showPage(\'workers-page\')" style="gap:6px;">← Back to Listings</button>'
    + '</div>'

    // Hero card
    + '<div class="profile-hero">'
    + '<div class="profile-avatar">'+w.emoji+'</div>'
    + '<div class="profile-hero-info">'
    + '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;">'
    + '<h1 style="font-size:2rem;letter-spacing:-1px;">'+w.name+'</h1>'
    + '<span class="hero-badge" style="margin:0;font-size:0.8rem;">'+w.badge+'</span>'
    + '</div>'
    + '<p style="font-size:1.05rem;color:var(--gray-700);margin-bottom:12px;">'+w.role+'</p>'
    + '<div style="display:flex;gap:20px;flex-wrap:wrap;">'
    + '<span style="display:flex;align-items:center;gap:6px;font-family:var(--font-display);font-weight:600;font-size:0.9rem;">📍 '+w.city+'</span>'
    + '<span style="display:flex;align-items:center;gap:6px;font-family:var(--font-display);font-weight:600;font-size:0.9rem;">💼 '+w.exp+' experience</span>'
    + '<span style="display:flex;align-items:center;gap:6px;font-family:var(--font-display);font-weight:600;font-size:0.9rem;">🕐 '+w.availability+'</span>'
    + '<span style="display:flex;align-items:center;gap:6px;font-family:var(--font-display);font-weight:600;font-size:0.9rem;">🗣️ '+w.languages.join(', ')+'</span>'
    + '</div>'
    + '</div>'
    + '<div class="profile-hero-rate">'
    + '<div style="font-family:var(--font-display);font-size:2rem;font-weight:800;">'+w.rate+'</div>'
    + '<div style="font-size:0.82rem;color:var(--gray-500);">per hour</div>'
    + '<button class="btn btn-primary btn-lg" style="margin-top:16px;width:100%;justify-content:center;" onclick="startBooking('+w.id+')">Book Now →</button>'
    + '</div>'
    + '</div>'

    // Stats row
    + '<div class="profile-stats">'
    + '<div class="profile-stat"><strong>'+w.rating+'</strong><span>Rating</span></div>'
    + '<div class="profile-stat"><strong>'+w.reviews+'</strong><span>Reviews</span></div>'
    + '<div class="profile-stat"><strong>'+w.exp+'</strong><span>Experience</span></div>'
    + '<div class="profile-stat"><strong>'+w.badge+'</strong><span>Status</span></div>'
    + '</div>'

    // Body grid
    + '<div class="profile-body-grid">'

    // Left column
    + '<div>'

    // About
    + '<div class="profile-section">'
    + '<h3 class="profile-section-title">About</h3>'
    + '<p style="color:var(--gray-700);line-height:1.8;">'+w.about+'</p>'
    + '</div>'

    // What I provide
    + '<div class="profile-section">'
    + '<h3 class="profile-section-title">Services Offered</h3>'
    + '<ul class="profile-service-list">'+providesHTML+'</ul>'
    + '</div>'

    // What I don't provide
    + '<div class="profile-section">'
    + '<h3 class="profile-section-title">Not Available</h3>'
    + '<ul class="profile-service-list">'+notProvidesHTML+'</ul>'
    + '</div>'

    + '</div>'

    // Right column
    + '<div>'

    // Rating breakdown
    + '<div class="profile-section">'
    + '<h3 class="profile-section-title">Rating Breakdown</h3>'
    + '<div style="display:flex;align-items:center;gap:20px;margin-bottom:20px;">'
    + '<div style="text-align:center;">'
    + '<div style="font-family:var(--font-display);font-size:3.5rem;font-weight:800;line-height:1;">'+w.rating+'</div>'
    + '<div class="stars" style="font-size:1.2rem;">'+starsHTML(w.rating)+'</div>'
    + '<div style="font-size:0.82rem;color:var(--gray-500);margin-top:4px;">'+w.reviews+' reviews</div>'
    + '</div>'
    + '<div style="flex:1;">'
    + '<div class="rating-bar-row"><span>5★</span><div class="rating-bar"><div style="width:'+pct5+'%;background:var(--yellow);"></div></div><span>'+pct5+'%</span></div>'
    + '<div class="rating-bar-row"><span>4★</span><div class="rating-bar"><div style="width:'+pct4+'%;background:var(--yellow);"></div></div><span>'+pct4+'%</span></div>'
    + '<div class="rating-bar-row"><span>3★</span><div class="rating-bar"><div style="width:'+pct3+'%;background:var(--yellow);opacity:0.5;"></div></div><span>'+pct3+'%</span></div>'
    + '<div class="rating-bar-row"><span>2★</span><div class="rating-bar"><div style="width:2%;background:var(--gray-300);"></div></div><span>2%</span></div>'
    + '<div class="rating-bar-row"><span>1★</span><div class="rating-bar"><div style="width:1%;background:var(--gray-300);"></div></div><span>1%</span></div>'
    + '</div></div>'
    + '</div>'

    // Reviews
    + '<div class="profile-section">'
    + '<h3 class="profile-section-title">Client Reviews</h3>'
    + reviewsHTML
    + '</div>'

    // Book CTA box
    + '<div class="profile-book-box">'
    + '<div style="font-family:var(--font-display);font-weight:700;font-size:1rem;margin-bottom:4px;">Ready to book '+w.name+'?</div>'
    + '<div style="font-size:0.85rem;color:var(--gray-500);margin-bottom:16px;">Choose your hours & pay only after the job is done.</div>'
    + '<div style="font-family:var(--font-display);font-size:1.6rem;font-weight:800;margin-bottom:4px;">'+w.rate+'</div>'
    + '<button class="btn btn-primary btn-lg" style="width:100%;justify-content:center;margin-top:10px;" onclick="startBooking('+w.id+')">Book Now →</button>'
    + '</div>'

    + '</div>'  // end right col
    + '</div>'; // end body grid

  var container = document.getElementById('profile-content');
  if (container) container.innerHTML = profileHTML;
  showPage('profile-page');
}

// ── START BOOKING (from profile) ─────────────────────────────────
var currentHourlyRate = 0;
var currentHours = 2;

function startBooking(id) {
  var w = workers[id];
  if (!w) return;
  currentHourlyRate = parseInt(w.rate.replace(/[^0-9]/g, ''), 10) || 0;
  currentHours = 2;

  showPage('payment-page');
  setText('booking-worker', w.name);
  setText('booking-emoji',  w.emoji);
  setText('pay-rate', w.rate);
  setText('rate-per-hour', w.rate + ' per hour');

  document.querySelectorAll('.hrs-quick').forEach(function(b) {
    b.classList.toggle('hrs-active', b.textContent.trim() === '2 hrs');
  });

  recalcPayment();
  showToast('Setting up booking for ' + w.name + '...');
}

function recalcPayment() {
  var subtotal    = currentHourlyRate * currentHours;
  var platformFee = Math.round(subtotal * 0.05);
  var gst         = Math.round((subtotal + platformFee) * 0.18);
  var total       = subtotal + platformFee + gst;
  var durLabel    = currentHours + (currentHours === 1 ? ' hour' : ' hours');

  setText('pay-duration',  durLabel);
  setText('pay-subtotal',  '₹' + subtotal);
  setText('pay-platform',  '₹' + platformFee);
  setText('pay-gst',       '₹' + gst);
  setText('pay-total',     '₹' + total);
  setText('pay-total-box', '₹' + total);
  setText('pay-total-btn', 'Confirm & Pay ₹' + total + ' →');
  setText('booking-summary', 'Home Service • ' + durLabel);

  var hd = document.getElementById('hours-display');
  if (hd) hd.textContent = currentHours + (currentHours === 1 ? ' hr' : ' hrs');
}

function setHours(h) {
  currentHours = Math.min(12, Math.max(1, parseInt(h)));
  document.querySelectorAll('.hrs-quick').forEach(function(b) {
    var label = b.textContent.trim();
    var match = (label === currentHours + ' hrs') || (label === currentHours + ' hr') || (label === 'Full Day' && currentHours === 12);
    b.classList.toggle('hrs-active', match);
  });
  recalcPayment();
}

function changeHours(delta) {
  setHours(currentHours + delta);
}

// ── FILTER ───────────────────────────────────────────────────────
function filterByService(name) {
  var filtered = name
    ? workers.filter(function(w){ return w.role.toLowerCase().indexOf(name.toLowerCase()) > -1; })
    : workers;
  var list = filtered.length > 0 ? filtered : workers;
  showPage('workers-page');
  renderWorkersBrowse(list);
  var title = document.getElementById('worker-page-title');
  if (title) title.textContent = name ? name + ' Professionals' : 'All Professionals';
  showToast('Showing: ' + (name || 'All workers'));
}

// ── REGISTER ─────────────────────────────────────────────────────
var selectedRole = 'employer';

function setRole(role) {
  selectedRole = role;
  document.querySelectorAll('.role-btn').forEach(function(b) {
    b.classList.toggle('active', b.dataset.role === role);
  });
  var wf = document.getElementById('worker-fields');
  if (wf) wf.style.display = role === 'worker' ? 'block' : 'none';
}

function handleRegister(e) {
  e.preventDefault();
  showToast('✅ Registered as ' + selectedRole + '! Welcome to WorkBridge.');
  setTimeout(function(){ showPage('home-page'); }, 1500);
}

// ── SEARCH ───────────────────────────────────────────────────────
function handleSearch() {
  var input = document.getElementById('search-input');
  if (!input) return;
  var q = input.value.trim().toLowerCase();
  if (!q) { showToast('Please type something to search'); return; }
  var filtered = workers.filter(function(w) {
    return w.name.toLowerCase().indexOf(q) > -1
        || w.role.toLowerCase().indexOf(q) > -1
        || w.city.toLowerCase().indexOf(q) > -1;
  });
  showPage('workers-page');
  renderWorkersBrowse(filtered.length > 0 ? filtered : workers);
  var title = document.getElementById('worker-page-title');
  if (title) title.textContent = filtered.length > 0 ? 'Results for "' + q + '"' : 'All Professionals';
  showToast(filtered.length > 0 ? 'Found ' + filtered.length + ' workers' : 'Showing all workers');
}

// ── PAYMENT ──────────────────────────────────────────────────────
var selectedPayment = 'upi';

function selectPayment(method) {
  selectedPayment = method;
  document.querySelectorAll('.pm-badge').forEach(function(b) {
    b.classList.toggle('active', b.dataset.method === method);
  });
}

function handlePayment(e) {
  e.preventDefault();
  showToast('🎉 Payment Successful! Booking confirmed.');
  setTimeout(function(){ showPage('home-page'); }, 2000);
}

// ── MOBILE MENU ──────────────────────────────────────────────────
function toggleMenu() {
  var links = document.querySelector('.nav-links');
  if (!links) return;
  var isOpen = links.classList.contains('mobile-open');
  links.classList.toggle('mobile-open', !isOpen);
  links.style.display = isOpen ? 'none' : 'flex';
}

// ── INIT ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  renderServices();
  renderWorkers();
  renderReviews();
  showPage('home-page');
  var si = document.getElementById('search-input');
  if (si) si.addEventListener('keydown', function(e){ if (e.key === 'Enter') handleSearch(); });
});
