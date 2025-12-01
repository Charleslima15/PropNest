# Real Estate Property Listing Website, PROPNEST

A complete front-end real estate website built with HTML, CSS, and JavaScript. Features property listings, search/filter functionality, favorites, and admin panel.

## 📁 Project Structure

```
real-estate-website/
│
├── index.html                 # Home/Landing page ✅
├── listings.html              # All properties listing page ✅
├── property-detail.html       # Individual property details page ✅
├── favorites.html             # User's saved favorites page ✅
├── admin-login.html           # Admin authentication page ✅
├── admin-panel.html           # Admin dashboard for CRUD operations ✅
│
├── css/
│   ├── style.css              # Main/global styles ✅
│   ├── home.css               # Home page specific styles ✅
│   ├── listings.css           # Listings page styles ✅
│   ├── property-detail.css    # Property detail page styles ✅
│   ├── favorites.css          # Favorites page styles ✅
│   ├── admin.css              # Admin panel styles ✅
│   └── responsive.css         # Media queries for all pages ✅
│
├── js/
│   ├── main.js                # Global functions and utilities ✅
│   ├── data.js                # Property data (JSON structure) ✅
│   ├── storage.js             # localStorage management functions ✅
│   ├── listings.js            # Listings page logic (display, filter) ✅
│   ├── property-detail.js     # Property detail page logic ✅
│   ├── favorites.js           # Favorites page logic ✅
│   ├── admin-auth.js          # Admin login authentication ✅
│   ├── admin-panel.js         # Admin CRUD operations ✅
│   └── contact-form.js        # Contact form handling ✅
│
├── images/                    # Optional: for local images
│   ├── properties/
│   └── icons/
│
└── README.md                  # This file ✅
```

## ✅ PROJECT 100% COMPLETE!

All pages and functionality have been implemented!

### HTML Pages (6/6) ✅
- ✅ **index.html** - Beautiful home page with hero, search, featured properties
- ✅ **listings.html** - Complete listings page with filters and grid layout
- ✅ **property-detail.html** - Full property details with image gallery
- ✅ **favorites.html** - Saved properties page
- ✅ **admin-login.html** - Admin authentication page
- ✅ **admin-panel.html** - Full admin dashboard with CRUD operations

### CSS Files (7/7) ✅
- ✅ **style.css** - Complete global styles
- ✅ **home.css** - Home page animations and hero styles
- ✅ **listings.css** - Listings layout and filters
- ✅ **property-detail.css** - Detail page layout and image gallery
- ✅ **favorites.css** - Favorites page styles
- ✅ **admin.css** - Admin panel and login styles
- ✅ **responsive.css** - Full responsive design for all devices

### JavaScript Files (9/9) ✅
- ✅ **data.js** - 10 sample properties with all required fields
- ✅ **storage.js** - Complete localStorage CRUD operations
- ✅ **main.js** - Utility functions, navigation, notifications
- ✅ **listings.js** - Filter and search logic
- ✅ **property-detail.js** - Property detail display and similar properties
- ✅ **favorites.js** - Favorites management
- ✅ **admin-auth.js** - Login authentication and session management
- ✅ **admin-panel.js** - Full CRUD operations for properties
- ✅ **contact-form.js** - Form validation and handling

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

### 3. Add All Files
Copy all the provided files into their respective folders:
- All HTML files → Root directory
- All CSS files → `css/` folder
- All JS files → `js/` folder

### 4. Open in Browser
Simply open `index.html` in any modern web browser!

## 🎯 Complete Features List

### ✅ User Features
- **Home Page**
  - Hero section with animated search
  - Quick filter buttons (Houses, Apartments, Land)
  - Featured properties display
  - Statistics section
  - Fully responsive design

- **Property Listings**
  - Grid view of all properties
  - Advanced filtering:
    - Property type (house/apartment/land)
    - Status (rent/sale)
    - Price range
    - Number of bedrooms
    - Number of bathrooms
    - Minimum area
  - Real-time search functionality
  - Results counter
  - Mobile-friendly filter sidebar

- **Property Details**
  - Full image gallery with thumbnails
  - Comprehensive property information
  - Key features display
  - Amenities list
  - Contact form with validation
  - Agent information card
  - Similar properties suggestions
  - Add/remove from favorites

- **Favorites System**
  - Save properties for later viewing
  - Persistent storage using localStorage
  - Easy management (add/remove)
  - Clear all favorites option
  - Empty state handling

### ✅ Admin Features
- **Secure Login**
  - Username/password authentication
  - Session management
  - Remember me option
  - Auto-redirect if already logged in

- **Admin Dashboard**
  - Statistics overview
  - Properties management table
  - Full CRUD operations:
    - ➕ Add new properties
    - ✏️ Edit existing properties
    - 🗑️ Delete properties
  - Modal-based property forms
  - Real-time updates

### ✅ Technical Features
- **Data Management**
  - localStorage for data persistence
  - 10 pre-loaded sample properties
  - Automatic data initialization
  - Property search and filter functions

- **UI/UX**
  - Modern gradient design
  - Smooth animations and transitions
  - Toast notifications
  - Mobile-responsive navigation
  - Form validation with error messages
  - Empty state handling

