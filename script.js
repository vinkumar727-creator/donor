/**
 * NearbyDonor - Main JavaScript
 * Core functionality for the platform
 */

// ========== Mobile Menu Toggle ==========
function initMobileMenu() {
  const navbarToggle = document.querySelector('.navbar-toggle');
  const navbarMenu = document.querySelector('.navbar-menu');
  
  if (navbarToggle && navbarMenu) {
    navbarToggle.addEventListener('click', () => {
      navbarToggle.classList.toggle('active');
      navbarMenu.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navbarToggle.contains(e.target) && !navbarMenu.contains(e.target)) {
        navbarToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
      }
    });
    
    // Close menu when clicking on a link
    const navLinks = navbarMenu.querySelectorAll('.navbar-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navbarToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
      });
    });
  }
}

// ========== Form Validation ==========
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    const inputs = form.querySelectorAll('[required]');
    
    inputs.forEach(input => {
      const errorElement = input.parentElement.querySelector('.form-error');
      
      // Clear previous errors
      input.classList.remove('error');
      if (errorElement) {
        errorElement.textContent = '';
      }
      
      // Validate
      if (!input.value.trim()) {
        isValid = false;
        input.classList.add('error');
        if (errorElement) {
          errorElement.textContent = 'This field is required';
        }
      } else if (input.type === 'email' && !isValidEmail(input.value)) {
        isValid = false;
        input.classList.add('error');
        if (errorElement) {
          errorElement.textContent = 'Please enter a valid email address';
        }
      } else if (input.type === 'tel' && !isValidPhone(input.value)) {
        isValid = false;
        input.classList.add('error');
        if (errorElement) {
          errorElement.textContent = 'Please enter a valid phone number';
        }
      }
    });
    
    if (isValid) {
      // Form is valid, handle submission
      handleFormSubmit(form);
    }
  });
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function isValidPhone(phone) {
  const re = /^[0-9]{10}$/;
  return re.test(phone.replace(/[\s\-\(\)]/g, ''));
}

function handleFormSubmit(form) {
  // Placeholder for form submission
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  
  console.log('Form submitted:', data);
  
  // Show success message
  showAlert('success', 'Form submitted successfully! (This is a demo)');
  
  // Reset form
  form.reset();
}

// ========== Donation Eligibility Calculator ==========
function calculateEligibility(lastDonationDate) {
  if (!lastDonationDate) return { eligible: true, daysUntil: 0 };
  
  const lastDate = new Date(lastDonationDate);
  const today = new Date();
  const daysSince = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
  const requiredGap = 90; // 90 days between donations
  
  if (daysSince >= requiredGap) {
    return { eligible: true, daysUntil: 0 };
  } else {
    return { eligible: false, daysUntil: requiredGap - daysSince };
  }
}

function updateDonorAvailability() {
  const lastDonationInput = document.getElementById('lastDonationDate');
  const availabilityToggle = document.getElementById('availabilityToggle');
  const eligibilityMessage = document.getElementById('eligibilityMessage');
  
  if (!lastDonationInput || !availabilityToggle) return;
  
  lastDonationInput.addEventListener('change', () => {
    const result = calculateEligibility(lastDonationInput.value);
    
    if (!result.eligible) {
      availabilityToggle.checked = false;
      availabilityToggle.disabled = true;
      
      if (eligibilityMessage) {
        eligibilityMessage.innerHTML = `
          <div class="alert alert-warning">
            You will be eligible to donate again in ${result.daysUntil} days.
            Your availability has been automatically set to unavailable.
          </div>
        `;
      }
    } else {
      availabilityToggle.disabled = false;
      
      if (eligibilityMessage) {
        eligibilityMessage.innerHTML = `
          <div class="alert alert-success">
            You are eligible to donate!
          </div>
        `;
      }
    }
  });
}

// ========== Search & Filter Functionality ==========
function initDonorSearch() {
  const searchForm = document.getElementById('donorSearchForm');
  const resultsContainer = document.getElementById('searchResults');
  
  if (!searchForm || !resultsContainer) return;
  
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(searchForm);
    const filters = Object.fromEntries(formData.entries());
    
    // Mock donor data for demonstration
    const mockDonors = generateMockDonors(filters);
    
    displaySearchResults(mockDonors, resultsContainer);
  });
}

