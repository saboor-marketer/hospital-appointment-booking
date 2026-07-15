// Booking Page Logic

const BookingPage = {
    selectedDoctor: null,

    // Initialize the booking page
    init() {
        this.loadDoctors();
        this.checkUrlParams();
        this.setupEventListeners();
        this.setupFormValidation();
    },

    // Load doctors into select dropdown
    loadDoctors() {
        const doctors = Storage.getDoctors();
        const select = document.getElementById('doctorSelect');
        
        if (!select) return;
        
        doctors.forEach(doctor => {
            const option = document.createElement('option');
            option.value = doctor.id;
            option.textContent = `${doctor.name} - ${doctor.specialization}`;
            option.dataset.specialization = doctor.specialization;
            select.appendChild(option);
        });
    },

    // Check URL parameters for pre-selected doctor
    checkUrlParams() {
        const urlParams = new URLSearchParams(window.location.search);
        const doctorId = urlParams.get('doctor');
        
        if (doctorId) {
            const select = document.getElementById('doctorSelect');
            if (select) {
                select.value = doctorId;
                this.updateDoctorInfo(doctorId);
            }
        }
    },

    // Update doctor specialization when doctor is selected
    updateDoctorInfo(doctorId) {
        const doctor = Storage.getDoctorById(doctorId);
       const specializationInput = document.getElementById('specialization');
        
        if (doctor && specializationInput) {
            specializationInput.value = doctor.specialization;
            this.selectedDoctor = doctor;
        }
    },

    // Setup event listeners
    setupEventListeners() {
        // Doctor selection change
        const doctorSelect = document.getElementById('doctorSelect');
        if (doctorSelect) {
            doctorSelect.addEventListener('change', (e) => {
                this.updateDoctorInfo(e.target.value);
            });
        }

        // Date change - update available time slots
        const dateInput = document.getElementById('appointmentDate');
        if (dateInput) {
            dateInput.addEventListener('change', (e) => {
                const doctorId = document.getElementById('doctorSelect').value;
                if (doctorId && e.target.value) {
                    UI.updateTimeSlots('timeSlot', doctorId, e.target.value);
                }
            });
        }

        // Form submission
        const form = document.getElementById('bookingForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
    },

    // Setup form validation
    setupFormValidation() {
        const form = document.getElementById('bookingForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            if (!form.checkValidity()) {
                e.preventDefault();
                e.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    },

    // Handle form submission
    handleSubmit(e) {
        e.preventDefault();
        
        const form = document.getElementById('bookingForm');
        if (!form.checkValidity()) {
            return;
        }

        // Get form values
        const appointment = {
            patientName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            gender: document.getElementById('gender').value,
            age: document.getElementById('age').value,
            doctorId: parseInt(document.getElementById('doctorSelect').value),
            doctorName: document.getElementById('doctorSelect').options[document.getElementById('doctorSelect').selectedIndex].text.split(' - ')[0],
            specialization: document.getElementById('specialization').value,
            date: document.getElementById('appointmentDate').value,
            time: document.getElementById('timeSlot').value,
            reason: document.getElementById('reason').value
        };

        // Validate
        if (!UI.isValidEmail(appointment.email)) {
            UI.showToast('Please enter a valid email address', 'error');
            return;
        }

        if (!UI.isValidPhone(appointment.phone)) {
            UI.showToast('Please enter a valid 10-digit phone number', 'error');
            return;
        }

        // Check if time slot is still available
        const availableSlots = UI.getAvailableTimeSlots(appointment.doctorId, appointment.date);
        if (!availableSlots.includes(appointment.time)) {
            UI.showToast('This time slot is no longer available. Please select another.', 'error');
            UI.updateTimeSlots('timeSlot', appointment.doctorId, appointment.date);
            return;
        }

        // Save appointment
        const savedAppointment = Storage.saveAppointment(appointment);

        // Show success modal
        this.showBookingSummary(savedAppointment);

        // Reset form
        form.reset();
        form.classList.remove('was-validated');
        document.getElementById('specialization').value = '';
    },

    // Show booking summary modal
    showBookingSummary(appointment) {
        const modal = new bootstrap.Modal(document.getElementById('bookingSummaryModal'));
        const modalBody = document.getElementById('bookingSummaryBody');

        modalBody.innerHTML = `
            <div class="text-center mb-4">
                <i class="fas fa-check-circle text-success fa-4x mb-3"></i>
                <h4>Appointment Confirmed!</h4>
            </div>
            <div class="booking-details">
                <div class="row mb-3">
                    <div class="col-6">
                        <strong>Appointment ID:</strong>
                    </div>
                    <div class="col-6">
                        ${UI.generateAppointmentId()}
                    </div>
                </div>
                <div class="row mb-3">
                    <div class="col-6">
                        <strong>Patient Name:</strong>
                    </div>
                    <div class="col-6">
                        ${appointment.patientName}
                    </div>
                </div>
                <div class="row mb-3">
                    <div class="col-6">
                        <strong>Doctor:</strong>
                    </div>
                    <div class="col-6">
                        ${appointment.doctorName}
                    </div>
                </div>
                <div class="row mb-3">
                    <div class="col-6">
                        <strong>Specialization:</strong>
                    </div>
                    <div class="col-6">
                        ${appointment.specialization}
                    </div>
                </div>
                <div class="row mb-3">
                    <div class="col-6">
                        <strong>Date:</strong>
                    </div>
                    <div class="col-6">
                        ${UI.formatDate(appointment.date)}
                    </div>
                </div>
                <div class="row mb-3">
                    <div class="col-6">
                        <strong>Time:</strong>
                    </div>
                    <div class="col-6">
                        ${UI.formatTime(appointment.time)}
                    </div>
                </div>
                <div class="row mb-3">
                    <div class="col-6">
                        <strong>Status:</strong>
                    </div>
                    <div class="col-6">
                        ${UI.getStatusBadge(appointment.status)}
                    </div>
                </div>
                <hr>
                <div class="alert alert-info">
                    <i class="fas fa-info-circle me-2"></i>
                    Please arrive 15 minutes before your appointment time. Bring your ID and any relevant medical records.
                </div>
            </div>
        `;

        modal.show();
    }
};

// Initialize booking page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    BookingPage.init();
});
