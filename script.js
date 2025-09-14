// Application State
let currentPage = 'dashboard';
let patients = [
  {
    id: 1,
    name: "Rajesh Kumar",
    age: 45,
    gender: "Male",
    contact: "+91 98765 43210",
    email: "rajesh@email.com",
    dosha: "Vata-Pitta",
    lastVisit: "2024-01-15",
    status: "Active",
    address: "Delhi, India",
    currentSymptoms: "Joint pain, anxiety",
    healthHistory: "Diabetes, Hypertension",
    medications: "Metformin, Lisinopril",
    allergies: "None known"
  },
  {
    id: 2,
    name: "Priya Sharma",
    age: 32,
    gender: "Female",
    contact: "+91 87654 32109",
    email: "priya@email.com",
    dosha: "Kapha",
    lastVisit: "2024-01-18",
    status: "Follow-up",
    address: "Mumbai, India",
    currentSymptoms: "Weight gain, lethargy",
    healthHistory: "Thyroid issues",
    medications: "Levothyroxine",
    allergies: "Shellfish"
  },
  {
    id: 3,
    name: "Amit Patel",
    age: 28,
    gender: "Male",
    contact: "+91 76543 21098",
    email: "amit@email.com",
    dosha: "Pitta",
    lastVisit: "2024-01-20",
    status: "Active",
    address: "Ahmedabad, India",
    currentSymptoms: "Acidity, irritability",
    healthHistory: "GERD",
    medications: "Pantoprazole",
    allergies: "Penicillin"
  },
  {
    id: 4,
    name: "Sunita Rani",
    age: 55,
    gender: "Female",
    contact: "+91 65432 10987",
    email: "sunita@email.com",
    dosha: "Vata-Kapha",
    lastVisit: "2024-01-12",
    status: "Completed",
    address: "Jaipur, India",
    currentSymptoms: "Arthritis, sleep issues",
    healthHistory: "Osteoarthritis",
    medications: "Diclofenac",
    allergies: "NSAIDs"
  }
];

const medicines = [
  {
    id: 1,
    name: "Triphala Churna",
    type: "Classical Formulation",
    description: "Traditional digestive tonic and detoxifier",
    dosage: "1-2 tsp with warm water before bed",
    dosha: ["Vata", "Pitta", "Kapha"],
    ingredients: "Amalaki, Bibhitaki, Haritaki",
    contraindications: "Pregnancy, acute diarrhea"
  },
  {
    id: 2,
    name: "Ashwagandha Churna",
    type: "Rasayana",
    description: "Adaptogenic herb for stress and vitality",
    dosage: "1/2 tsp twice daily with milk",
    dosha: ["Vata", "Kapha"],
    ingredients: "Withania somnifera root powder",
    contraindications: "Hyperthyroidism, pregnancy"
  },
  {
    id: 3,
    name: "Brahmi Ghrita",
    type: "Medicated Ghee",
    description: "Brain tonic for memory and concentration",
    dosage: "1 tsp morning on empty stomach",
    dosha: ["Vata", "Pitta"],
    ingredients: "Brahmi, Cow ghee, Shankhpushpi",
    contraindications: "High cholesterol, obesity"
  },
  {
    id: 4,
    name: "Trikatu Churna",
    type: "Classical Formulation",
    description: "Digestive fire enhancer and expectorant",
    dosage: "1/4 tsp with honey before meals",
    dosha: ["Kapha", "Vata"],
    ingredients: "Pippali, Maricha, Shunthi",
    contraindications: "Pitta disorders, ulcers"
  },
  {
    id: 5,
    name: "Saraswatarishta",
    type: "Fermented Preparation",
    description: "Brain tonic and memory enhancer",
    dosage: "15-30ml twice daily after meals",
    dosha: ["Vata", "Pitta"],
    ingredients: "Brahmi, Shankhpushpi, Vacha",
    contraindications: "Diabetes, liver disorders"
  },
  {
    id: 6,
    name: "Hingwashtak Churna",
    type: "Digestive Formula",
    description: "Carminative and digestive stimulant",
    dosage: "1/2 tsp with warm water after meals",
    dosha: ["Vata", "Kapha"],
    ingredients: "Hing, Jeera, Ajwain, Pippali",
    contraindications: "Pregnancy, bleeding disorders"
  }
];

