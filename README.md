# Hospital Appointment Booking System

A professional healthcare booking interface that simulates a real hospital appointment system using JavaScript and Local Storage.

## 🏥 Features

### Home Page
- Hero section with hospital introduction
- Emergency contact card
- Featured specialists
- Why Choose Us section
- Patient testimonials
- Footer with contact details

### Doctors Directory
- Browse all doctors with detailed profiles
- Search doctors by name or specialization
- Filter by specialization and availability
- Sort by name, rating, experience, or fee
- View doctor profiles in modal
- Add doctors to favorites
- Dashboard cards showing statistics

### Appointment Booking
- Complete booking form with validation
- Select doctor from dropdown
- Choose date and time slot
- Real-time slot availability checking
- Booking confirmation with summary
- Form validation for email and phone

### My Appointments
- View all booked appointments
- Search appointments by patient or doctor name
- Filter by doctor, status, or date
- Sort by date, doctor, or status
- Edit existing appointments
- Cancel appointments
- Dashboard cards with statistics

### About Hospital
- Hospital information and history
- Department listings
- Contact information
- Statistics and achievements

## 🎨 UI Features
- **Dark/Light Mode** - Toggle between themes
- **Responsive Design** - Works on all devices
- **Toast Notifications** - Feedback for user actions
- **Modal Dialogs** - For confirmations and details
- **Dashboard Cards** - Visual statistics
- **Color-coded Status Badges** - Easy status identification
- **Smooth Animations** - Enhanced user experience

## 💾 Local Storage Features
- Doctor data persistence
- Appointment records storage
- Favorite doctors
- Theme preference
- Automatic initialization

## 🛠️ Tech Stack

- **HTML5** - Markup
- **CSS3** - Styling
- **JavaScript (ES6)** - Functionality
- **Bootstrap 5** - UI Framework
- **Font Awesome 6** - Icons
- **Local Storage** - Data persistence

## 📁 Project Structure

```
hospital-appointment-booking/
│
├── index.html              # Home page
├── doctors.html            # Doctors directory
├── book.html               # Appointment booking
├── appointments.html       # My appointments
├── about.html              # About hospital
│
├── css/
│   ├── style.css           # Main styles
│   ├── doctors.css         # Doctor-specific styles
│   └── responsive.css     # Responsive design
│
├── js/
│   ├── app.js              # Home page logic
│   ├── doctors.js          # Doctors page logic
│   ├── booking.js          # Booking page logic
│   ├── appointments.js     # Appointments page logic
│   ├── storage.js          # Local storage management
│   └── ui.js               # UI utilities
│
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs directly in browser

### Installation
1. Clone or download the repository
2. Open `index.html` in your web browser
3. Start using the application!

### Usage

#### Booking an Appointment
1. Navigate to the "Doctors" page
2. Browse or search for a doctor
3. Click "Book Appointment" on a doctor card
4. Fill in the booking form with your details
5. Select date and available time slot
6. Submit the form
7. Receive confirmation with booking summary

#### Managing Appointments
1. Go to "My Appointments" page
2. View all your booked appointments
3. Use search and filters to find specific appointments
4. Edit appointment details if needed
5. Cancel appointments that are no longer needed

#### Using Dark Mode
1. Click the moon/sun icon in the navbar
2. Theme preference is saved automatically

## 👨‍⚕️ Sample Doctors

The system comes pre-loaded with 8 doctors across various specializations:
- Cardiology
- Neurology
- Pediatrics
- Orthopedics
- Dermatology
- Dentistry
- ENT
- General Physician

## 🔧 JavaScript Concepts Practiced

- DOM Manipulation
- Form Validation
- CRUD Operations
- Local Storage
- Objects & Arrays
- Event Handling
- Search & Filter Algorithms
- Sorting
- Dynamic Card Rendering
- Date Handling
- Modal Management
- Toast Notifications

## 🌐 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📱 Responsive Breakpoints

- Desktop: 1200px and up
- Laptop: 992px - 1199px
- Tablet: 768px - 991px
- Mobile: 576px - 767px
- Small Mobile: 575px and below

## 🎯 Key Features Explained

### Time Slot Management
- System automatically checks for conflicting appointments
- Only available time slots are shown for selection
- Real-time availability updates

### Data Persistence
- All data stored in browser's Local Storage
- Data persists across browser sessions
- No database required

### Form Validation
- Email format validation
- Phone number validation (10 digits)
- Required field validation
- Age range validation (1-120)

### Search & Filter
- Debounced search for performance
- Multiple filter criteria
- Real-time results update

## 🐛 Troubleshooting

### Appointments not saving
- Check if browser supports Local Storage
- Ensure browser is not in private/incognito mode
- Try clearing browser cache

### Images not loading
- Check internet connection (images are from Unsplash)
- Some browsers block external images - consider using local images

### Time slots not available
- Check if date is in the past
- Ensure doctor is selected before choosing date
- Try different date or time

## 📝 Future Enhancements

- User authentication system
- Email notifications for appointments
- Payment integration
- Doctor availability calendar
- Prescription management
- Medical history tracking
- Multi-language support
- Admin dashboard

## 📄 License

This project is open source and available for educational purposes.

## 👤 Author

Created as a demonstration of modern web development practices using vanilla JavaScript.

## 🙏 Acknowledgments

- Bootstrap 5 for the UI framework
- Font Awesome for icons
- Unsplash for sample images
- MDN Web Docs for JavaScript references

---

**Note**: This is a demonstration project. For a production environment, you would need a proper backend, database, and authentication system.
