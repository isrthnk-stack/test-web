
// ========================================
// TARGET SHOPPING BAZAR
// 100 ITEMS COLLECTION CATALOGUE
// ========================================

// Tested Unsplash image fallback
const fallbackImage =
    "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&auto=format&fit=crop";

// Collection categories and sample items
const collections = [
    {
        category: "Men's Fashion",
        items: [
            "Men's Shirts", "Men's T-Shirts", "Men's Jeans",
            "Men's Trousers", "Men's Jackets", "Men's Casual Wear",
            "Men's Formal Wear", "Men's Hoodies", "Men's Shorts",
            "Men's Traditional Wear", "Men's Watches", "Men's Belts"
        ],
        images: [
            "photo-1617137968427-85924c800a22",
            "photo-1515886657613-9f3515b0c78f",
            "photo-1490114538077-0a7f8cb49891"
        ]
    },
    {
        category: "Women's Fashion",
        items: [
            "Women's Dresses", "Women's Tops", "Women's Sarees",
            "Women's Jeans", "Women's Skirts", "Women's Blouses",
            "Women's Kurtis", "Women's Casual Wear", "Women's Party Wear",
            "Women's Leggings", "Women's Traditional Wear", "Women's Nightwear"
        ],
        images: [
            "photo-1515886657613-9f3515b0c78f",
            "photo-1483985988355-763728e1935b",
            "photo-1490481651871-ab68de25d43d"
        ]
    },
    {
        category: "Kids Fashion",
        items: [
            "Boys T-Shirts", "Boys Shirts", "Boys Jeans",
            "Boys Shorts", "Boys Casual Wear", "Boys Formal Wear",
            "Girls Dresses", "Girls Tops", "Girls Skirts",
            "Girls Leggings", "Baby Clothing", "Kids Party Wear"
        ],
        images: [
            "photo-1503919005314-30d93d07d823",
            "photo-1519238263530-99bdd11df2ea",
            "photo-1516627145497-ae6968895b74"
        ]
    },
    {
        category: "Perfumes & Fragrances",
        items: [
            "Fogg Perfumes", "Crave Men's Perfume", "Men's Fragrances",
            "Women's Fragrances", "Body Sprays", "Deodorants",
            "Perfume Gift Sets", "Floral Fragrances", "Fresh Fragrances",
            "Perfume Bottles", "Roll On Perfumes", "Fragrance Collections"
        ],
        images: [
            "photo-1541643600914-78b084683601",
            "photo-1594035910387-fea47794261f",
            "photo-1592945403244-b3fbafd7f539"
        ]
    },
    {
        category: "Beauty & Personal Care",
        items: [
            "Makeup Products", "Lipsticks", "Face Creams",
            "Skincare Products", "Face Wash", "Hair Care",
            "Shampoo", "Conditioner", "Beauty Accessories",
            "Nail Care", "Personal Care"
        ],
        images: [
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1596462502278-27bfdc403348",
            "photo-1522335789203-aabd1fc54bc9"
        ]
    },
    {
        category: "Bags & Accessories",
        items: [
            "Women's Handbags", "Men's Wallets", "Backpacks",
            "School Bags", "Travel Bags", "Ladies Purses",
            "Belts", "Sunglasses", "Watches",
            "Fashion Accessories", "Wallet Collections"
        ],
        images: [
            "photo-1548036328-c9fa89d128fa",
            "photo-1553062407-98eeb64c6a62",
            "photo-1523275335684-37898b6baf30"
        ]
    },
    {
        category: "Fabrics & Materials",
        items: [
            "Cotton Fabrics", "Silk Fabrics", "Printed Fabrics",
            "Linen Fabrics", "Satin Fabrics", "Dress Materials",
            "Floral Fabrics", "Traditional Fabrics",
            "Textile Materials", "Fabric Collections"
        ],
        images: [
            "photo-1528459801416-a9e53bbf4e17",
            "photo-1605000797499-95a51c5269ae",
            "photo-1558618666-fcd25c85cd64"
        ]
    },
    {
        category: "Toys & Gifts",
        items: [
            "Teddy Bears", "Soft Toys", "Educational Toys",
            "Kids Toys", "Dolls", "Toy Cars",
            "Gift Boxes", "Birthday Gifts",
            "Gift Accessories", "Special Gifts"
        ],
        images: [
            "photo-1558877385-81a1d4c8e3e5",
            "photo-1560961911-ba7ef651a56c",
            "photo-1515488042361-ee00e0ddd4e4"
        ]
    },
    {
        category: "Footwear",
        items: [
            "Men's Shoes", "Women's Shoes", "Kids Shoes",
            "Men's Sneakers", "Women's Sneakers", "Sandals",
            "Slippers", "Sports Shoes", "Casual Footwear",
            "Fashion Footwear"
        ],
        images: [
            "photo-1542291026-7eec264c27ff",
            "photo-1543163521-1bf539c55dd2",
            "photo-1460353581641-37baddab0fa2"
        ]
    }
];

// Create the 100 catalogue products
const products = [];

collections.forEach((collection) => {

    collection.items.forEach((item, index) => {

        const imageID =
            collection.images[index % collection.images.length];

        products.push({
            name: item,
            category: collection.category,
            image: `https://images.unsplash.com/${imageID}?w=600&auto=format&fit=crop`
        });

    });

});

// Display products on the page
const catalogueGrid = document.getElementById("catalogueGrid");
const catalogueCount = document.getElementById("catalogueCount");

function displayProducts(category = "All") {

    if (!catalogueGrid) {
        console.error("Catalogue grid not found!");
        return;
    }

    catalogueGrid.innerHTML = "";

    const filteredProducts = category === "All"
        ? products
        : products.filter(product => product.category === category);

    filteredProducts.forEach((product) => {

        const card = document.createElement("div");
        card.className = "catalogue-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        // Show fallback if an image fails
        image.onerror = function () {
            this.onerror = null;
            this.src = fallbackImage;
        };

        const details = document.createElement("div");
        details.className = "catalogue-details";

        const categoryName = document.createElement("p");
        categoryName.textContent = product.category;

        const productName = document.createElement("h3");
        productName.textContent = product.name;

        const enquiryButton = document.createElement("a");
        enquiryButton.className = "catalogue-btn";
        enquiryButton.textContent = "Enquire on WhatsApp";

        const message = encodeURIComponent(
            "Hello TARGET SHOPPING BAZAR, I would like to enquire about " +
            product.name + "."
        );

        enquiryButton.href =
            "https://wa.me/94772914951?text=" + message;

        enquiryButton.target = "_blank";
        enquiryButton.rel = "noopener noreferrer";

        details.appendChild(categoryName);
        details.appendChild(productName);
        details.appendChild(enquiryButton);

        card.appendChild(image);
        card.appendChild(details);

        catalogueGrid.appendChild(card);

    });

    if (catalogueCount) {
        catalogueCount.textContent =
            `Showing ${filteredProducts.length} collection items`;
    }
}

// Category filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {

    button.addEventListener("click", function () {

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const selectedCategory = this.dataset.category;

        displayProducts(selectedCategory);

    });

});

// Load all products when page opens
displayProducts("All");

console.log("TARGET SHOPPING BAZAR - " + products.length + " Catalogue Items Loaded");