- **Responsive Design**
  - Mobile-first approach
  - Works on all screen sizes
  - Touch-friendly interfaces
  - Optimized layouts for:
    - Desktop (1200px+)
    - Tablet (768px - 1199px)
    - Mobile (< 768px)

## 🎨 Design Features

### Color Scheme
- **Primary:** #2c3e50 (Dark Blue)
- **Secondary:** #3498db (Light Blue)
- **Accent:** #e74c3c (Red)
- **Success:** #27ae60 (Green)
- **Warning:** #f39c12 (Orange)
- **Gradients:** Purple to Blue (#667eea → #764ba2)

### Typography
- **Font Family:** Segoe UI (system font)
- **Responsive scaling**
- **Clear hierarchy**

### Components
- Property cards with hover effects
- Favorite button with heart animation
- Filter sidebar (sticky on desktop)
- Search box with gradient background
- Statistics cards with count-up animation
- Modal dialogs for admin operations
- Breadcrumb navigation
- Status badges (rent/sale)

## 💾 Data Structure

Each property contains:
```javascript
{
  id: 1,                                    // Unique identifier
  title: "Property Name",                   // Property title
  type: "house|apartment|land",             // Property type
  status: "rent|sale",                      // Listing status
  price: 150000,                            // Price in FCFA
  location: "City, Region",                 // Location
  bedrooms: 3,                              // Number of bedrooms
  bathrooms: 2,                             // Number of bathrooms
  area: 120,                                // Area in square meters
  amenities: ["Water", "Parking"],          // Array of amenities
  images: ["url1", "url2"],                 // Array of image URLs
  description: "Full description..."        // Property description
}
```

## 🔐 Admin Credentials

**Username:** `admin`  
**Password:** `admin123`

*(Front-end only - not secure for production use)*

## 📱 Page Flow

1. **Home Page** (`index.html`)
   - Search or use quick filters
   - View featured properties
   - Click "View Details" → Property Detail Page

2. **Listings Page** (`listings.html`)
   - Browse all properties
   - Apply filters and search
   - Click property card → Property Detail Page

3. **Property Detail Page** (`property-detail.html`)
   - View full property information
   - See image gallery
   - Add to favorites
   - Submit inquiry via contact form
   - View similar properties

4. **Favorites Page** (`favorites.html`)
   - View all saved properties
   - Remove from favorites
   - Clear all favorites

5. **Admin Login** (`admin-login.html`)
   - Enter credentials
   - Successful login → Admin Panel

6. **Admin Panel** (`admin-panel.html`)
   - View all properties in table
   - Add new property
   - Edit existing property
   - Delete property
   - View statistics

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🛠️ Technologies Used

- **HTML5** - Semantic markup, forms
- **CSS3** - Flexbox, Grid, Animations, Gradients
- **JavaScript (ES6+)** - Modern syntax, arrow functions
- **localStorage API** - Data persistence
- **Responsive Design** - Mobile-first approach
- **No dependencies** - Pure vanilla JavaScript

## 📝 Key Features by File

### HTML Files
1. **index.html** - Hero, search, featured properties
2. **listings.html** - Filters, property grid
3. **property-detail.html** - Gallery, details, contact form
4. **favorites.html** - Saved properties list
5. **admin-login.html** - Login form
6. **admin-panel.html** - CRUD interface, statistics

### CSS Files
1. **style.css** - Global styles, navigation, buttons
2. **home.css** - Hero animations, stats section
3. **listings.css** - Filter sidebar, grid layout
4. **property-detail.css** - Gallery, feature cards
5. **favorites.css** - Empty state, info bar
6. **admin.css** - Login page, admin table, modal
7. **responsive.css** - All breakpoints

### JavaScript Files
1. **data.js** - Initial property data array
2. **storage.js** - All localStorage operations
3. **main.js** - Common utilities, notifications
4. **listings.js** - Filter and search implementation
5. **property-detail.js** - Detail page logic, gallery
6. **favorites.js** - Favorites management
7. **admin-auth.js** - Login/logout, session
8. **admin-panel.js** - CRUD operations
9. **contact-form.js** - Form validation

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ Modern HTML5 semantic markup
- ✅ Advanced CSS layouts (Grid, Flexbox)
- ✅ CSS animations and transitions
- ✅ Responsive web design
- ✅ JavaScript DOM manipulation
- ✅ Local storage API usage
- ✅ Form validation
- ✅ CRUD operations
- ✅ Search and filter algorithms
- ✅ Modal dialogs
- ✅ Session management
- ✅ Code organization and modularity

## 📄 Academic Project Notice

This is a front-end only academic project built for educational purposes to demonstrate:
- Modern web development practices
- Responsive design principles
- JavaScript programming skills
- User interface design
- Data management with localStorage

**Note:** This is a demonstration project. The admin authentication is NOT secure.



All required pages and features from the SRS document have been implemented:
- ✅ 6 HTML pages
- ✅ 7 CSS files  
- ✅ 9 JavaScript files
- ✅ Full CRUD functionality
- ✅ Search and filter system
- ✅ Favorites system
- ✅ Admin panel
- ✅ Responsive design
- ✅ Form validation
- ✅ localStorage persistence

**Ready for testing and deployment!**

---

**Author:** Abanda Glory  
**License:** Free for educational use  
**Last Updated:** 2025