function generateMockDonors(filters) {
  // Generate 5-10 mock donors based on filters
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Pune', 'Hyderabad'];
  const names = ['Donor', 'Blood Hero', 'Life Saver', 'Volunteer'];
  
  const count = Math.floor(Math.random() * 6) + 5;
  const donors = [];
  
  for (let i = 0; i < count; i++) {
    const random = Math.random();
    donors.push({
      id: i + 1,
      name: `${names[Math.floor(Math.random() * names.length)]} ${String.fromCharCode(65 + i)}***`,
      city: filters.city || cities[Math.floor(Math.random() * cities.length)],
      bloodGroup: filters.bloodGroup || bloodGroups[Math.floor(Math.random() * bloodGroups.length)],
      lastDonation: `${Math.floor(Math.random() * 120)} days ago`,
      distance: `${(Math.random() * 10 + 1).toFixed(1)} km`,
      available: random > 0.3,
      gender: Math.random() > 0.5 ? 'Male' : 'Female',
      age: Math.floor(Math.random() * 30) + 18
    });
  }
  
  return donors;
}

function displaySearchResults(donors, container) {
  if (donors.length === 0) {
    container.innerHTML = `
      <div class="card text-center">
        <p>No donors found matching your criteria. Please try different filters.</p>
      </div>
    `;
    return;
  }
  
  const donorsHTML = donors.map(donor => `
    <div class="donor-card">
      <div class="donor-header">
        <div class="donor-info">
          <h3>${donor.name}</h3>
          <p class="donor-location">📍 ${donor.city}</p>
        </div>
        <div class="blood-badge">${donor.bloodGroup}</div>
      </div>
      
      <div class="donor-details">
        <div class="donor-detail-item">
          <span>Distance:</span> <strong>${donor.distance}</strong>
        </div>
        <div class="donor-detail-item">
          <span>Last Donation:</span> <strong>${donor.lastDonation}</strong>
        </div>
        <div class="donor-detail-item">
          <span>Gender:</span> <strong>${donor.gender}</strong>
        </div>
        <div class="donor-detail-item">
          <span>Age:</span> <strong>${donor.age}</strong>
        </div>
      </div>
      
      <div class="availability-indicator ${donor.available ? 'availability-available' : 'availability-unavailable'}">
        ${donor.available ? 'Available' : 'Currently Unavailable'}
      </div>
      
      <button class="btn btn-primary btn-block" ${!donor.available ? 'disabled' : ''} 
              onclick="requestDonor(${donor.id})">
        ${donor.available ? 'Request Help' : 'Not Available'}
      </button>
    </div>
  `).join('');
  
  container.innerHTML = `
    <div class="grid grid-cols-1 gap-6">
      ${donorsHTML}
    </div>
  `;
}

function requestDonor(donorId) {
  showAlert('info', `Request sent to donor #${donorId}. They will be notified. (Demo mode)`);
}

// ========== Modal Management ==========
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function initModals() {
  // Close modal on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay.id);
      }
    });
  });
  
  // Close modal on close button click
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) {
        closeModal(modal.id);
      }
    });
  });
}

