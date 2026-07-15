// Local Storage Management for Hospital Appointment Booking System

const Storage = {
    // Doctor Data
    doctors: [
        {
            id: 1,
            name: "Dr. James Wilson",
            specialization: "Cardiology",
            experience: 15,
            qualification: "MD, FACC",
            rating: 4.9,
            fee: 150,
            availability: true,
            image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400",
            description: "Expert in interventional cardiology with over 15 years of experience."
        },
        {
            id: 2,
            name: "Dr. Sarah Chen",
            specialization: "Neurology",
            experience: 12,
            qualification: "MD, PhD",
            rating: 4.8,
            fee: 180,
            availability: true,
            image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400",
            description: "Specialized in treating neurological disorders and brain injuries."
        },
        {
            id: 3,
            name: "Dr. Michael Brown",
            specialization: "Pediatrics",
            experience: 10,
            qualification: "MD, FAAP",
            rating: 4.9,
            fee: 120,
            availability: true,
            image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400",
            description: "Dedicated to providing compassionate care for children of all ages."
        },
        {
            id: 4,
            name: "Dr. Emily Davis",
            specialization: "Orthopedics",
            experience: 18,
            qualification: "MD, FAAOS",
            rating: 4.7,
            fee: 200,
            availability: false,
            image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400",
            description: "Expert in joint replacement and sports medicine."
        },
        {
            id: 5,
            name: "Dr. Robert Taylor",
            specialization: "Dermatology",
            experience: 8,
            qualification: "MD, FAAD",
            rating: 4.6,
            fee: 100,
            availability: true,
            image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400",
            description: "Specialized in treating skin conditions and cosmetic dermatology."
        },
        {
            id: 6,
            name: "Dr. Lisa Anderson",
            specialization: "Dentistry",
            experience: 11,
            qualification: "DDS",
            rating: 4.8,
            fee: 80,
            availability: true,
            image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400",
            description: "Expert in general dentistry and cosmetic procedures."
        },
        {
            id: 7,
            name: "Dr. David Martinez",
            specialization: "ENT",
            experience: 14,
            qualification: "MD, FACS",
            rating: 4.7,
            fee: 130,
            availability: true,
            image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400",
            description: "Specialized in ear, nose, and throat disorders."
        },
        {
            id: 8,
            name: "Dr. Jennifer White",
            specialization: "General Physician",
            experience: 9,
            qualification: "MD",
            rating: 4.9,
            fee: 90,
            availability: true,
            image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400",
            description: "Comprehensive primary care physician with focus on preventive medicine."
        }
    ],

    // Initialize storage with default data
    init() {
        if (!localStorage.getItem('medicare_doctors')) {
            localStorage.setItem('medicare_doctors', JSON.stringify(this.doctors));
        }
        if (!localStorage.getItem('medicare_appointments')) {
            localStorage.setItem('medicare_appointments', JSON.stringify([]));
        }
        if (!localStorage.getItem('medicare_favorites')) {
            localStorage.setItem('medicare_favorites', JSON.stringify([]));
        }
        if (!localStorage.getItem('medicare_theme')) {
            localStorage.setItem('medicare_theme', 'light');
        }
    },

    // Get all doctors
    getDoctors() {
        return JSON.parse(localStorage.getItem('medicare_doctors')) || this.doctors;
    },

    // Get doctor by ID
    getDoctorById(id) {
        const doctors = this.getDoctors();
        return doctors.find(doc => doc.id === parseInt(id));
    },

    // Get all appointments
    getAppointments() {
        return JSON.parse(localStorage.getItem('medicare_appointments')) || [];
    },

    // Save appointment
    saveAppointment(appointment) {
        const appointments = this.getAppointments();
        appointment.id = Date.now();
        appointment.status = 'confirmed';
        appointment.createdAt = new Date().toISOString();
        appointments.push(appointment);
        localStorage.setItem('medicare_appointments', JSON.stringify(appointments));
        return appointment;
    },

    // Update appointment
    updateAppointment(id, updatedData) {
        const appointments = this.getAppointments();
        const index = appointments.findIndex(apt => apt.id === parseInt(id));
        if (index !== -1) {
            appointments[index] = { ...appointments[index], ...updatedData };
            localStorage.setItem('medicare_appointments', JSON.stringify(appointments));
            return appointments[index];
        }
        return null;
    },

    // Cancel appointment
    cancelAppointment(id) {
        return this.updateAppointment(id, { status: 'cancelled' });
    },

    // Delete appointment
    deleteAppointment(id) {
        const appointments = this.getAppointments();
        const filtered = appointments.filter(apt => apt.id !== parseInt(id));
        localStorage.setItem('medicare_appointments', JSON.stringify(filtered));
    },

    // Get favorites
    getFavorites() {
        return JSON.parse(localStorage.getItem('medicare_favorites')) || [];
    },

    // Add to favorites
    addFavorite(doctorId) {
        const favorites = this.getFavorites();
        if (!favorites.includes(doctorId)) {
            favorites.push(doctorId);
            localStorage.setItem('medicare_favorites', JSON.stringify(favorites));
        }
    },

    // Remove from favorites
    removeFavorite(doctorId) {
        const favorites = this.getFavorites();
        const filtered = favorites.filter(id => id !== doctorId);
        localStorage.setItem('medicare_favorites', JSON.stringify(filtered));
    },

    // Check if doctor is favorite
    isFavorite(doctorId) {
        const favorites = this.getFavorites();
        return favorites.includes(doctorId);
    },

    // Get theme
    getTheme() {
        return localStorage.getItem('medicare_theme') || 'light';
    },

    // Set theme
    setTheme(theme) {
        localStorage.setItem('medicare_theme', theme);
    },

    // Clear all data (for testing)
    clearAll() {
        localStorage.removeItem('medicare_doctors');
        localStorage.removeItem('medicare_appointments');
        localStorage.removeItem('medicare_favorites');
        localStorage.removeItem('medicare_theme');
        this.init();
    }
};

// Initialize storage on load
Storage.init();
