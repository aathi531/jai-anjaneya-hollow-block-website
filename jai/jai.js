// ======================================
// JAI ANJANEYA HOLLOW BLOCK
// WEBSITE JAVASCRIPT
// ======================================


// ======================================
// 1. BUSINESS SETTINGS
// ======================================

const BUSINESS_WHATSAPP = "918270490189";


// ======================================
// 2. PRODUCT DATA (DEFAULT PRODUCTS)
// ======================================

let products = [

    {
        id: 1,
        name: "Hollow Block",
        category: "Hollow Blocks",
        image: "https://images.unsplash.com/photo-1590050734386-0d9d1e2b2a5d?auto=format&fit=crop&w=800&q=80",
        description: "Strong concrete hollow blocks for construction projects.",
        dimensions: "Replace with actual dimensions",
        material: "Concrete",
        details: [
            "Concrete construction block",
            "Suitable for construction projects",
            "Dimensions to be confirmed",
            "Contact for availability"
        ]
    },

    {
        id: 2,
        name: "Precast Compound Wall",
        category: "Compound Walls",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        description: "Precast concrete compound wall panels and posts.",
        dimensions: "Custom dimensions",
        material: "Precast Concrete",
        details: [
            "Precast concrete panels",
            "Multiple design options",
            "Custom project requirements",
            "Contact for details"
        ]
    },

    {
        id: 3,
        name: "Precast Septic Tank",
        category: "Septic Tanks",
        image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=800&q=80",
        description: "Precast concrete septic tank products.",
        dimensions: "Various sizes",
        material: "Concrete",
        details: [
            "Precast concrete construction",
            "Multiple sizes",
            "Capacity depends on model",
            "Contact for specifications"
        ]
    },

    {
        id: 4,
        name: "Concrete Jalli",
        category: "Jalli",
        image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=800&q=80",
        description: "Concrete decorative and ventilation jalli blocks.",
        dimensions: "Various designs",
        material: "Concrete",
        details: [
            "Decorative concrete design",
            "Ventilation applications",
            "Multiple patterns",
            "Contact for availability"
        ]
    },

    {
        id: 5,
        name: "Paver Blocks",
        category: "Paver Blocks",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
        description: "Concrete paver blocks for outdoor flooring.",
        dimensions: "Various shapes and sizes",
        material: "Concrete",
        details: [
            "Outdoor flooring applications",
            "Multiple shapes",
            "Different colours and designs",
            "Contact for details"
        ]
    },

    {
        id: 6,
        name: "Cement",
        category: "Cement",
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
        description: "Construction cement and building materials.",
        dimensions: "Bag sizes depend on product",
        material: "Cement",
        details: [
            "Construction material",
            "Brand and type details to be added",
            "Availability may vary",
            "Contact for information"
        ]
    },

    {
        id: 7,
        name: "Concrete Compound Wall Panel",
        category: "Compound Walls",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80",
        description: "Concrete wall panel options for property boundaries.",
        dimensions: "Multiple panel sizes",
        material: "Precast Concrete",
        details: [
            "Precast wall panels",
            "Multiple design options",
            "Panel and post combinations",
            "Contact for details"
        ]
    },

    {
        id: 8,
        name: "Concrete Building Block",
        category: "Hollow Blocks",
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
        description: "Concrete block products for building construction.",
        dimensions: "Sizes to be confirmed",
        material: "Concrete",
        details: [
            "Concrete building material",
            "Construction applications",
            "Product sizes to be added",
            "Contact for availability"
        ]
    }

];


// ======================================
// 3. DEFAULT COMPOUND WALL DESIGN DATA
// ======================================

const wallDesigns = [

    {
        name: "Classic Compound Wall",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Modern Compound Wall",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Concrete Panel Design",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Decorative Wall Design",
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Boundary Wall Design",
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Precast Wall Panels",
        image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80"
    }

];


// Firebase compound designs received from Firestore
let firebaseCompoundDesigns = [];


// ======================================
// 4. HELPER FUNCTION
// ======================================

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, function (character) {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];

    });

}


// ======================================
// 5. DISPLAY PRODUCTS
// ======================================

const productGrid = document.getElementById("productGrid");


