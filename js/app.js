// ===== NAVIGATION =====
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll(`.nav-links a[data-page="${page}"]`).forEach(a => a.classList.add('active'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  const navMenu = document.querySelector('.nav-links');
  navMenu.classList.remove('open');
}

document.querySelector('.nav-toggle').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});

// ===== PAGE 1: HOMEPAGE — no extra logic =====

// ===== PAGE 2: PATIENT REGISTRATION FORM =====
function validateRegistration(e) {
  e.preventDefault();
  let valid = true;

  const fields = [
    { id: 'reg-name', rule: v => v.trim().length >= 3, msg: 'Name must be at least 3 characters.' },
    { id: 'reg-age', rule: v => v >= 1 && v <= 120, msg: 'Age must be between 1 and 120.' },
    { id: 'reg-gender', rule: v => v !== '', msg: 'Please select a gender.' },
    { id: 'reg-contact', rule: v => /^\d{10}$/.test(v), msg: 'Enter a valid 10-digit contact number.' },
    { id: 'reg-email', rule: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Enter a valid email address.' },
    { id: 'reg-dob', rule: v => v !== '', msg: 'Date of birth is required.' },
    { id: 'reg-address', rule: v => v.trim().length >= 5, msg: 'Please enter a valid address.' },
  ];

  fields.forEach(({ id, rule, msg }) => {
    const input = document.getElementById(id);
    const errEl = document.getElementById(id + '-err');
    const val = input.value;
    if (!rule(val)) {
      input.classList.add('error');
      errEl.textContent = msg;
      errEl.classList.add('show');
      valid = false;
    } else {
      input.classList.remove('error');
      errEl.classList.remove('show');
    }
  });

  if (valid) {
    document.getElementById('reg-success').classList.add('show');
    e.target.reset();
    setTimeout(() => document.getElementById('reg-success').classList.remove('show'), 4000);
  }
}

// ===== PAGE 4: APPOINTMENT BOOKING =====
document.querySelectorAll('.time-slot').forEach(slot => {
  slot.addEventListener('click', function () {
    document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
    this.classList.add('selected');
    document.getElementById('appt-time-hidden').value = this.dataset.time;
  });
});

function validateAppointment(e) {
  e.preventDefault();
  let valid = true;

  const fields = [
    { id: 'appt-name', rule: v => v.trim().length >= 3, msg: 'Please enter your full name.' },
    { id: 'appt-contact', rule: v => /^\d{10}$/.test(v), msg: 'Enter a valid 10-digit number.' },
    { id: 'appt-doctor', rule: v => v !== '', msg: 'Please select a doctor.' },
    { id: 'appt-date', rule: v => v !== '', msg: 'Please choose a date.' },
    { id: 'appt-reason', rule: v => v.trim().length >= 5, msg: 'Please describe the reason for visit.' },
  ];

  fields.forEach(({ id, rule, msg }) => {
    const input = document.getElementById(id);
    const errEl = document.getElementById(id + '-err');
    const val = input.value;
    if (!rule(val)) {
      input.classList.add('error');
      errEl.textContent = msg;
      errEl.classList.add('show');
      valid = false;
    } else {
      input.classList.remove('error');
      errEl.classList.remove('show');
    }
  });

  const timeHidden = document.getElementById('appt-time-hidden');
  const timeErr = document.getElementById('appt-time-err');
  if (!timeHidden.value) {
    timeErr.classList.add('show');
    valid = false;
  } else {
    timeErr.classList.remove('show');
  }

  if (valid) {
    document.getElementById('appt-success').classList.add('show');
    e.target.reset();
    document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
    timeHidden.value = '';
    setTimeout(() => document.getElementById('appt-success').classList.remove('show'), 4000);
  }
}

// Set min date for appointment to today
const apptDate = document.getElementById('appt-date');
if (apptDate) {
  apptDate.min = new Date().toISOString().split('T')[0];
}

// ===== PAGE 6: DOCTOR SEARCH =====
function filterDoctors() {
  const query = document.getElementById('doc-search').value.toLowerCase();
  const spec = document.getElementById('spec-filter').value.toLowerCase();
  document.querySelectorAll('.doctor-card').forEach(card => {
    const name = card.dataset.name.toLowerCase();
    const specialization = card.dataset.spec.toLowerCase();
    const matchSearch = name.includes(query) || specialization.includes(query);
    const matchSpec = spec === '' || specialization === spec;
    card.classList.toggle('hidden', !(matchSearch && matchSpec));
  });
  const visible = document.querySelectorAll('.doctor-card:not(.hidden)');
  document.getElementById('doc-count').textContent = visible.length + ' doctor(s) found';
}

// ===== PAGE 8: MEDICINE INVENTORY SORTING =====
function sortTable(col) {
  const table = document.getElementById('medicine-table');
  const tbody = table.querySelector('tbody');
  const rows = Array.from(tbody.querySelectorAll('tr'));
  const headers = table.querySelectorAll('thead th');
  const th = headers[col];
  const asc = th.classList.toggle('sort-asc');
  th.classList.toggle('sort-desc', !asc);
  headers.forEach((h, i) => { if (i !== col) { h.classList.remove('sort-asc', 'sort-desc'); } });

  rows.sort((a, b) => {
    let av = a.cells[col].textContent.trim();
    let bv = b.cells[col].textContent.trim();
    const numA = parseFloat(av.replace(/[^0-9.]/g, ''));
    const numB = parseFloat(bv.replace(/[^0-9.]/g, ''));
    if (!isNaN(numA) && !isNaN(numB)) return asc ? numA - numB : numB - numA;
    return asc ? av.localeCompare(bv) : bv.localeCompare(av);
  });
  rows.forEach(r => tbody.appendChild(r));
}

// ===== PAGE 9: LOGIN VALIDATION =====
function validateLogin(e) {
  e.preventDefault();
  let valid = true;

  const email = document.getElementById('login-email');
  const pass = document.getElementById('login-pass');
  const emailErr = document.getElementById('login-email-err');
  const passErr = document.getElementById('login-pass-err');

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    email.classList.add('error'); emailErr.classList.add('show'); valid = false;
  } else { email.classList.remove('error'); emailErr.classList.remove('show'); }

  if (pass.value.length < 6) {
    pass.classList.add('error'); passErr.classList.add('show'); valid = false;
  } else { pass.classList.remove('error'); passErr.classList.remove('show'); }

  if (valid) {
    // Demo credentials check
    if (email.value === 'admin@hospital.com' && pass.value === 'admin123') {
      document.getElementById('login-success').classList.add('show');
      document.getElementById('login-error').classList.remove('show');
    } else {
      document.getElementById('login-error').classList.add('show');
      document.getElementById('login-success').classList.remove('show');
    }
  }
}

