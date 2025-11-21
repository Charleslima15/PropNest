// Initial property data
const initialProperties = [
    {
        id: 1,
        title: "Luxury 3 Bedroom Apartment",
        type: "apartment",
        status: "rent",
        price: 150000,
        location: "Buea, Southwest",
        bedrooms: 3,
        bathrooms: 2,
        area: 120,
        amenities: ["Water", "Parking", "Security", "Garden"],
        images: [
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800"
        ],
        description: "A beautiful apartment in a calm neighborhood with modern amenities and stunning views. Perfect for families looking for comfort and convenience."
    },
    {
        id: 2,
        title: "Modern 4 Bedroom House",
        type: "house",
        status: "sale",
        price: 45000000,
        location: "Douala, Littoral",
        bedrooms: 4,
        bathrooms: 3,
        area: 200,
        amenities: ["Water", "Parking", "Swimming Pool", "Generator", "Security"],
        images: [
            "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
        ],
        description: "Spacious modern house with pool, perfect for families looking for comfort and luxury. Features include a spacious living area, modern kitchen, and beautiful garden."
    },
    {
        id: 3,
        title: "Commercial Land Plot",
        type: "land",
        status: "sale",
        price: 25000000,
        location: "Limbe, Southwest",
        bedrooms: 0,
        bathrooms: 0,
        area: 500,
        amenities: ["Road Access", "Documentation", "Corner Piece"],
        images: [
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800"
        ],
        description: "Prime commercial land with excellent road access, ideal for business development. Located in a rapidly growing area with high potential for appreciation."
    },
    {
        id: 4,
        title: "Cozy 2 Bedroom Apartment",
        type: "apartment",
        status: "rent",
        price: 80000,
        location: "Yaounde, Centre",
        bedrooms: 2,
        bathrooms: 1,
        area: 85,
        amenities: ["Water", "Parking", "Security", "Balcony"],
        images: [
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
            "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800"
        ],
        description: "Affordable and comfortable apartment in the heart of the city. Close to schools, markets, and public transportation."
    },
    {
        id: 5,
        title: "Beachfront Villa",
        type: "house",
        status: "sale",
        price: 75000000,
        location: "Kribi, South",
        bedrooms: 5,
        bathrooms: 4,
        area: 350,
        amenities: ["Water", "Parking", "Beach Access", "Swimming Pool", "Generator", "Security"],
        images: [
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800"
        ],
        description: "Luxurious beachfront villa with direct beach access and breathtaking ocean views. Perfect for those seeking a tranquil coastal lifestyle."
    },
    {
        id: 6,
        title: "Studio Apartment",
        type: "apartment",
        status: "rent",
        price: 50000,
        location: "Bamenda, Northwest",
        bedrooms: 1,
        bathrooms: 1,
        area: 45,
        amenities: ["Water", "Security", "Furnished"],
        images: [
            "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800"
        ],
        description: "Compact and efficient studio apartment, perfect for students or young professionals. Fully furnished and ready to move in."
    },
    {
        id: 7,
        title: "5 Bedroom Duplex",
        type: "house",
        status: "sale",
        price: 55000000,
        location: "Douala, Littoral",
        bedrooms: 5,
        bathrooms: 4,
        area: 280,
        amenities: ["Water", "Parking", "Generator", "Security", "Garden"],
        images: [
            "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
        ],
        description: "Elegant duplex in a prestigious neighborhood. Features spacious rooms, modern finishes, and a beautiful landscaped garden."
    },
    {
        id: 8,
        title: "Residential Land",
        type: "land",
        status: "sale",
        price: 15000000,
        location: "Buea, Southwest",
        bedrooms: 0,
        bathrooms: 0,
        area: 600,
        amenities: ["Road Access", "Documentation", "Electricity"],
        images: [
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800"
        ],
        description: "Prime residential land in a serene environment. Perfect for building your dream home with all necessary documentation in place."
    },
    {
        id: 9,
        title: "Penthouse Apartment",
        type: "apartment",
        status: "rent",
        price: 250000,
        location: "Douala, Littoral",
        bedrooms: 4,
        bathrooms: 3,
        area: 180,
        amenities: ["Water", "Parking", "Security", "Gym", "Swimming Pool", "Elevator"],
        images: [
            "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800",
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800"
        ],
        description: "Luxurious penthouse with panoramic city views. Features include modern appliances, spacious terrace, and access to premium amenities."
    },
    {
        id: 10,
        title: "Bungalow House",
        type: "house",
        status: "sale",
        price: 35000000,
        location: "Yaounde, Centre",
        bedrooms: 3,
        bathrooms: 2,
        area: 150,
        amenities: ["Water", "Parking", "Garden", "Security"],
        images: [
            "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800"
        ],
        description: "Charming bungalow in a quiet neighborhood. Perfect for those seeking single-level living with a spacious yard."
    }
];

// Initialize data in localStorage if not exists
function initializeData() {
    if (!localStorage.getItem('properties')) {
        localStorage.setItem('properties', JSON.stringify(initialProperties));
    }
    if (!localStorage.getItem('favorites')) {
        localStorage.setItem('favorites', JSON.stringify([]));
    }
    if (!localStorage.getItem('nextPropertyId')) {
        localStorage.setItem('nextPropertyId', '11');
    }
}