function displayProducts(productList) {

    if (!productGrid) {
        console.warn("Product grid not found.");
        return;
    }

    productGrid.innerHTML = "";

    if (!productList || productList.length === 0) {

        productGrid.innerHTML = `
            <div class="no-products">
                <h3>No products found</h3>
                <p>Try another category or search term.</p>
            </div>
        `;

        return;
    }

    productList.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        const image = escapeHTML(product.image || "");
        const name = escapeHTML(product.name || "Product");
        const category = escapeHTML(product.category || "General");
        const description = escapeHTML(product.description || "");
        const material = escapeHTML(product.material || "Not specified");
        const productId = escapeHTML(product.id);

        card.innerHTML = `

            <div class="product-image">

                <img
                    src="${image}"
                    alt="${name}"
                    loading="lazy"
                >

                <span class="product-badge">
                    ${category}
                </span>

            </div>

            <div class="product-info">

                <h3>${name}</h3>

                <p>${description}</p>

                <div class="product-meta">
                    <span>Material: ${material}</span>
                    <span>View Details</span>
                </div>

                <button
                    class="details-button"
                    type="button"
                    onclick="openProductDetails('${productId}')"
                >
                    View Product Details
                </button>

            </div>

        `;

        productGrid.appendChild(card);

    });

}


// ======================================
// 6. CATEGORY FILTER
// ======================================

let currentCategory = "All";

const filterButtons = document.querySelectorAll(".filter-btn");


filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        currentCategory = this.dataset.category || "All";

        console.log("Category button clicked:", currentCategory);

        filterProducts();

    });

});


// ======================================
// 7. SEARCH + CATEGORY FILTER
// ======================================

const searchInput = document.getElementById("productSearch");


if (searchInput) {

    searchInput.addEventListener("input", filterProducts);

}


function filterProducts() {

    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    console.log("----------------------------------");
    console.log("Selected Category:", currentCategory);
    console.log("Search Text:", searchText);
    console.log("Total Products:", products.length);

    console.log(
        "Product Categories:",
        products.map(product => product.category)
    );


    const filteredProducts = products.filter(product => {

        const productCategory = String(product.category || "")
            .trim()
            .toLowerCase();

        const selectedCategory = String(currentCategory || "")
            .trim()
            .toLowerCase();


        const matchesCategory =
            selectedCategory === "all" ||
            productCategory === selectedCategory;


        const productName = String(product.name || "")
            .toLowerCase();

        const productDescription = String(product.description || "")
            .toLowerCase();


        const matchesSearch =
            productName.includes(searchText) ||
            productCategory.includes(searchText) ||
            productDescription.includes(searchText);


        return matchesCategory && matchesSearch;

    });


    console.log("Filtered Products:", filteredProducts.length);
    console.log("Filtered Product List:", filteredProducts);

    displayProducts(filteredProducts);

}


// ======================================
// 8. PRODUCT DETAILS MODAL
// ======================================

const productModal = document.getElementById("productModal");

const modalBody = document.getElementById("modalBody");

const modalClose = document.getElementById("modalClose");


function openProductDetails(productId) {

    const product = products.find(
        p => String(p.id) === String(productId)
    );

    if (!product || !productModal || !modalBody) {
        console.warn("Product or modal not found.");
        return;
    }


    const details = Array.isArray(product.details)
        ? product.details
        : [];

    const entry = product.entry || {};


    const specifications = [

        ["Category", product.category],

        ["Company / Brand", product.company || entry.company],

        [
            "Variant / Size",
            product.dimensions ||
            entry.size ||
            entry.height ||
            entry.capacity
        ],

        [
            "Price",
            product.price
                ? "₹" + product.price
                : (entry.price ? "₹" + entry.price : "Price on enquiry")
        ],

        ["Material / Type", product.material || entry.type],

        ["Grade", entry.grade],

        ["Height", entry.height],

        ["Panel Size", entry.panelSize],

        ["Design", entry.design],

        ["Thickness", entry.thickness],

        ["Colour", entry.colour],

        ["Capacity", entry.capacity],

        ["Bag Size", entry.bagSize],

        ["Unit", entry.unit]

    ].filter(item =>
        item[1] !== undefined &&
        item[1] !== null &&
        item[1] !== ""
    );


    modalBody.innerHTML = `

        <img
            src="${escapeHTML(product.image || "")}"
            alt="${escapeHTML(product.name || "Product")}"
        >

        <h2>${escapeHTML(product.name || "Product")}</h2>

        <p>${escapeHTML(product.description || "")}</p>

        <div class="specifications">

            <h3>Product Specifications</h3>

            <ul>

                ${specifications.map(item => `

                    <li>
                        <strong>${escapeHTML(item[0])}:</strong>
                        ${escapeHTML(item[1])}
                    </li>

                `).join("")}

            </ul>

        </div>


        ${details.length ? `

            <div class="specifications">

                <h3>Additional Information</h3>

                <ul>

                    ${details.map(detail => `

                        <li>${escapeHTML(detail)}</li>

                    `).join("")}

                </ul>

            </div>

        ` : ""}


        <button
            class="details-button"
            type="button"
            onclick="enquireProductDetails('${escapeHTML(product.id)}')"
        >

            Enquire About This Product

        </button>

    `;


    productModal.classList.add("active");

    document.body.style.overflow = "hidden";

}