// Dosha characteristics data
const doshaCharacteristics = {
  'Vata': {
    traits: 'Creative, energetic, quick thinking, prone to anxiety and dryness',
    recommendations: 'Regular routines, warm foods, adequate rest, oil massage',
    imbalances: 'Anxiety, insomnia, digestive issues, joint pain'
  },
  'Pitta': {
    traits: 'Intelligent, focused, competitive, prone to heat and irritability',
    recommendations: 'Cool foods, moderate exercise, stress management, avoid excess heat',
    imbalances: 'Anger, inflammation, acidity, skin problems'
  },
  'Kapha': {
    traits: 'Calm, stable, loving, prone to lethargy and weight gain',
    recommendations: 'Regular exercise, light foods, stimulating activities, dry massage',
    imbalances: 'Weight gain, depression, congestion, slow metabolism'
  }
};

// Diet recommendations by season and dosha
const dietRecommendations = {
  spring: {
    Vata: ['Light warming foods', 'Cooked vegetables', 'Warm spices', 'Avoid raw foods'],
    Pitta: ['Cool, sweet foods', 'Fresh fruits', 'Bitter greens', 'Avoid spicy foods'],
    Kapha: ['Light, dry foods', 'Pungent spices', 'Avoid dairy', 'Stimulating foods']
  },
  summer: {
    Vata: ['Cooling foods', 'Sweet fruits', 'Adequate hydration', 'Avoid excessive heat'],
    Pitta: ['Very cooling foods', 'Sweet and bitter tastes', 'Coconut water', 'Avoid hot spices'],
    Kapha: ['Light foods', 'Bitter vegetables', 'Moderate cooling', 'Avoid heavy foods']
  },
  monsoon: {
    Vata: ['Warm, cooked foods', 'Ginger tea', 'Avoid cold drinks', 'Nourishing soups'],
    Pitta: ['Mild warming foods', 'Fresh vegetables', 'Herbal teas', 'Avoid fermented foods'],
    Kapha: ['Warm, light foods', 'Digestive spices', 'Hot beverages', 'Avoid dairy']
  },
  autumn: {
    Vata: ['Warm, moist foods', 'Root vegetables', 'Healthy fats', 'Regular meal times'],
    Pitta: ['Cooling foods', 'Sweet fruits', 'Avoid excess heat', 'Calming herbs'],
    Kapha: ['Warming foods', 'Stimulating spices', 'Light meals', 'Avoid sweets']
  },
  winter: {
    Vata: ['Warm, oily foods', 'Hot beverages', 'Nourishing meals', 'Avoid cold foods'],
    Pitta: ['Warming foods', 'Sweet tastes', 'Moderate spices', 'Avoid overheating'],
    Kapha: ['Hot, light foods', 'Pungent spices', 'Stimulating meals', 'Avoid heavy foods']
  }
};

