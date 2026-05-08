const galleryItems = [
    {
        id: 1,
        category: "Living Room",
        image: "images/gallery/living-rooms/item-1.jpg",
        size: "wide",
        alt: "Luxury living room with premium curtains"
    },
    {
        id: 2,
        category: "Bedroom",
        image: "images/gallery/bedrooms/item-1.jpg",
        size: "tall",
        alt: "Cozy bedroom with blackout curtains"
    },
    {
        id: 3,
        category: "Living Room",
        image: "images/gallery/living-rooms/item-2.jpg",
        size: "normal",
        alt: "Modern sunlit lounge"
    },
    {
        id: 4,
        category: "Office",
        image: "images/gallery/offices/item-1.jpg",
        size: "wide",
        alt: "Executive office with sleek blinds"
    },
    {
        id: 5,
        category: "Dining Room",
        image: "images/gallery/dining-rooms/item-1.jpg",
        size: "normal",
        alt: "Elegant dining room setup"
    },
    {
        id: 6,
        category: "Hotel & Hospitality",
        image: "images/gallery/hotels/item-1.jpg",
        size: "tall",
        alt: "Luxury hotel suite curtains"
    },
    {
        id: 7,
        category: "Luxury Villas",
        image: "images/gallery/villas/item-1.jpg",
        size: "wide",
        alt: "Premium villa window styling"
    },
    {
        id: 8,
        category: "Bedroom",
        image: "images/gallery/bedrooms/item-2.jpg",
        size: "normal",
        alt: "Minimalist bedroom curtains"
    }
];

function renderGallery(filter = "All Rooms") {
    const container = document.getElementById("galleryGrid");
    if (!container) return;

    container.innerHTML = "";

    const filteredItems = filter === "All Rooms" 
        ? galleryItems 
        : galleryItems.filter(item => item.category === filter);

    filteredItems.forEach(item => {
        const div = document.createElement("div");
        div.className = `masonry-item ${item.size} reveal`;
        
        div.innerHTML = `
            <img src="${item.image}" alt="${item.alt}" onerror="this.src='images/hero-luxury-curtains.png'">
            <div class="gallery-overlay">
                <span>${item.category}</span>
            </div>
        `;
        
        container.appendChild(div);
    });

    // Re-initialize GSAP reveal animations for new items
    if (window.gsap) {
        gsap.from(".masonry-item.reveal", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".gallery-masonry",
                start: "top 80%"
            }
        });
    }
}

// Event Listeners for Filters
document.addEventListener("DOMContentLoaded", () => {
    const filters = document.querySelectorAll(".gallery-filter-item");
    
    filters.forEach(filter => {
        filter.addEventListener("click", () => {
            // Update UI
            filters.forEach(f => f.classList.remove("active"));
            filter.classList.add("active");
            
            // Filter Gallery
            renderGallery(filter.textContent.trim());
        });
    });

    // Initial Render
    renderGallery();
});