// ======================================
// 9. PRODUCT DETAILS WHATSAPP ENQUIRY
// ======================================

function enquireProductDetails(productId) {

    const product = products.find(
        p => String(p.id) === String(productId)
    );

    if (!product) return;


    const entry = product.entry || {};

    const company =
        product.company ||
        entry.company ||
        "Not specified";

    const size =
        product.dimensions ||
        entry.size ||
        entry.height ||
        entry.capacity ||
        "Not specified";

    const price =
        product.price ||
        entry.price ||
        "Price on enquiry";


    const message =

        `Hello Jai Anjaneya Hollow Block,\n\n` +

        `I am interested in this product:\n` +

        `Product: ${product.name || "Product"}\n` +

        `Category: ${product.category || "Not specified"}\n` +

        `Company / Brand: ${company}\n` +

        `Variant / Size: ${size}\n` +

        `Price: ${
            price === "Price on enquiry"
                ? price
                : "₹" + price
        }\n\n` +

        `Please share more details.`;


    const url =

        `https://wa.me/${BUSINESS_WHATSAPP}` +

        `?text=${encodeURIComponent(message)}`;


    window.open(url, "_blank");

}


// ======================================
// 10. CLOSE PRODUCT MODAL
// ======================================

function closeModal() {

    if (!productModal) return;

    productModal.classList.remove("active");

    document.body.style.overflow = "auto";

}


if (modalClose) {

    modalClose.addEventListener("click", closeModal);

}


if (productModal) {

    productModal.addEventListener("click", function (event) {

        if (event.target === productModal) {

            closeModal();

        }

    });

}


document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeModal();

    }

});


// ======================================
// 11. WHATSAPP PRODUCT ENQUIRY
// ======================================

function enquireProduct(productName) {

    const message =

        `Hello Jai Anjaneya Hollow Block, ` +

        `I am interested in ${productName}. ` +

        `Please share product details.`;


    const url =

        `https://wa.me/${BUSINESS_WHATSAPP}` +

        `?text=${encodeURIComponent(message)}`;


    window.open(url, "_blank");

}


// ======================================
// 12. DISPLAY COMPOUND WALL GALLERY
// ======================================

const designGallery = document.getElementById("designGallery");


// Display Firebase designs when available.
// If Firebase designs are not yet loaded,
// display the original sample designs.

function displayWallDesigns() {

    if (!designGallery) return;

    designGallery.innerHTML = "";


    // ======================================
    // USE FIREBASE DESIGNS IF AVAILABLE
    // ======================================

    if (
        Array.isArray(firebaseCompoundDesigns) &&
        firebaseCompoundDesigns.length > 0
    ) {

        firebaseCompoundDesigns.forEach((design, index) => {

            const card = document.createElement("div");

            card.className = "gallery-card";


            const firstImage =
                Array.isArray(design.images) &&
                design.images.length > 0
                    ? design.images[0].url
                    : "";


            const imageURL = escapeHTML(firstImage);

            const designName = escapeHTML(
                design.designName || "Compound Wall Design"
            );

            const designHeight = escapeHTML(
                design.height ? `${design.height} Feet` : ""
            );

            const designSizes = escapeHTML(
                Array.isArray(design.sizes)
                    ? design.sizes.join(", ")
                    : ""
            );

            const designDescription = escapeHTML(
                design.description || ""
            );


            card.innerHTML = `

                <img
                    src="${imageURL}"
                    alt="${designName}"
                    loading="lazy"
                >

                <div class="gallery-card-content">

                    <h3>${designName}</h3>

                    ${designHeight ? `
                        <p class="design-height">
                            Height: ${designHeight}
                        </p>
                    ` : ""}

                    ${designSizes ? `
                        <p class="design-sizes">
                            Sizes: ${designSizes}
                        </p>
                    ` : ""}

                    ${designDescription ? `
                        <p class="design-description">
                            ${designDescription}
                        </p>
                    ` : ""}

                    <button
                        type="button"
                        onclick="enquireFirebaseDesign(${index})"
                    >
                        Enquire About Design
                    </button>

                </div>

            `;


            designGallery.appendChild(card);

        });


        console.log(
            "Firebase compound designs displayed:",
            firebaseCompoundDesigns.length
        );

        return;

    }


    // ======================================
    // FALLBACK: ORIGINAL DEFAULT DESIGNS
    // ======================================

    wallDesigns.forEach((design, index) => {

        const card = document.createElement("div");

        card.className = "gallery-card";


        card.innerHTML = `

            <img
                src="${escapeHTML(design.image)}"
                alt="${escapeHTML(design.name)}"
                loading="lazy"
            >

            <h3>${escapeHTML(design.name)}</h3>

            <button
                type="button"
                onclick="enquireDesign(${index})"
            >

                Enquire About Design

            </button>

        `;


        designGallery.appendChild(card);

    });

}


