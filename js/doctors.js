// Doctors Page Logic

const DoctorsPage = {
    currentDoctors: [],
    filteredDoctors: [],

    // Initialize the doctors page
    init() {
        this.loadDoctors();
        this.updateDashboard();
        this.setupEventListeners();
        this.checkUrlParams();
    },

    // Load all doctors
    loadDoctors() {
        const doctors = Storage.getDoctors();
        this.currentDoctors = doctors;
        this.filteredDoctors = doctors;
        this.renderDoctors(this.filteredDoctors);
    },

    // Render doctors to the grid
    renderDoctors(doctors) {
        const grid = document.getElementById('doctorsGrid');
        const noResults = document.getElementById('noResults');
        
        if (!grid) return;
        
        if (doctors.length === 0) {
            grid.innerHTML = '';
            noResults.style.display = 'block';
            return;
        }
        
        noResults.style.display = 'none';
        
        grid.innerHTML = doctors.map(doctor => `
            <div class="col-md-6 col-lg-4 fade-in">
                <div class="card h-100 border-0 shadow-sm doctor-card">
                    <div class="position-relative">
                        <img src="${doctor.image}" class="card-img-top" alt="${doctor.name}">
                        <button class="btn-favorite ${Storage.isFavorite(doctor.id) ? 'active' : ''}" 
                                onclick="DoctorsPage.toggleFavorite(${doctor.id})" 
                                title="Add to favorites">
                            <i class="${Storage.isFavorite(doctor.id) ? 'fas' : 'far'} fa-heart"></i>
                        </button>
                    </div>
                    <div class="card-body">
                        <h5 class="doctor-name">${doctor.name}</h5>
                        <p class="doctor-specialization">${doctor.specialization}</p>
                        <div class="doctor-info">
                            <span><i class="fas fa-briefcase"></i>${doctor.experience} years</span>
                            <span class="rating">${UI.generateStars(doctor.rating)}</span>
                        </div>
                        <div class="doctor-info">
                            <span><i class="fas fa-graduation-cap"></i>${doctor.qualification}</span>
                        </div>
                        <div class="availability-badge ${doctor.availability ? 'availability-available' : 'availability-unavailable'}">
                            ${doctor.availability ? '<i class="fas fa-check-circle me-1"></i>Available Today' : '<i class="fas fa-times-circle me-1"></i>Unavailable Today'}
                        </div>
                        <div class="consultation-fee">$${doctor.fee}</div>
                        <div class="d-flex gap-2">
                            <button class="btn btn-book flex-grow-1" onclick="DoctorsPage.bookAppointment(${doctor.id})">
                                <i class="fas fa-calendar-plus me-2"></i>Book
                            </button>
                            <button class="btn btn-outline-primary" onclick="DoctorsPage.showProfile(${doctor.id})">
                                <i class="fas fa-info-circle"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    },

    // Update dashboard statistics
    updateDashboard() {
        const doctors = this.currentDoctors;
        
        document.getElementById('totalDoctors').textContent = doctors.length;
        document.getElementById('availableDoctors').textContent = doctors.filter(d => d.availability).length;
        
        const avgRating = doctors.reduce((sum, d) => sum + d.rating, 0) / doctors.length;
        document.getElementById('avgRating').textContent = avgRating.toFixed(1);
    },

    // Setup event listeners
    setupEventListeners() {
        // Search
        const searchInput = document.getElementById('searchDoctor');
        if (searchInput) {
            searchInput.addEventListener('input', UI.debounce((e) => {
                this.filterDoctors();
            }, 300));
        }

        // Filter by specialization
        const specializationFilter = document.getElementById('filterSpecialization');
        if (specializationFilter) {
            specializationFilter.addEventListener('change', () => this.filterDoctors());
        }

        // Filter by availability
        const availabilityFilter = document.getElementById('filterAvailability');
        if (availabilityFilter) {
            availabilityFilter.addEventListener('change', () => this.filterDoctors());
        }

        // Sort
        const sortSelect = document.getElementById('sortDoctors');
        if (sortSelect) {
            sortSelect.addEventListener('change', () => this.sortDoctors());
        }
    },

    // Filter doctors based on criteria
    filterDoctors() {
        const searchTerm = document.getElementById('searchDoctor').value.toLowerCase();
        const specialization = document.getElementById('filterSpecialization').value;
        const availability = document.getElementById('filterAvailability').value;

        this.filteredDoctors = this.currentDoctors.filter(doctor => {
            const matchesSearch = doctor.name.toLowerCase().includes(searchTerm) ||
                                 doctor.specialization.toLowerCase().includes(searchTerm);
            const matchesSpecialization = !specialization || doctor.specialization === specialization;
            const matchesAvailability = !availability || 
                (availability === 'available' && doctor.availability) ||
                (availability === 'unavailable' && !doctor.availability);

            return matchesSearch && matchesSpecialization && matchesAvailability;
        });

        this.sortDoctors();
    },

    // Sort doctors
    sortDoctors() {
        const sortBy = document.getElementById('sortDoctors').value;

        this.filteredDoctors.sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'rating':
                    return b.rating - a.rating;
                case 'experience':
                    return b.experience - a.experience;
                case 'fee':
                    return a.fee - b.fee;
                default:
                    return 0;
            }
        });

        this.renderDoctors(this.filteredDoctors);
    },

    // Toggle favorite
    toggleFavorite(doctorId) {
        if (Storage.isFavorite(doctorId)) {
            Storage.removeFavorite(doctorId);
            UI.showToast('Removed from favorites', 'info');
        } else {
            Storage.addFavorite(doctorId);
            UI.showToast('Added to favorites', 'success');
        }
        this.renderDoctors(this.filteredDoctors);
    },

    // Book appointment
    bookAppointment(doctorId) {
        window.location.href = `book.html?doctor=${doctorId}`;
    },

    // Show doctor profile modal
    showProfile(doctorId) {
        const doctor = Storage.getDoctorById(doctorId);
        if (!doctor) return;

        const modal = new bootstrap.Modal(document.getElementById('doctorProfileModal'));
        const modalTitle = document.getElementById('doctorModalTitle');
        const modalBody = document.getElementById('doctorModalBody');
        const modalBookBtn = document.getElementById('modalBookBtn');

        modalTitle.textContent = doctor.name;
        modalBody.innerHTML = `
            <div class="text-center">
                <img src="${doctor.image}" class="doctor-profile-img" alt="${doctor.name}">
                <h4 class="mb-2">${doctor.name}</h4>
                <p class="text-primary fw-bold mb-3">${doctor.specialization}</p>
            </div>
            <div class="doctor-profile-details">
                <div class="doctor-profile-detail">
                    <label>Experience</label>
                    <span>${doctor.experience} years</span>
                </div>
                <div class="doctor-profile-detail">
                    <label>Qualification</label>
                    <span>${doctor.qualification}</span>
                </div>
                <div class="doctor-profile-detail">
                    <label>Rating</label>
                    <span>${UI.generateStars(doctor.rating)} (${doctor.rating})</span>
                </div>
                <div class="doctor-profile-detail">
                    <label>Consultation Fee</label>
                    <span>$${doctor.fee}</span>
                </div>
                <div class="doctor-profile-detail">
                    <label>Availability</label>
                    <span class="${doctor.availability ? 'available' : 'unavailable'}">
                        ${doctor.availability ? 'Available Today' : 'Unavailable Today'}
                    </span>
                </div>
            </div>
            <div class="mt-3">
                <h6>About</h6>
                <p class="text-muted">${doctor.description}</p>
            </div>
        `;

        modalBookBtn.onclick = () => {
            modal.hide();
            this.bookAppointment(doctorId);
        };

        modal.show();
    },

    // Check URL parameters for pre-selected filters
    checkUrlParams() {
        const urlParams = new URLSearchParams(window.location.search);
        const specialization = urlParams.get('specialization');
        
        if (specialization) {
            const filter = document.getElementById('filterSpecialization');
            if (filter) {
                filter.value = specialization;
                this.filterDoctors();
            }
        }
    }
};

// Initialize doctors page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    DoctorsPage.init();
});
