/**
 * HOW TO ADD A NEW DESIGN:
 * 1. Upload your image to the "images/designs/" folder.
 * 2. Copy one of the objects below and paste it at the end of the list.
 * 3. Update the 'title', 'category', 'color', 'material' and 'image' path.
 * 4. Save this file, and the collection page will update automatically!
 */
const products = [
    {
        id: 1,
        title: "Luxe Sheer Curtain",
        category: "Sheer Curtains",
        material: "Silk Blend",
        colorName: "White",
        image: "images/collection-curtain-01.png",
        badge: "NEW",
        colors: ["#e3d5c1", "#8e8e8e", "#4a5d4e"]
    },
    {
        id: 2,
        title: "Sage Linen Curtain",
        category: "Linen Curtains",
        material: "Linen",
        colorName: "Green",
        image: "images/collection-bedroom.jpg",
        badge: "",
        colors: ["#fbf8f2", "#75816b", "#8e8e8e"]
    },
    {
        id: 3,
        title: "Blackout Classic Curtain",
        category: "Blackout Curtains",
        material: "Polyester",
        colorName: "Black",
        image: "images/collection-motorized.jpg",
        badge: "",
        colors: ["#20242a", "#fbf8f2", "#8e8e8e"]
    },
    {
        id: 4,
        title: "Sand Beige Curtain",
        category: "Linen Curtains",
        material: "Linen",
        colorName: "Beige",
        image: "images/collection-living-room.jpg",
        badge: "",
        colors: ["#e3d5c1", "#fff8e7", "#8e8e8e"]
    },
    {
        id: 5,
        title: "Emerald Velvet Curtain",
        category: "Velvet Curtains",
        material: "Velvet",
        colorName: "Green",
        image: "images/hero-living-room.jpg",
        badge: "",
        colors: ["#004d40", "#8e8e8e", "#20242a"]
    },
    {
        id: 6,
        title: "Patterned Elegance Curtain",
        category: "Patterned Curtains",
        material: "Cotton",
        colorName: "Beige",
        image: "images/collection-office.jpg",
        badge: "",
        colors: ["#e3d5c1", "#8e8e8e", "#4a5d4e"]
    },
    {
        id: 7,
        title: "Soft Grey Linen Curtain",
        category: "Linen Curtains",
        material: "Linen",
        colorName: "Grey",
        image: "images/gallery-modern-home.jpg",
        badge: "",
        colors: ["#8e8e8e", "#20242a", "#fbf8f2"]
    },
    {
        id: 8,
        title: "Ivory Sheer Curtain",
        category: "Sheer Curtains",
        material: "Silk Blend",
        colorName: "White",
        image: "images/gallery-warm-living.jpg",
        badge: "",
        colors: ["#fff8e7", "#e3d5c1", "#8e8e8e"]
    },
    {
        id: 9,
        title: "Linen Sheer Curtain",
        category: "Sheer Curtains",
        material: "Linen",
        colorName: "White",
        image: "images/gallery-curtain-detail.jpg",
        badge: "",
        colors: ["#fbf8f2", "#e3d5c1", "#fff8e7"]
    },
    {
        id: 10,
        title: "Luxury Velvet Drape",
        category: "Velvet Curtains",
        material: "Velvet",
        colorName: "Brown",
        image: "images/hero background home-1.png",
        badge: "",
        colors: ["#4b3621", "#20242a", "#4a5d4e"]
    },
    {
        id: 11,
        title: "Minimalist Roller Blind",
        category: "Blackout Curtains",
        material: "Polyester",
        colorName: "White",
        image: "images/collection-office.jpg",
        badge: "",
        colors: ["#white", "#8e8e8e", "#e3d5c1"]
    },
    {
        id: 12,
        title: "Classic Patterned Curtain",
        category: "Patterned Curtains",
        material: "Cotton",
        colorName: "Beige",
        image: "images/gallery-bedroom.jpg",
        badge: "",
        colors: ["#e3d5c1", "#fff8e7", "#8e8e8e"]
    },
    {
        id: 13,
        title: "Classic Patterned Curtain",
        category: "Patterned Curtains",
        material: "Cotton",
        colorName: "Beige",
        image: "images/gallery-bedroom.jpg",
        badge: "",
        colors: ["#e3d5c1", "#fff8e7", "#8e8e8e"]
    }
];