// ======================================
// 12A. RECEIVE FIREBASE COMPOUND DESIGNS
// ======================================

// customer-products.js or another Firebase
// module will call this function after loading
// the compoundDesigns collection.

window.setFirebaseCompoundDesigns = function (designs) {

    if (!Array.isArray(designs)) {

        console.error(
            "Invalid Firebase compound design data."
        );

        return;

    }


    // Only display published designs to customers

    firebaseCompoundDesigns = designs.filter(
        design => design.published === true
    );


    console.log(
        "Published Firebase compound designs received:",
        firebaseCompoundDesigns.length
    );


    // Refresh the gallery

    displayWallDesigns();

};


// ======================================
// 13. WALL DESIGN WHATSAPP ENQUIRY
// ======================================

function enquireDesign(index) {

    const design = wallDesigns[index];

    if (!design) return;


    const message =

        `Hello Jai Anjaneya Hollow Block, ` +

        `I am interested in the ${design.name}. ` +

        `Please share details.`;


    const url =

        `https://wa.me/${BUSINESS_WHATSAPP}` +

        `?text=${encodeURIComponent(message)}`;


    window.open(url, "_blank");

}


// ======================================
// 13A. FIREBASE DESIGN WHATSAPP ENQUIRY
// ======================================

function enquireFirebaseDesign(index) {

    const design = firebaseCompoundDesigns[index];

    if (!design) return;


    const sizes = Array.isArray(design.sizes)
        ? design.sizes.join(", ")
        : "Not specified";


    const height = design.height
        ? `${design.height} Feet`
        : "Not specified";


    const message =

        `Hello Jai Anjaneya Hollow Block,\n\n` +

        `I am interested in this Compound Wall Design:\n\n` +

        `Design Name: ${design.designName || "Compound Wall Design"}\n` +

        `Height: ${height}\n` +

        `Sizes: ${sizes}\n` +

        `Description: ${design.description || "Not specified"}\n\n` +

        `Please share the price and further details.`;


    const url =

        `https://wa.me/${BUSINESS_WHATSAPP}` +

        `?text=${encodeURIComponent(message)}`;


    window.open(url, "_blank");

}


// ======================================
// 14. WHATSAPP CONTACT BUTTONS
// ======================================

const whatsappButton = document.getElementById("whatsappButton");

const floatingWhatsapp = document.getElementById("floatingWhatsapp");


const generalMessage =

    "Hello Jai Anjaneya Hollow Block, " +

    "I would like to enquire about your products.";


const whatsappURL =

    `https://wa.me/${BUSINESS_WHATSAPP}` +

    `?text=${encodeURIComponent(generalMessage)}`;


if (whatsappButton) {

    whatsappButton.href = whatsappURL;

}


if (floatingWhatsapp) {

    floatingWhatsapp.href = whatsappURL;

}


// ======================================
// 15. MOBILE NAVIGATION
// ======================================

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.getElementById("navMenu");


if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("show");

    });


    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {

            navMenu.classList.remove("show");

        });

    });

}


// ======================================
// 16. ADMIN LOGIN POPUP
// ======================================

const adminModal = document.getElementById("adminModal");

const adminOpen = document.getElementById("adminOpen");

const adminClose = document.getElementById("adminClose");


if (adminOpen && adminModal) {

    adminOpen.addEventListener("click", function () {

        adminModal.style.display = "flex";

    });

}


if (adminClose && adminModal) {

    adminClose.addEventListener("click", function () {

        adminModal.style.display = "none";

    });

}


if (adminModal) {

    adminModal.addEventListener("click", function (event) {

        if (event.target === adminModal) {

            adminModal.style.display = "none";

        }

    });

}


// ======================================
// 17. FIREBASE PRODUCTS CONNECTION
// ======================================

window.setFirebaseProducts = function (firebaseProducts) {

    if (!Array.isArray(firebaseProducts)) {

        console.error("Invalid Firebase product data");

        return;

    }


    console.log("Firebase products received:", firebaseProducts);


    products = firebaseProducts;


    console.log("Updated Products:", products.length);

    console.log(
        "Firebase Categories:",
        products.map(product => product.category)
    );


    filterProducts();

};


// ======================================
// 18. INITIALIZE WEBSITE
// ======================================

displayProducts(products);


// Initial gallery display.
// Firebase designs will replace these when loaded.

displayWallDesigns();


console.log(
    "Jai Anjaneya Hollow Block website loaded successfully!"
);


// ======================================
// END OF JAI.JS
// ======================================