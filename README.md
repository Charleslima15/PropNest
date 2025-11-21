# Real Estate Property Listing Website

A complete front-end real estate website built with HTML, CSS, and JavaScript. Features property listings, search/filter functionality, favorites, and admin panel.

## 📁 Project Structure

```
real-estate-website/
│
├── index.html                 # Home/Landing page ✅
├── listings.html              # All properties listing page ✅
├── property-detail.html       # Individual property details page (TODO)
├── favorites.html             # User's saved favorites page (TODO)
├── admin-login.html           # Admin authentication page (TODO)
├── admin-panel.html           # Admin dashboard for CRUD operations (TODO)
│
├── css/
│   ├── style.css              # Main/global styles ✅
│   ├── home.css               # Home page specific styles ✅
│   ├── listings.css           # Listings page styles ✅
│   ├── property-detail.css    # Property detail page styles (TODO)
│   ├── favorites.css          # Favorites page styles (TODO)
│   ├── admin.css              # Admin panel styles (TODO)
│   └── responsive.css         # Media queries for all pages ✅
│
├── js/
│   ├── main.js                # Global functions and utilities ✅
│   ├── data.js                # Property data (JSON structure) ✅
│   ├── storage.js             # localStorage management functions ✅
│   ├── listings.js            # Listings page logic (display, filter) ✅
│   ├── property-detail.js     # Property detail page logic (TODO)
│   ├── favorites.js           # Favorites page logic (TODO)
│   ├── admin-auth.js          # Admin login authentication (TODO)
│   ├── admin-panel.js         # Admin CRUD operations (TODO)
│   └── contact-form.js        # Contact form handling (TODO)
│
├── images/                    # Create this folder
│   ├── properties/            # Property images (using placeholder URLs)
│   └── icons/                 # Icons and UI elements
│
└── README.md                  # This file ✅
```

## ✅ Completed Files

### HTML Files (2/6)
- ✅ **index.html** - Fully functional home page with hero section, search, featured properties
- ✅ **listings.html** - Complete listings page with filters and grid layout

### CSS Files (4/7)
- ✅ **style.css** - Complete global styles
- ✅ **home.css** - Home page animations and hero styles
- ✅ **listings.css** - Listings layout and filters
- ✅ **responsive.css** - Full responsive design for all devices

### JavaScript Files (4/9)
- ✅ **data.js** - 10 sample properties with all required fields
- ✅ **storage.js** - Complete localStorage CRUD operations
- ✅ **main.js** - Utility functions, navigation, notifications
- ✅ **listings.js** - Filter and search logic

## 🚀 Quick Start

### 1. Create Project Folder
```bash
mkdir real-estate-website
cd real-estate-website
```

### 2. Create Folder Structure
```bash
mkdir css js images
mkdir images/properties images/icons
```

### 3. Add Files
Copy all the provided files into their respective folders:
- HTML files → Root directory
- CSS files → `css/` folder
- JS files → `js/` folder

### 4. Open in Browser
Simply open `index.html` in any modern web browser!

## 🎯 Features Implemented

### ✅ Working Features
- **Home Page**
  - Hero section with search
  - Quick filter buttons
  - Featured properties grid
  - Statistics section
  - Fully responsive

- **Listings Page**
  - All properties display
  - Advanced filtering (type, status, price, bedrooms, bathrooms, area)
  - Real-time search
  - Mobile-friendly filter sidebar
  - Results counter

- **Data Management**
  - localStorage persistence
  - 10 sample properties
  - Favorites system (add/remove)
  - Property CRUD operations ready

- **UI/UX**
  - Modern gradient design
  - Smooth animations
  - Toast notifications
  - Mobile navigation
  - Responsive on all devices

## 📋 Next Steps - Remaining Files

### High Priority
1. **property-detail.html** + **property-detail.js** + **property-detail.css**
   - Full property information
   - Image gallery/slider
   - Contact form
   - Similar properties

2. **favorites.html** + **favorites.js** + **favorites.css**
   - Display saved favorites
   - Remove from favorites
   - Empty state handling

3. **admin-login.html** + **admin-auth.js**
   - Simple login form
   - Session management
   - Redirect logic

4. **admin-panel.html** + **admin-panel.js** + **admin.css**
   - Property management table
   - Add property form
   - Edit property form
   - Delete confirmation

5. **contact-form.js**
   - Form validation
   - Email validation
   - Success/error messages

## 🎨 Design Features

- **Color Scheme**
  - Primary: #2c3e50 (Dark Blue)
  - Secondary: #3498db (Blue)
  - Accent: #e74c3c (Red)
  - Gradients: Purple to Blue

- **Typography**
  - Font: Segoe UI (system font)
  - Responsive font sizes
  - Clear hierarchy

- **Components**
  - Property cards with hover effects
  - Favorite button with heart icon
  - Filter sidebar
  - Search box with gradient background
  - Stats cards with animations

## 💾 Data Structure

Each property contains:
```javascript
{
  id: 1,
  title: "Property Name",
  type: "house|apartment|land",
  status: "rent|sale",
  price: 150000,
  location: "City, Region",
  bedrooms: 3,
  bathrooms: 2,
  area: 120,
  amenities: ["Water", "Parking"],
  images: ["url1", "url2"],
  description: "Full description..."
}
```

## 🔐 Admin Credentials

**Username:** admin  
**Password:** admin123

*(Front-end only - not secure for production)*

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Flexbox, Grid, Animations
- **JavaScript (ES6+)** - Modern syntax
- **localStorage API** - Data persistence
- **Responsive Design** - Mobile-first approach

## 📝 Notes

- All images use Unsplash placeholder URLs
- No external libraries or frameworks
- Pure vanilla JavaScript
- No backend required
- Data persists in browser localStorage

## 🎓 Academic Project

This is a front-end only academic project demonstrating:
- Modern web development practices
- Responsive design principles
- JavaScript DOM manipulation
- Browser storage APIs
- Clean code organization

## 📄 License

This is an academic project. Free to use for educational purposes.

---

**Status:** 40% Complete (Core functionality working)  
**Next:** Property detail page, Favorites page, Admin panel