// Utility Functions
function showToast(message, type = 'success') {
  const toastContainer = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div style="font-weight: 500; margin-bottom: 0.25rem;">
      ${type === 'success' ? 'Success' : 'Error'}
    </div>
    <div style="font-size: 0.875rem; color: var(--muted-foreground);">
      ${message}
    </div>
  `;
  
  toastContainer.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

function generateDoshaDistribution() {
  // Simple algorithm to generate random but realistic dosha percentages
  const base = Math.random() * 20 + 30; // 30-50%
  const secondary = Math.random() * 20 + 20; // 20-40%
  const tertiary = 100 - base - secondary;
  
  const doshas = ['Vata', 'Pitta', 'Kapha'];
  const shuffled = doshas.sort(() => Math.random() - 0.5);
  
  return {
    [shuffled[0]]: Math.round(base),
    [shuffled[1]]: Math.round(secondary),
    [shuffled[2]]: Math.round(tertiary)
  };
}

function getDominantDosha(distribution) {
  return Object.keys(distribution).reduce((a, b) => 
    distribution[a] > distribution[b] ? a : b
  );
}

// Navigation Functions
function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  
  // Show selected page
  document.getElementById(`${pageId}-page`).classList.add('active');
  
  // Update active nav item
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
  });
  document.querySelector(`[data-page="${pageId}"]`).classList.add('active');
  
  currentPage = pageId;
  
  // Initialize page-specific functionality
  if (pageId === 'patient-list') {
    renderPatientsTable();
  } else if (pageId === 'dosha-analysis') {
    populateAnalysisPatientSelect();
  } else if (pageId === 'diet-planning') {
    populateDietPatientSelect();
  } else if (pageId === 'medicine-library') {
    renderMedicinesGrid();
  }
}

// Patient Management Functions
function renderPatientsTable() {
  const tbody = document.getElementById('patients-tbody');
  const searchTerm = document.getElementById('patient-search').value.toLowerCase();
  const statusFilter = document.getElementById('status-filter').value;
  
  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm) ||
                         patient.contact.includes(searchTerm) ||
                         patient.email.toLowerCase().includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || patient.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });
  
  tbody.innerHTML = filteredPatients.map(patient => `
    <tr>
      <td>
        <div>
          <p style="font-weight: 500; margin-bottom: 0.25rem;">${patient.name}</p>
          <p style="font-size: 0.875rem; color: var(--muted-foreground);">
            ${patient.age} years, ${patient.gender}
          </p>
        </div>
      </td>
      <td>
        <div>
          <p style="font-size: 0.875rem;">${patient.contact}</p>
          <p style="font-size: 0.875rem; color: var(--muted-foreground);">${patient.email}</p>
        </div>
      </td>
      <td>
        <span class="dosha-badge ${patient.dosha.toLowerCase().replace('-', ' ')}">${patient.dosha}</span>
      </td>
      <td>${patient.lastVisit}</td>
      <td>
        <span class="status-badge ${patient.status.toLowerCase().replace('-', '')}">${patient.status}</span>
      </td>
      <td style="text-align: right;">
        <button class="btn" style="padding: 0.5rem; margin-right: 0.5rem;">👁️</button>
        <button class="btn" style="padding: 0.5rem;">✏️</button>
      </td>
    </tr>
  `).join('');
  
  if (filteredPatients.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 2rem;">
          <div>
            <div style="font-size: 3rem; margin-bottom: 1rem;">👥</div>
            <p style="color: var(--muted-foreground);">No patients found matching your criteria</p>
          </div>
        </td>
      </tr>
    `;
  }
}

function populateAnalysisPatientSelect() {
  const select = document.getElementById('analysis-patient-select');
  select.innerHTML = '<option value="">Choose a patient for analysis</option>' +
    patients.map(patient => 
      `<option value="${patient.id}">${patient.name} (${patient.age}y, ${patient.gender})</option>`
    ).join('');
}

function populateDietPatientSelect() {
  const select = document.getElementById('diet-patient-select');
  select.innerHTML = '<option value="">Choose a patient</option>' +
    patients.map(patient => 
      `<option value="${patient.id}">${patient.name} (${patient.dosha})</option>`
    ).join('');
}

