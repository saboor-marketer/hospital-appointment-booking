// Appointments Page Logic

const AppointmentsPage = {
    currentAppointments: [],
    filteredAppointments: [],

    // Initialize the appointments page
    init() {
        this.loadAppointments();
        this.loadDoctorsFilter();
        this.updateDashboard();
        this.setupEventListeners();
    },

    // Load all appointments
    loadAppointments() {
        const appointments = Storage.getAppointments();
        this.currentAppointments = appointments;
        this.filteredAppointments = appointments;
        this.renderAppointments(this.filteredAppointments);
    },

    // Load doctors into filter dropdown
    loadDoctorsFilter() {
        const doctors = Storage.getDoctors();
        const select = document.getElementById('filterDoctor');
        
        if (!select) return;
        
        doctors.forEach(doctor => {
            const option = document.createElement('option');
            option.value = doctor.id;
            option.textContent = doctor.name;
            select.appendChild(option);
        });
    },

    // Render appointments to table
    renderAppointments(appointments) {
        const tbody = document.getElementById('appointmentsTableBody');
        const noAppointments = document.getElementById('noAppointments');
        
        if (!tbody) return;
        
        if (appointments.length === 0) {
            tbody.innerHTML = '';
            noAppointments.style.display = 'block';
            return;
        }
        
        noAppointments.style.display = 'none';
        
        tbody.innerHTML = appointments.map(appointment => `
            <tr>
                <td><small>#${appointment.id.toString().slice(-6)}</small></td>
                <td>
                    <div class="fw-bold">${appointment.patientName}</div>
                    <small class="text-muted">${appointment.email}</small>
                </td>
                <td>
                    <div>${appointment.doctorName}</div>
                    <small class="text-muted">${appointment.specialization}</small>
                </td>
                <td>${UI.formatDate(appointment.date)}</td>
                <td>${UI.formatTime(appointment.time)}</td>
                <td>${UI.getStatusBadge(appointment.status)}</td>
                <td>
                    <div class="btn-group btn-group-sm">
                        <button class="btn btn-outline-primary" onclick="AppointmentsPage.editAppointment(${appointment.id})" 
                                title="Edit" ${appointment.status === 'cancelled' || appointment.status === 'completed' ? 'disabled' : ''}>
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-outline-danger" onclick="AppointmentsPage.cancelAppointment(${appointment.id})" 
                                title="Cancel" ${appointment.status === 'cancelled' || appointment.status === 'completed' ? 'disabled' : ''}>
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    },

    // Update dashboard statistics
    updateDashboard() {
        const appointments = this.currentAppointments;
        
        document.getElementById('totalAppointments').textContent = appointments.length;
        document.getElementById('confirmedAppointments').textContent = 
            appointments.filter(a => a.status === 'confirmed').length;
        document.getElementById('pendingAppointments').textContent = 
            appointments.filter(a => a.status === 'pending').length;
        document.getElementById('cancelledAppointments').textContent = 
            appointments.filter(a => a.status === 'cancelled').length;
    },

    // Setup event listeners
    setupEventListeners() {
        // Search
        const searchInput = document.getElementById('searchAppointments');
        if (searchInput) {
            searchInput.addEventListener('input', UI.debounce((e) => {
                this.filterAppointments();
            }, 300));
        }

        // Filter by doctor
        const doctorFilter = document.getElementById('filterDoctor');
        if (doctorFilter) {
            doctorFilter.addEventListener('change', () => this.filterAppointments());
        }

        // Filter by status
        const statusFilter = document.getElementById('filterStatus');
        if (statusFilter) {
            statusFilter.addEventListener('change', () => this.filterAppointments());
        }

        // Filter by date
        const dateFilter = document.getElementById('filterDate');
        if (dateFilter) {
            dateFilter.addEventListener('change', () => this.filterAppointments());
        }

        // Sort
        const sortSelect = document.getElementById('sortAppointments');
        if (sortSelect) {
            sortSelect.addEventListener('change', () => this.sortAppointments());
        }

        // Save edit button
        const saveEditBtn = document.getElementById('saveEditBtn');
        if (saveEditBtn) {
            saveEditBtn.addEventListener('click', () => this.saveEdit());
        }

        // Confirm cancel button
        const confirmCancelBtn = document.getElementById('confirmCancelBtn');
        if (confirmCancelBtn) {
            confirmCancelBtn.addEventListener('click', () => this.confirmCancel());
        }
    },

    // Filter appointments based on criteria
    filterAppointments() {
        const searchTerm = document.getElementById('searchAppointments').value.toLowerCase();
        const doctorId = document.getElementById('filterDoctor').value;
        const status = document.getElementById('filterStatus').value;
        const date = document.getElementById('filterDate').value;

        this.filteredAppointments = this.currentAppointments.filter(appointment => {
            const matchesSearch = appointment.patientName.toLowerCase().includes(searchTerm) ||
                                 appointment.doctorName.toLowerCase().includes(searchTerm);
            const matchesDoctor = !doctorId || appointment.doctorId === parseInt(doctorId);
            const matchesStatus = !status || appointment.status === status;
            const matchesDate = !date || appointment.date === date;

            return matchesSearch && matchesDoctor && matchesStatus && matchesDate;
        });

        this.sortAppointments();
    },

    // Sort appointments
    sortAppointments() {
        const sortBy = document.getElementById('sortAppointments').value;

        this.filteredAppointments.sort((a, b) => {
            switch (sortBy) {
                case 'date':
                    return new Date(a.date) - new Date(b.date);
                case 'doctor':
                    return a.doctorName.localeCompare(b.doctorName);
                case 'status':
                    return a.status.localeCompare(b.status);
                default:
                    return 0;
            }
        });

        this.renderAppointments(this.filteredAppointments);
    },

    // Edit appointment
    editAppointment(id) {
        const appointment = this.currentAppointments.find(a => a.id === id);
        if (!appointment) return;

        // Load doctors into edit modal
        const doctors = Storage.getDoctors();
        const doctorSelect = document.getElementById('editDoctor');
        doctorSelect.innerHTML = '';
        doctors.forEach(doctor => {
            const option = document.createElement('option');
            option.value = doctor.id;
            option.textContent = doctor.name;
            if (doctor.id === appointment.doctorId) {
                option.selected = true;
            }
            doctorSelect.appendChild(option);
        });

        // Populate form
        document.getElementById('editAppointmentId').value = appointment.id;
        document.getElementById('editDate').value = appointment.date;
        document.getElementById('editTime').value = appointment.time;
        document.getElementById('editReason').value = appointment.reason;

        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('editAppointmentModal'));
        modal.show();
    },

    // Save edited appointment
    saveEdit() {
        const id = document.getElementById('editAppointmentId').value;
        const doctorId = document.getElementById('editDoctor').value;
        const date = document.getElementById('editDate').value;
        const time = document.getElementById('editTime').value;
        const reason = document.getElementById('editReason').value;

        if (!doctorId || !date || !time || !reason) {
            UI.showToast('Please fill in all fields', 'error');
            return;
        }

        // Get doctor name
        const doctor = Storage.getDoctorById(doctorId);
        const doctorName = doctor ? doctor.name : '';

        // Check if time slot is still available (excluding current appointment)
        const appointments = Storage.getAppointments();
        const conflicting = appointments.find(a => 
            a.doctorId === parseInt(doctorId) && 
            a.date === date && 
            a.time === time && 
            a.id !== parseInt(id) &&
            a.status !== 'cancelled'
        );

        if (conflicting) {
            UI.showToast('This time slot is already booked. Please select another.', 'error');
            return;
        }

        // Update appointment
        const updated = Storage.updateAppointment(id, {
            doctorId: parseInt(doctorId),
            doctorName: doctorName,
            date: date,
            time: time,
            reason: reason
        });

        if (updated) {
            UI.showToast('Appointment updated successfully', 'success');
            
            // Hide modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('editAppointmentModal'));
            modal.hide();

            // Reload appointments
            this.loadAppointments();
            this.updateDashboard();
        }
    },

    // Cancel appointment (show confirmation)
    cancelAppointment(id) {
        document.getElementById('cancelAppointmentId').value = id;
        const modal = new bootstrap.Modal(document.getElementById('cancelModal'));
        modal.show();
    },

    // Confirm cancellation
    confirmCancel() {
        const id = document.getElementById('cancelAppointmentId').value;
        const cancelled = Storage.cancelAppointment(id);

        if (cancelled) {
            UI.showToast('Appointment cancelled successfully', 'success');
            
            // Hide modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('cancelModal'));
            modal.hide();

            // Reload appointments
            this.loadAppointments();
            this.updateDashboard();
        }
    }
};

// Initialize appointments page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    AppointmentsPage.init();
});
