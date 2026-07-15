// Main Application Logic for Home Page

const App = {
    // Initialize the application
    init() {
        this.loadFeaturedDoctors();
        this.setupEventListeners();
    },

    // Load featured doctors on home page
    loadFeaturedDoctors() {
        const doctors = Storage.getDoctors();
        const featuredContainer = document.getElementById('featuredDoctors');
        
        if (!featuredContainer) return;
        
        // Get first 4 doctors as featured
        const featuredDoctors = doctors.slice(0, 4);
        
        featuredContainer.innerHTML = featuredDoctors.map(doctor => `
            <div class="col-md-6 col-lg-3">
                <div class="card h-100 border-0 shadow-sm doctor-card">
                    <div class="position-relative">
                        <img src="${doctor.image}" class="card-img-top" alt="${doctor.name}">
                        <button class="btn-favorite ${Storage.isFavorite(doctor.id) ? 'active' : ''}" 
                                onclick="App.toggleFavorite(${doctor.id})" 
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
                        <a href="book.html?doctor=${doctor.id}" class="btn btn-book">
                            <i class="fas fa-calendar-plus me-2"></i>Book Appointment
                        </a>
                    </div>
                </div>
            </div>
        `).join('');
    },

    // Toggle favorite doctor
    toggleFavorite(doctorId) {
        if (Storage.isFavorite(doctorId)) {
            Storage.removeFavorite(doctorId);
            UI.showToast('Removed from favorites', 'info');
        } else {
            Storage.addFavorite(doctorId);
            UI.showToast('Added to favorites', 'success');
        }
        this.loadFeaturedDoctors();
    },

    // Setup event listeners
    setupEventListeners() {
        // Theme toggle is handled in ui.js
        // Additional event listeners can be added here
    },

    // Get URL parameter
    getUrlParameter(name) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(name);
    }
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
