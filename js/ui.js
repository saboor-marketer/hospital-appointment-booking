// UI Utilities and Helper Functions

const UI = {
    // Show toast notification
    showToast(message, type = 'success') {
        const toast = document.getElementById('liveToast');
        const toastMessage = document.getElementById('toastMessage');
        const toastHeader = toast.querySelector('.toast-header');
        
        toastMessage.textContent = message;
        
        // Update icon based on type
        const icon = toastHeader.querySelector('i');
        icon.className = 'fas me-2';
        if (type === 'success') {
            icon.classList.add('fa-check-circle', 'text-success');
        } else if (type === 'error') {
            icon.classList.add('fa-times-circle', 'text-danger');
        } else if (type === 'warning') {
            icon.classList.add('fa-exclamation-circle', 'text-warning');
        } else {
            icon.classList.add('fa-info-circle', 'text-info');
        }
        
        const bsToast = new bootstrap.Toast(toast);
        bsToast.show();
    },

    // Format date for display
    formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    },

    // Format time for display
    formatTime(timeString) {
        const [hours, minutes] = timeString.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const formattedHour = hour % 12 || 12;
        return `${formattedHour}:${minutes} ${ampm}`;
    },

    // Generate star rating HTML
    generateStars(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars += '<i class="fas fa-star text-warning"></i>';
            } else if (i - 0.5 <= rating) {
                stars += '<i class="fas fa-star-half-alt text-warning"></i>';
            } else {
                stars += '<i class="far fa-star text-warning"></i>';
            }
        }
        return stars;
    },

    // Get status badge HTML
    getStatusBadge(status) {
        const badges = {
            'confirmed': '<span class="badge badge-confirmed">Confirmed</span>',
            'pending': '<span class="badge badge-pending">Pending</span>',
            'cancelled': '<span class="badge badge-cancelled">Cancelled</span>',
            'completed': '<span class="badge badge-completed">Completed</span>'
        };
        return badges[status] || '<span class="badge bg-secondary">Unknown</span>';
    },

    // Toggle dark/light mode
    toggleTheme() {
        const body = document.body;
        const themeToggle = document.getElementById('themeToggle');
        const currentTheme = Storage.getTheme();
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        if (newTheme === 'dark') {
            body.classList.add('dark-mode');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            body.classList.remove('dark-mode');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
        
        Storage.setTheme(newTheme);
    },

    // Initialize theme
    initTheme() {
        const theme = Storage.getTheme();
        const themeToggle = document.getElementById('themeToggle');
        
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            }
        }
        
        // Add event listener to theme toggle
        if (themeToggle) {
            themeToggle.addEventListener('click', this.toggleTheme);
        }
    },

    // Set minimum date for date inputs
    setMinDate(inputId) {
        const input = document.getElementById(inputId);
        if (input) {
            const today = new Date().toISOString().split('T')[0];
            input.min = today;
        }
    },

    // Validate email format
    isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    // Validate phone number
    isValidPhone(phone) {
        const re = /^\d{10}$/;
        return re.test(phone);
    },

    // Show loading state
    showLoading(element) {
        element.disabled = true;
        element.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Loading...';
    },

    // Hide loading state
    hideLoading(element, originalText) {
        element.disabled = false;
        element.innerHTML = originalText;
    },

    // Confirm dialog
    confirm(message) {
        return confirm(message);
    },

    // Scroll to element
    scrollToElement(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    },

    // Generate appointment ID
    generateAppointmentId() {
        return 'APT' + Date.now().toString().slice(-8);
    },

    // Check if date is today
    isToday(dateString) {
        const today = new Date();
        const date = new Date(dateString);
        return today.toDateString() === date.toDateString();
    },

    // Check if date is in the past
    isPastDate(dateString) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const date = new Date(dateString);
        return date < today;
    },

    // Get available time slots
    getAvailableTimeSlots(doctorId, date) {
        const appointments = Storage.getAppointments();
        const bookedSlots = appointments
            .filter(apt => apt.doctorId === parseInt(doctorId) && apt.date === date && apt.status !== 'cancelled')
            .map(apt => apt.time);
        
        const allSlots = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];
        return allSlots.filter(slot => !bookedSlots.includes(slot));
    },

    // Update time slot options based on availability
    updateTimeSlots(selectId, doctorId, date) {
        const select = document.getElementById(selectId);
        if (!select) return;
        
        const availableSlots = this.getAvailableTimeSlots(doctorId, date);
        
        select.innerHTML = '<option value="">Select time slot</option>';
        availableSlots.forEach(slot => {
            const option = document.createElement('option');
            option.value = slot;
            option.textContent = this.formatTime(slot);
            select.appendChild(option);
        });
        
        if (availableSlots.length === 0) {
            const option = document.createElement('option');
            option.value = '';
            option.textContent = 'No slots available';
            select.appendChild(option);
        }
    },

    // Animate element
    animate(element, animation) {
        element.classList.add('animate__' + animation);
        setTimeout(() => {
            element.classList.remove('animate__' + animation);
        }, 1000);
    },

    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Initialize all UI components
    init() {
        this.initTheme();
        
        // Set min date for date inputs
        this.setMinDate('appointmentDate');
        this.setMinDate('editDate');
        this.setMinDate('filterDate');
    }
};

// Initialize UI when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    UI.init();
});