function togglePass() {
  const p = document.getElementById('login-pass');
  const btn = document.getElementById('toggle-pass');
  p.type = p.type === 'password' ? 'text' : 'password';
  btn.textContent = p.type === 'password' ? '👁' : '🙈';
}

// ===== PAGE 10: FEEDBACK FORM =====
function validateFeedback(e) {
  e.preventDefault();
  let valid = true;

  const rating = document.querySelector('input[name="rating"]:checked');
  const ratingErr = document.getElementById('rating-err');
  if (!rating) { ratingErr.classList.add('show'); valid = false; }
  else { ratingErr.classList.remove('show'); }

  const fields = [
    { id: 'fb-name', rule: v => v.trim().length >= 3, msg: 'Please enter your name.' },
    { id: 'fb-email', rule: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Enter a valid email.' },
    { id: 'fb-dept', rule: v => v !== '', msg: 'Please select a department.' },
    { id: 'fb-comments', rule: v => v.trim().length >= 10, msg: 'Comments must be at least 10 characters.' },
  ];

  fields.forEach(({ id, rule, msg }) => {
    const input = document.getElementById(id);
    const errEl = document.getElementById(id + '-err');
    if (!rule(input.value)) {
      input.classList.add('error'); errEl.textContent = msg; errEl.classList.add('show'); valid = false;
    } else { input.classList.remove('error'); errEl.classList.remove('show'); }
  });

  if (valid) {
    const starVal = rating.value;
    const stars = '⭐'.repeat(starVal);
    document.getElementById('fb-success-msg').textContent = `Thank you! You rated us ${stars} (${starVal}/5). Your feedback has been recorded.`;
    document.getElementById('fb-success').classList.add('show');
    e.target.reset();
    setTimeout(() => document.getElementById('fb-success').classList.remove('show'), 5000);
  }
}

// ===== INIT =====
navigate('home');