let activeFilters = {
    category: "All Curtains",
    color: null,
    materials: []
};

function renderProducts(productsToRender) {
    const grid = document.getElementById("productGrid");
    if (!grid) return;

    if (productsToRender.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #999;">No designs found matching your filters.</div>`;
        return;
    }

    grid.innerHTML = productsToRender.map(product => `
        <div class="product-card">
            <div class="product-image-wrapper">
                ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}
                <button class="wishlist-btn"><i class="fa-regular fa-heart"></i></button>
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
            </div>
            <div class="product-footer">
                <div class="product-swatches">
                    ${product.colors.map(color => `<span class="swatch" style="background: ${color};"></span>`).join("")}
                </div>
                <div class="add-to-cart-plus"><i class="fa-solid fa-plus"></i></div>
            </div>
        </div>
    `).join("");

    // Update results count
    const countLabel = document.querySelector(".results-count");
    if (countLabel) {
        countLabel.textContent = `Showing ${productsToRender.length} of ${products.length} results`;
    }
}

function applyFilters() {
    let filtered = products.filter(p => {
        const catMatch = activeFilters.category === "All Curtains" || p.category === activeFilters.category;
        const colorMatch = !activeFilters.color || p.colorName === activeFilters.color;
        const materialMatch = activeFilters.materials.length === 0 || activeFilters.materials.includes(p.material);

        return catMatch && colorMatch && materialMatch;
    });

    renderProducts(filtered);
}

// Initial render and filter setup
document.addEventListener("DOMContentLoaded", () => {
    renderProducts(products);

    // Category filtering
    const categoryItems = document.querySelectorAll(".filter-list li");
    categoryItems.forEach(item => {
        item.addEventListener("click", () => {
            categoryItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");
            activeFilters.category = item.textContent.split(" ").slice(0, -1).join(" ").trim() || item.textContent.trim();
            if (item.textContent.includes("All Curtains")) activeFilters.category = "All Curtains";
            applyFilters();
        });
    });

    // Color filtering
    const colorOptions = document.querySelectorAll(".color-option");
    colorOptions.forEach(option => {
        option.addEventListener("click", () => {
            const color = option.textContent.trim();
            if (activeFilters.color === color) {
                activeFilters.color = null;
                option.style.fontWeight = "normal";
                option.style.color = "var(--muted)";
            } else {
                colorOptions.forEach(o => {
                    o.style.fontWeight = "normal";
                    o.style.color = "var(--muted)";
                });
                activeFilters.color = color;
                option.style.fontWeight = "bold";
                option.style.color = "var(--ink)";
            }
            applyFilters();
        });
    });

    // Material filtering
    const materialCheckboxes = document.querySelectorAll(".checkbox-item input");
    materialCheckboxes.forEach(checkbox => {
        checkbox.addEventListener("change", () => {
            const material = checkbox.parentElement.textContent.trim();
            if (checkbox.checked) {
                activeFilters.materials.push(material);
            } else {
                activeFilters.materials = activeFilters.materials.filter(m => m !== material);
            }
            applyFilters();
        });
    });

    // Reset filters
    const resetBtn = document.querySelector(".btn-reset");
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            activeFilters = { category: "All Curtains", color: null, materials: [] };
            categoryItems.forEach(i => i.classList.remove("active"));
            categoryItems[0].classList.add("active");
            colorOptions.forEach(o => {
                o.style.fontWeight = "normal";
                o.style.color = "var(--muted)";
            });
            materialCheckboxes.forEach(c => c.checked = false);
            applyFilters();
        });
    }
});