function renderMedicinesGrid() {
  const grid = document.getElementById('medicines-grid');
  const searchTerm = document.getElementById('medicine-search').value.toLowerCase();
  const doshaFilter = document.getElementById('dosha-filter').value;
  
  const filteredMedicines = medicines.filter(medicine => {
    const matchesSearch = medicine.name.toLowerCase().includes(searchTerm) ||
                         medicine.description.toLowerCase().includes(searchTerm) ||
                         medicine.ingredients.toLowerCase().includes(searchTerm);
    const matchesDosha = doshaFilter === 'all' || 
                        medicine.dosha.some(d => d.toLowerCase() === doshaFilter);
    return matchesSearch && matchesDosha;
  });
  
  grid.innerHTML = filteredMedicines.map(medicine => `
    <div class="medicine-card">
      <h4>${medicine.name}</h4>
      <p class="medicine-type">${medicine.type}</p>
      <div class="medicine-details">
        <p><strong>Description:</strong> ${medicine.description}</p>
        <p><strong>Dosage:</strong> ${medicine.dosage}</p>
        <p><strong>Ingredients:</strong> ${medicine.ingredients}</p>
        <p><strong>Contraindications:</strong> ${medicine.contraindications}</p>
      </div>
      <div class="medicine-tags">
        ${medicine.dosha.map(dosha => 
          `<span class="medicine-tag dosha-badge ${dosha.toLowerCase()}">${dosha}</span>`
        ).join('')}
      </div>
    </div>
  `).join('');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
  // Navigation
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const pageId = this.getAttribute('data-page');
      showPage(pageId);
    });
  });
  
  // Patient Registration Form
  document.getElementById('patient-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const patientData = {};
    
    for (let [key, value] of formData.entries()) {
      patientData[key] = value;
    }
    
    // Validation
    if (!patientData.name || !patientData.age || !patientData.gender || !patientData.contact) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }
    
    // Generate new patient
    const newPatient = {
      id: patients.length + 1,
      name: patientData.name,
      age: parseInt(patientData.age),
      gender: patientData.gender,
      contact: patientData.contact,
      email: patientData.email || '',
      address: patientData.address || '',
      currentSymptoms: patientData.currentSymptoms || '',
      healthHistory: patientData.healthHistory || '',
      medications: patientData.medications || '',
      allergies: patientData.allergies || '',
      dosha: 'Pending Analysis',
      lastVisit: new Date().toISOString().split('T')[0],
      status: 'Active'
    };
    
    patients.push(newPatient);
    
    showToast(`${patientData.name} has been registered successfully.`);
    
    // Reset form
    this.reset();
  });
  
  // Patient List Search and Filter
  document.getElementById('patient-search').addEventListener('input', renderPatientsTable);
  document.getElementById('status-filter').addEventListener('change', renderPatientsTable);
  
  // Dosha Analysis
  document.getElementById('analysis-patient-select').addEventListener('change', function() {
    const patientId = parseInt(this.value);
    const resultsDiv = document.getElementById('dosha-results');
    
    if (!patientId) {
      resultsDiv.style.display = 'none';
      return;
    }
    
    const patient = patients.find(p => p.id === patientId);
    if (!patient) return;
    
    // Generate dosha analysis
    const doshaDistribution = generateDoshaDistribution();
    const dominantDosha = getDominantDosha(doshaDistribution);
    
    // Update patient's dosha if it was pending
    if (patient.dosha === 'Pending Analysis') {
      patient.dosha = dominantDosha;
    }
    
    // Update UI
    document.getElementById('vata-percentage').textContent = `${doshaDistribution.Vata}%`;
    document.getElementById('pitta-percentage').textContent = `${doshaDistribution.Pitta}%`;
    document.getElementById('kapha-percentage').textContent = `${doshaDistribution.Kapha}%`;
    
    const dominantDoshaInfo = doshaCharacteristics[dominantDosha];
    document.getElementById('dominant-dosha-info').innerHTML = `
      <h4 style="color: var(--${dominantDosha.toLowerCase()}); margin-bottom: 1rem;">
        Dominant Dosha: ${dominantDosha}
      </h4>
      <p><strong>Characteristics:</strong> ${dominantDoshaInfo.traits}</p>
      <p><strong>Recommendations:</strong> ${dominantDoshaInfo.recommendations}</p>
      <p><strong>Common Imbalances:</strong> ${dominantDoshaInfo.imbalances}</p>
    `;
    
    resultsDiv.style.display = 'block';
  });
  
  // Diet Planning
  document.getElementById('generate-diet-btn').addEventListener('click', function() {
    const patientId = parseInt(document.getElementById('diet-patient-select').value);
    const season = document.getElementById('season-select').value;
    const resultsDiv = document.getElementById('diet-plan-results');
    
    if (!patientId) {
      showToast('Please select a patient first.', 'error');
      return;
    }
    
    const patient = patients.find(p => p.id === patientId);
    if (!patient) return;
    
    // Get primary dosha
    const primaryDosha = patient.dosha.split('-')[0];
    const recommendations = dietRecommendations[season][primaryDosha] || [];
    
    document.getElementById('diet-recommendations').innerHTML = `
      <div class="diet-category">
        <h4>Recommended for ${patient.name} (${patient.dosha}) - ${season.charAt(0).toUpperCase() + season.slice(1)} Season</h4>
        <div class="diet-items">
          ${recommendations.map(item => `<span class="diet-item">${item}</span>`).join('')}
        </div>
      </div>
    `;
    
    resultsDiv.style.display = 'block';
    showToast('Diet plan generated successfully!');
  });
  
  // Medicine Library Search and Filter
  document.getElementById('medicine-search').addEventListener('input', renderMedicinesGrid);
  document.getElementById('dosha-filter').addEventListener('change', renderMedicinesGrid);
  
  // Initialize default page
  showPage(currentPage);
});

// Hash-based routing
window.addEventListener('hashchange', function() {
  const hash = window.location.hash.substring(1);
  if (hash && document.getElementById(`${hash}-page`)) {
    showPage(hash);
  }
});

// Initialize hash routing
if (window.location.hash) {
  const hash = window.location.hash.substring(1);
  if (document.getElementById(`${hash}-page`)) {
    showPage(hash);
  }
}