// ========== Alert Notifications ==========
function showAlert(type, message, duration = 5000) {
  const alertContainer = document.getElementById('alertContainer') || createAlertContainer();
  
  const alertId = `alert-${Date.now()}`;
  const alert = document.createElement('div');
  alert.id = alertId;
  alert.className = `alert alert-${type} fade-in`;
  alert.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center;">
      <span>${message}</span>
      <button onclick="closeAlert('${alertId}')" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; padding: 0 0.5rem;">&times;</button>
    </div>
  `;
  
  alertContainer.appendChild(alert);
  
  if (duration > 0) {
    setTimeout(() => closeAlert(alertId), duration);
  }
}

function createAlertContainer() {
  const container = document.createElement('div');
  container.id = 'alertContainer';
  container.style.cssText = `
    position: fixed;
    top: 80px;
    right: 1rem;
    z-index: 3000;
    max-width: 400px;
    width: 90%;
  `;
  document.body.appendChild(container);
  return container;
}

function closeAlert(alertId) {
  const alert = document.getElementById(alertId);
  if (alert) {
    alert.style.opacity = '0';
    setTimeout(() => alert.remove(), 300);
  }
}

// ========== Location Cascade Selectors ==========
// Embedded Indian location data (to avoid CORS issues with local files)
const INDIA_LOCATIONS = {"Maharashtra":{"Mumbai":["Andheri","Bandra","Borivali","Dadar","Kurla","Malad","Goregaon","Powai","Chembur","Vikhroli"],"Pune":["Kothrud","Hadapsar","Viman Nagar","Shivajinagar","Deccan","Wakad","Hinjewadi","Baner","Aundh"],"Nagpur":["Dharampeth","Sitabuldi","Ramdaspeth","Sadar","Kamptee"],"Thane":["Thane West","Thane East","Ghodbunder","Majiwada"],"Nashik":["Nashik Road","College Road","Ashok Stambh","Gangapur Road"]},"Karnataka":{"Bangalore":["Whitefield","Koramangala","Indiranagar","HSR Layout","Jayanagar","Marathahalli","Electronic City","BTM Layout","JP Nagar","Yelahanka"],"Mysore":["Jayanagar","Kuvempunagar","VV Mohalla","Vijayanagar","Hebbal"],"Mangalore":["Hampankatta","Balmatta","Kottara","Bejai"],"Hubli":["Vidyanagar","Unkal","Gokul Road"],"Belgaum":["Camp Area","Tilakwadi","Angol"]},"Delhi":{"Central Delhi":["Connaught Place","Karol Bagh","Paharganj","Chandni Chowk"],"South Delhi":["Saket","Hauz Khas","Lajpat Nagar","Defence Colony","Greater Kailash"],"North Delhi":["Model Town","Rohini","Pitampura"],"East Delhi":["Preet Vihar","Mayur Vihar","Laxmi Nagar"],"West Delhi":["Janakpuri","Rajouri Garden","Vikaspuri","Dwarka"]},"Tamil Nadu":{"Chennai":["T Nagar","Adyar","Anna Nagar","Velachery","Tambaram","Mylapore","Guindy","Porur"],"Coimbatore":["RS Puram","Gandhipuram","Peelamedu","Saibaba Colony"],"Madurai":["Anna Nagar","Goripalayam","KK Nagar","Thiruparankundram"],"Tiruchirappalli":["Srirangam","Thillai Nagar","KK Nagar"],"Salem":["Fairlands","Suramangalam","Shevapet"]},"West Bengal":{"Kolkata":["Salt Lake","Park Street","Ballygunge","New Town","Howrah","Dum Dum","Behala","Tollygunge"],"Siliguri":["Pradhan Nagar","Matigara","Dagapur"],"Durgapur":["City Centre","Benachity","Steel Township"],"Asansol":["Burnpur","Kanyapur","Sen Raleigh"]},"Uttar Pradesh":{"Lucknow":["Hazratganj","Gomti Nagar","Alambagh","Aminabad","Indira Nagar"],"Kanpur":["Civil Lines","Kakadeo","Kidwai Nagar","Swaroop Nagar"],"Ghaziabad":["Indirapuram","Vaishali","Kaushambi","Raj Nagar"],"Agra":["Taj Ganj","Civil Lines","Kamla Nagar"],"Varanasi":["Cantonment","Lanka","Sigra","Bhelupur"],"Noida":["Sector 18","Sector 62","Sector 15","Sector 50"]},"Gujarat":{"Ahmedabad":["Satellite","Naranpura","Vastrapur","Maninagar","Bopal"],"Surat":["Adajan","Vesu","Athwa","Katargam"],"Vadodara":["Alkapuri","Akota","Maneja","Gotri"],"Rajkot":["Raiya Road","University Road","Kalawad Road"]},"Rajasthan":{"Jaipur":["Malviya Nagar","Vaishali Nagar","Mansarovar","C Scheme","Tonk Road"],"Jodhpur":["Ratanada","Shastri Nagar","Paota"],"Udaipur":["Fateh Sagar","Hiran Magri","Sector 11"],"Kota":["Vigyan Nagar","Dadabari","Talwandi"]},"Madhya Pradesh":{"Indore":["Vijay Nagar","South Tukoganj","MR 10","Palasia"],"Bhopal":["MP Nagar","Arera Colony","Kolar","Bawadiya Kalan"],"Jabalpur":["Napier Town","Civil Lines","Vijay Nagar"],"Gwalior":["Lashkar","Morar","City Centre"]},"Telangana":{"Hyderabad":["Banjara Hills","Jubilee Hills","Madhapur","Gachibowli","Kondapur","Begumpet","Secunderabad"],"Warangal":["Hanumakonda","Kazipet","Hanamkonda"],"Nizamabad":["Armoor","Bodhan"]},"Andhra Pradesh":{"Visakhapatnam":["MVP Colony","Madhurawada","Gajuwaka","Dwaraka Nagar"],"Vijayawada":["Governorpet","MG Road","Benz Circle","Patamata"],"Guntur":["Arundelpet","Brodipet","Lakshmipuram"],"Tirupati":["Renigunta","Tiruchanoor"]},"Kerala":{"Thiruvananthapuram":["Pattom","Vazhuthacaud","Kowdiar","Sasthamangalam"],"Kochi":["Edappally","Kakkanad","Palarivattom","Marine Drive"],"Kozhikode":["Mavoor Road","West Hill","Palazhi"],"Thrissur":["Swaraj Round","East Fort","Punkunnam"]},"Punjab":{"Ludhiana":["Civil Lines","Sarabha Nagar","Model Town"],"Amritsar":["Ranjit Avenue","Lawrence Road","Majitha Road"],"Jalandhar":["Model Town","Civil Lines","Rama Mandi"],"Patiala":["Mall Road","Tripuri"]},"Haryana":{"Gurgaon":["DLF Phase 1-5","Sector 56","Sohna Road","MG Road"],"Faridabad":["Sector 16","NIT","Old Faridabad"],"Panipat":["GT Road","Model Town"],"Ambala":["Ambala Cantt","Ambala City"]},"Bihar":{"Patna":["Boring Road","Kankarbagh","Danapur","Raja Bazar"],"Gaya":["Civil Lines","City Centre"],"Bhagalpur":["Adampur","Tilka Manjhi"],"Muzaffarpur":["Mithanpura","Brahmpura"]},"Odisha":{"Bhubaneswar":["Kharavel Nagar","Saheed Nagar","Chandrasekharpur","Patia"],"Cuttack":["Link Road","Buxi Bazaar","Jobra"],"Rourkela":["Civil Township","Panposh Road"]},"Assam":{"Guwahati":["Paltan Bazaar","Fancy Bazaar","Ulubari","Christian Basti"],"Dibrugarh":["Chowkidinghee","Mancotta Road"],"Silchar":["Trunk Road","Ambicapatty"]},"Jharkhand":{"Ranchi":["Doranda","Lalpur","Hinoo","Morabadi"],"Jamshedpur":["Bistupur","Sakchi","Sonari"],"Dhanbad":["Bank More","Hirapur"]},"Chhattisgarh":{"Raipur":["Civil Lines","Pandri","Telibandha"],"Bhilai":["Nehru Nagar","Sector 1","Smriti Nagar"],"Bilaspur":["Vyapar Vihar","Mangla"]}};

function initLocationSelectors() {
  const countrySelect = document.getElementById('country');
  const stateSelect = document.getElementById('state');
  const districtSelect = document.getElementById('district');
  const citySelect = document.getElementById('city');
  
  if (!countrySelect) return;
  
  // Load states on page load for India
  if (countrySelect.value === 'India') {
    loadStates(stateSelect);
  }
  
  countrySelect.addEventListener('change', () => {
    const country = countrySelect.value;
    if (country === 'India') {
      loadStates(stateSelect);
    }
    clearSelectOptions(districtSelect);
    clearSelectOptions(citySelect);
  });
  
  if (stateSelect) {
    stateSelect.addEventListener('change', () => {
      const state = stateSelect.value;
      if (state && INDIA_LOCATIONS[state]) {
        loadDistricts(state, districtSelect);
      }
      clearSelectOptions(citySelect);
    });
  }
  
  if (districtSelect) {
    districtSelect.addEventListener('change', () => {
      const state = stateSelect.value;
      const district = districtSelect.value;
      if (district && INDIA_LOCATIONS[state] && INDIA_LOCATIONS[state][district]) {
        loadCities(state, district, citySelect);
      }
    });
  }
}

// Fetch states from embedded data
function loadStates(stateSelect) {
  if (!stateSelect) return;
  
  try {
    clearSelectOptions(stateSelect);
    stateSelect.disabled = false;
    
    // Get all states and sort alphabetically
    const states = Object.keys(INDIA_LOCATIONS).sort();
    
    states.forEach(state => {
      const option = document.createElement('option');
      option.value = state;
      option.textContent = state;
      stateSelect.appendChild(option);
    });
    
  } catch (error) {
    console.error('Error loading states:', error);
    clearSelectOptions(stateSelect);
    const errorOption = document.createElement('option');
    errorOption.value = '';
    errorOption.textContent = 'Error loading states';
    stateSelect.appendChild(errorOption);
  }
}

// Fetch districts from embedded data
function loadDistricts(stateName, districtSelect) {
  if (!districtSelect || !INDIA_LOCATIONS[stateName]) return;
  
  try {
    clearSelectOptions(districtSelect);
    districtSelect.disabled = false;
    
    // Get all districts for the state and sort alphabetically
    const districts = Object.keys(INDIA_LOCATIONS[stateName]).sort();
    
    districts.forEach(district => {
      const option = document.createElement('option');
      option.value = district;
      option.textContent = district;
      districtSelect.appendChild(option);
    });
    
  } catch (error) {
    console.error('Error loading districts:', error);
    clearSelectOptions(districtSelect);
    const errorOption = document.createElement('option');
    errorOption.value = '';
    errorOption.textContent = 'Error loading districts';
    districtSelect.appendChild(errorOption);
  }
}

// Fetch cities/localities from embedded data
function loadCities(stateName, districtName, citySelect) {
  if (!citySelect || !INDIA_LOCATIONS[stateName] || !INDIA_LOCATIONS[stateName][districtName]) return;
  
  try {
    clearSelectOptions(citySelect);
    citySelect.disabled = false;
    
    // Get all cities for the district and sort alphabetically
    const cities = [...INDIA_LOCATIONS[stateName][districtName]].sort();
    
    cities.forEach(city => {
      const option = document.createElement('option');
      option.value = city;
      option.textContent = city;
      citySelect.appendChild(option);
    });
    
  } catch (error) {
    console.error('Error loading cities:', error);
    clearSelectOptions(citySelect);
    const errorOption = document.createElement('option');
    errorOption.value = '';
    errorOption.textContent = 'Error loading cities';
    citySelect.appendChild(errorOption);
  }
}

function clearSelectOptions(selectElement) {
  if (!selectElement) return;
  selectElement.innerHTML = '<option value="">Select...</option>';
  selectElement.disabled = true;
}

// ========== Smooth Scrolling ==========
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// ========== Local Storage Utilities ==========
function saveToLocalStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Error saving to localStorage:', e);
  }
}

function loadFromLocalStorage(key) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (e) {
    console.error('Error loading from localStorage:', e);
    return null;
  }
}

// ========== Active Navigation Link ==========
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ========== Password Strength Indicator ==========
function initPasswordStrength() {
  const passwordInput = document.getElementById('password');
  const strengthIndicator = document.getElementById('passwordStrength');
  
  if (!passwordInput || !strengthIndicator) return;
  
  passwordInput.addEventListener('input', () => {
    const password = passwordInput.value;
    const strength = calculatePasswordStrength(password);
    
    strengthIndicator.className = `password-strength strength-${strength.level}`;
    strengthIndicator.textContent = strength.text;
  });
}

function calculatePasswordStrength(password) {
  if (password.length === 0) {
    return { level: 'none', text: '' };
  }
  
  let score = 0;
  
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;
  
  if (score <= 2) {
    return { level: 'weak', text: 'Weak password' };
  } else if (score <= 4) {
    return { level: 'medium', text: 'Medium strength' };
  } else {
    return { level: 'strong', text: 'Strong password' };
  }
}

// ========== Initialize on Page Load ==========
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initModals();
  initSmoothScrolling();
  setActiveNavLink();
  initLocationSelectors();
  initDonorSearch();
  updateDonorAvailability();
  initPasswordStrength();
  
  // Initialize form validation for all forms
  document.querySelectorAll('form[data-validate]').forEach(form => {
    validateForm(form.id);
  });
  
  console.log('✅ NearbyDonor initialized successfully');
});
