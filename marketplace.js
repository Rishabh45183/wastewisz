// ==========================================
// WASTEWISE AI - VERSION 4
// SMART VENDOR MARKETPLACE
// ==========================================


const marketplaceVendors = [

    {
        name: "Demo Green Recycler",
        location: "Kanpur",
        category: "Plastic",
        waste: [
    "Plastic",
    "Plastic Waste",
    "PET Plastic",
    "Plastic Bottle",
    "Bottle"
],
        price: "₹18–₹30/kg",
        minimum: "10 kg",
        minQuantity: 10,
        pickup: true,
        rating: 4.7,
        verified: true
    },

    {
        name: "Demo Paper Recycling Hub",
        location: "Kanpur",
        category: "Paper",
        waste: ["Paper", "Newspaper", "Cardboard", "Books"],
        price: "₹8–₹16/kg",
        minimum: "20 kg",
        minQuantity: 20,
        pickup: true,
        rating: 4.5,
        verified: true
    },

    {
        name: "Demo Metal Scrap Center",
        location: "Kanpur",
        category: "Metal",
        waste: ["Metal", "Iron", "Copper", "Aluminium"],
        price: "₹30–₹650/kg",
        minimum: "5 kg",
        minQuantity: 5,
        pickup: true,
        rating: 4.8,
        verified: true
    },

    {
        name: "Demo E-Waste Recycler",
        location: "Kanpur",
        category: "E-Waste",
        waste: [
            "E-Waste",
            "Mobile",
            "Laptop",
            "Battery",
            "Charger"
        ],
        price: "₹50–₹500/kg",
        minimum: "1 kg",
        minQuantity: 1,
        pickup: false,
        rating: 4.6,
        verified: true
    },

    {
        name: "Demo Glass Recycling Unit",
        location: "Kanpur",
        category: "Glass",
        waste: [
            "Glass",
            "Glass Bottle",
            "Glass Jar"
        ],
        price: "₹3–₹8/kg",
        minimum: "25 kg",
        minQuantity: 25,
        pickup: true,
        rating: 4.3,
        verified: true
    },

    {
        name: "Demo Textile Recovery Center",
        location: "Lucknow",
        category: "Textile",
        waste: [
            "Textile",
            "Clothing",
            "Fabric"
        ],
        price: "₹10–₹25/kg",
        minimum: "15 kg",
        minQuantity: 15,
        pickup: true,
        rating: 4.4,
        verified: true
    },

    {
        name: "Demo Organic Waste Center",
        location: "Kanpur",
        category: "Organic",
        waste: [
            "Organic",
            "Food Waste",
            "Garden Waste"
        ],
        price: "₹1–₹5/kg",
        minimum: "20 kg",
        minQuantity: 20,
        pickup: true,
        rating: 4.2,
        verified: true
    },
        {
        name: "Demo Rubber & Tyre Recycler",
        location: "Kanpur",
        category: "Rubber",
        waste: [
            "Rubber",
            "Tyre",
            "Tire"
        ],
        price: "₹8–₹20/kg",
        minimum: "10 kg",
        minQuantity: 10,
        pickup: true,
        rating: 4.4,
        verified: true
    },

    {
        name: "Demo Wood Recovery Center",
        location: "Kanpur",
        category: "Wood",
        waste: [
            "Wood",
            "Furniture",
            "Wood Scrap"
        ],
        price: "₹5–₹20/kg",
        minimum: "20 kg",
        minQuantity: 20,
        pickup: true,
        rating: 4.3,
        verified: true
    },

    {
        name: "Demo Construction Material Recycler",
        location: "Kanpur",
        category: "Construction",
        waste: [
            "Construction",
            "Concrete",
            "Brick",
            "Cement"
        ],
        price: "₹1–₹8/kg",
        minimum: "50 kg",
        minQuantity: 50,
        pickup: true,
        rating: 4.2,
        verified: true
    },

    {
        name: "Demo Special Waste Handler",
        location: "Kanpur",
        category: "Special",
        waste: [
            "Medicine",
            "Paint",
            "Used Cooking Oil",
            "Special Waste"
        ],
        price: "Category dependent",
        minimum: "5 kg",
        minQuantity: 5,
        pickup: false,
        rating: 4.1,
        verified: true
    }

];


// Make database available to script.js
window.marketplaceVendors = marketplaceVendors;


// ==========================================
// CREATE MARKETPLACE
// ==========================================

function createMarketplace() {

    if (
        document.getElementById(
            "vendorMarketplace"
        )
    ) {

        return;

    }


    const marketplace =
        document.createElement("section");


    marketplace.id =
        "vendorMarketplace";


    marketplace.className =
        "vendor-marketplace";


    marketplace.innerHTML = `

        <div class="marketplace-header">

            <span class="section-tag">
                ♻️ RECYCLING MARKETPLACE
            </span>

            <h2>
                Find a Vendor for Your Waste
            </h2>

            <p>
                Connect with recyclers and waste buyers
                based on your waste type.
            </p>

        </div>


        <!-- SMART MATCH AREA -->

        <div
            id="smartMatchArea"
            class="smart-match-area">

            <div class="smart-match-placeholder">

                🤖

                <h3>
                    Smart Vendor Matching
                </h3>

                <p>
                    Search for a waste item above and
                    click "Find Matching Vendors".
                </p>

            </div>

        </div>


        <!-- FILTERS -->

        <div class="vendor-filters">

            <button
                class="vendor-filter active"
                onclick="filterMarketplace('All', this)">

                All

            </button>


            <button
                class="vendor-filter"
                onclick="filterMarketplace('Plastic', this)">

                🧴 Plastic

            </button>


            <button
                class="vendor-filter"
                onclick="filterMarketplace('Paper', this)">

                📄 Paper

            </button>


            <button
                class="vendor-filter"
                onclick="filterMarketplace('Metal', this)">

                🔩 Metal

            </button>


            <button
                class="vendor-filter"
                onclick="filterMarketplace('E-Waste', this)">

                💻 E-Waste

            </button>


            <button
                class="vendor-filter"
                onclick="filterMarketplace('Glass', this)">

                🍾 Glass

            </button>


            <button
                class="vendor-filter"
                onclick="filterMarketplace('Textile', this)">

                👕 Textile

            </button>


            <button
                class="vendor-filter"
                onclick="filterMarketplace('Organic', this)">

                🌱 Organic

            </button>

        </div>


        <!-- VENDOR CARDS -->

        <div
            id="vendorCards"
            class="vendor-cards">

        </div>

    `;


    document.body.appendChild(
        marketplace
    );


    displayMarketplaceVendors(
        marketplaceVendors
    );

}


// ==========================================
// DISPLAY VENDORS
// ==========================================

function displayMarketplaceVendors(vendors) {

    const container =
        document.getElementById(
            "vendorCards"
        );


    if (!container) {

        return;

    }


    if (vendors.length === 0) {

        container.innerHTML = `

            <div class="no-vendors">

                <div class="no-vendor-icon">
                    🔍
                </div>

                <h3>
                    No matching vendors found
                </h3>

                <p>
                    We don't have a demo vendor
                    for this waste category yet.
                </p>

            </div>

        `;

        return;

    }


    container.innerHTML =
        vendors.map(vendor => `

        <div class="vendor-card">

            <div class="vendor-top">

                <div class="vendor-icon">
                    ♻️
                </div>


                <div>

                    <h3>
                        ${vendor.name}
                    </h3>

                    <p class="vendor-location">
                        📍 ${vendor.location}
                    </p>

                </div>

            </div>


            <div class="vendor-category">

                ${vendor.category}

            </div>


            <div class="vendor-info">

                <div>

                    <span>
                        💰 Indicative Price
                    </span>

                    <strong>
                        ${vendor.price}
                    </strong>

                </div>


                <div>

                    <span>
                        📦 Minimum Quantity
                    </span>

                    <strong>
                        ${vendor.minQuantity} kg
                    </strong>

                </div>


                <div>

                    <span>
                        ⭐ Rating
                    </span>

                    <strong>
                        ${vendor.rating}/5
                    </strong>

                </div>


                <div>

                    <span>
                        🚚 Pickup
                    </span>

                    <strong>

                        ${
                            vendor.pickup
                            ? "Available"
                            : "Not Available"
                        }

                    </strong>

                </div>

            </div>


            <div class="accepted-waste">

                <span>
                    Accepts:
                </span>

                ${
                    vendor.waste.map(item =>
                        `<small>${item}</small>`
                    ).join("")
                }

            </div>


            <div class="vendor-status">

                ${
                    vendor.verified

                    ? `
                        <span class="verified">
                            ✓ Demo Verified
                        </span>
                      `

                    : `
                        <span>
                            Verification Pending
                        </span>
                      `
                }


                ${
                    vendor.pickup

                    ? `
                        <span class="pickup">
                            🚚 Pickup
                        </span>
                      `

                    : ""
                }

            </div>


            <button
                class="contact-vendor"
                onclick="contactDemoVendor('${vendor.name}')">

                Contact Vendor

            </button>

        </div>

    `).join("");

}


// ==========================================
// CATEGORY CONVERTER
// ==========================================

function getMarketplaceCategory(wasteCategory) {

    const category = String(wasteCategory || "").toLowerCase();

    // PLASTIC
    if (
        category.includes("plastic") ||
        category.includes("pet") ||
        category.includes("polymer") ||
        category.includes("recyclable") ||
        category.includes("dry")
    ) {
        return "Plastic";
    }

    // PAPER
    if (
        category.includes("paper") ||
        category.includes("cardboard") ||
        category.includes("newspaper") ||
        category.includes("book")
    ) {
        return "Paper";
    }

    // METAL
    if (
        category.includes("metal") ||
        category.includes("iron") ||
        category.includes("copper") ||
        category.includes("aluminium") ||
        category.includes("aluminum") ||
        category.includes("ferrous")
    ) {
        return "Metal";
    }

    // E-WASTE
    if (
        category.includes("electronic") ||
        category.includes("e-waste") ||
        category.includes("battery")
    ) {
        return "E-Waste";
    }

    // GLASS
    if (
        category.includes("glass")
    ) {
        return "Glass";
    }

    // TEXTILE
    if (
        category.includes("textile") ||
        category.includes("cloth") ||
        category.includes("fabric")
    ) {
        return "Textile";
    }

    // ORGANIC
    if (
        category.includes("organic") ||
        category.includes("wet") ||
        category.includes("biodegradable") ||
        category.includes("food") ||
        category.includes("garden")
    ) {
        return "Organic";
    }

    // RUBBER
    if (
        category.includes("rubber") ||
        category.includes("tyre") ||
        category.includes("tire")
    ) {
        return "Rubber";
    }

    // WOOD
    if (
        category.includes("wood") ||
        category.includes("furniture")
    ) {
        return "Wood";
    }

    // CONSTRUCTION
    if (
        category.includes("construction") ||
        category.includes("c&d") ||
        category.includes("concrete") ||
        category.includes("brick")
    ) {
        return "Construction";
    }

    // SPECIAL
    if (
        category.includes("special") ||
        category.includes("pharmaceutical") ||
        category.includes("medicine") ||
        category.includes("paint") ||
        category.includes("cooking oil")
    ) {
        return "Special";
    }

    return null;
}

// ==========================================
// SMART MATCHING - IMPROVED VERSION
// ==========================================

window.showSmartVendorMatches = function(waste, quantity = null) {

    const smartArea =
        document.getElementById("smartMatchArea");

    if (!smartArea) {
        return;
    }


    // Convert waste database category
    // into marketplace category
    const marketplaceCategory =
        getMarketplaceCategory(waste.category);


    // If category is not available
    if (!marketplaceCategory) {

        smartArea.innerHTML = `

            <div class="smart-match-box">

                <span class="smart-label">
                    🤖 SMART MATCH
                </span>

                <h3>
                    Vendor Matching
                </h3>

                <p>
                    We identified:
                    <strong>${waste.name}</strong>
                </p>

                <p>
                    Our marketplace is still expanding
                    for this type of waste.
                </p>

            </div>

        `;

        displayMarketplaceVendors(
            marketplaceVendors
        );

        return;
    }


    /*
     * STEP 1
     * Find all vendors that accept this
     * waste category.
     */

    let matchingVendors =
        marketplaceVendors.filter(
            vendor =>
                vendor.category ===
                marketplaceCategory
        );


    /*
     * STEP 2
     * IMPORTANT:
     *
     * Do NOT remove vendors just because
     * the quantity is below their minimum.
     *
     * Instead, show them with a warning.
     */

    let quantityEligibleVendors = [];

    let quantityWarningVendors = [];


    if (quantity !== null) {

        quantityEligibleVendors =
            matchingVendors.filter(
                vendor =>
                    quantity >= vendor.minQuantity
            );


        quantityWarningVendors =
            matchingVendors.filter(
                vendor =>
                    quantity < vendor.minQuantity
            );

    } else {

        quantityEligibleVendors =
            matchingVendors;

    }


    /*
     * STEP 3
     * Put eligible vendors first.
     * Vendors below minimum quantity
     * are still displayed.
     */

    matchingVendors =
        [
            ...quantityEligibleVendors,
            ...quantityWarningVendors
        ];


    /*
 * STEP 4
 * Smart ranking
 *
 * Priority:
 * 1. Quantity eligible
 * 2. Exact waste match
 * 3. Pickup availability
 * 4. Rating
 * 5. Price
 */

matchingVendors.sort(
    (a, b) => {

        let scoreA = 0;
        let scoreB = 0;


        /*
         * 1. QUANTITY ELIGIBILITY
         *
         * Vendors that can accept the
         * user's quantity get highest priority.
         */

        if (quantity !== null) {

            if (quantity >= a.minQuantity) {
                scoreA += 100;
            } else {
                scoreA -= 50;
            }

            if (quantity >= b.minQuantity) {
                scoreB += 100;
            } else {
                scoreB -= 50;
            }

        }


        /*
         * 2. EXACT WASTE MATCH
         */

        const wasteName =
            String(waste.name || "").toLowerCase();

        const aWaste =
            Array.isArray(a.waste)
                ? a.waste.join(" ").toLowerCase()
                : String(a.waste || "").toLowerCase();

        const bWaste =
            Array.isArray(b.waste)
                ? b.waste.join(" ").toLowerCase()
                : String(b.waste || "").toLowerCase();


        const wasteWords =
            wasteName.split(/\s+/);


        wasteWords.forEach(word => {

            if (
                word.length > 2 &&
                aWaste.includes(word)
            ) {
                scoreA += 20;
            }

            if (
                word.length > 2 &&
                bWaste.includes(word)
            ) {
                scoreB += 20;
            }

        });


        /*
         * 3. PICKUP AVAILABILITY
         */

        if (a.pickup) {
            scoreA += 15;
        }

        if (b.pickup) {
            scoreB += 15;
        }


        /*
         * 4. RATING
         */

        scoreA +=
            Number(a.rating || 0) * 10;

        scoreB +=
            Number(b.rating || 0) * 10;


        /*
         * 5. LOWER MINIMUM QUANTITY
         *
         * If both vendors are otherwise similar,
         * prefer the vendor with the lower
         * minimum quantity.
         */

        if (
            quantity !== null &&
            quantity >= a.minQuantity &&
            quantity >= b.minQuantity
        ) {

            if (a.minQuantity < b.minQuantity) {
                scoreA += 5;
            }

            if (b.minQuantity < a.minQuantity) {
                scoreB += 5;
            }

        }


        return scoreB - scoreA;

    }
);/*
     * STEP 5
     * Best vendor
     */

    const bestVendor =
        matchingVendors[0];


    /*
     * STEP 6
     * Smart result message
     */

    let quantityMessage = "";


    if (quantity !== null && bestVendor) {

        if (
            quantity >=
            bestVendor.minQuantity
        ) {

            quantityMessage = `

                <div class="match-success">

                    ✅ Your quantity of
                    <strong>${quantity} kg</strong>
                    meets the vendor's minimum
                    quantity of
                    <strong>
                        ${bestVendor.minQuantity} kg
                    </strong>.

                </div>

            `;

        } else {

            quantityMessage = `

                <div class="match-warning">

                    ⚠️ You have
                    <strong>${quantity} kg</strong>.

                    This vendor normally prefers a
                    minimum of
                    <strong>
                        ${bestVendor.minQuantity} kg
                    </strong>.

                    You can still contact the vendor
                    to check whether they accept
                    smaller quantities.

                </div>

            `;

        }

    }


    /*
     * STEP 7
     * Display Smart Match
     */

    smartArea.innerHTML = `

        <div class="smart-match-box">

            <div class="smart-match-top">

                <div>

                    <span class="smart-label">
                        🤖 SMART MATCH
                    </span>

                    <h3>
                        Vendors matched for
                        ${waste.name}
                    </h3>

                    <p>

                        Category:
                        <strong>
                            ${marketplaceCategory}
                        </strong>

                    </p>

                    ${
                        quantity !== null
                        ? `
                            <p>
                                📦 Quantity:
                                <strong>
                                    ${quantity} kg
                                </strong>
                            </p>
                          `
                        : ""
                    }

                </div>

            </div>


            ${
                bestVendor

                ? `

                    <div class="best-vendor-summary">

                        <div class="best-vendor-icon">
                            🏆
                        </div>

                        <div>

                            <span>
                                BEST MATCH
                            </span>

                            <h4>
                                ${bestVendor.name}
                            </h4>

                            <p>
                                📍 ${bestVendor.location}
                                &nbsp; • &nbsp;
                                ⭐ ${bestVendor.rating}/5
                            </p>

                            <p>
                                💰 ${bestVendor.price}
                                &nbsp; • &nbsp;

                                🚚 ${
                                    bestVendor.pickup
                                    ? "Pickup Available"
                                    : "Pickup Not Available"
                                }

                            </p>

                        </div>

                    </div>

                    ${quantityMessage}
                    <div class="vendor-action-area">

    <button
        class="contact-vendor-btn"
        onclick="openPickupRequest('${bestVendor.name}', '${marketplaceCategory}', ${quantity !== null ? quantity : 0})"
    >
        📦 Request Pickup
    </button>

    <button
        class="contact-vendor-btn secondary"
        onclick="contactVendor('${bestVendor.name}')"
    >
        💬 Contact Vendor
    </button>

</div>

                `

                : `

                    <div class="match-warning">

                        ⚠️ No exact vendor was found
                        for this category yet.

                    </div>

                `

            }

        </div>

    `;


    /*
     * STEP 8
     * Display all relevant vendors.
     *
     * Even if quantity is below the minimum,
     * the vendor remains visible.
     */

    displayMarketplaceVendors(
        matchingVendors
    );

};    // ==========================================
// FILTER VENDORS
// ==========================================

function filterMarketplace(
    category,
    button
) {

    document
        .querySelectorAll(
            ".vendor-filter"
        )
        .forEach(btn =>
            btn.classList.remove(
                "active"
            )
        );


    button.classList.add(
        "active"
    );


    if (category === "All") {

        displayMarketplaceVendors(
            marketplaceVendors
        );

        return;

    }


    const filtered =
        marketplaceVendors.filter(
            vendor =>
                vendor.category ===
                category
        );


    displayMarketplaceVendors(
        filtered
    );

}


// ==========================================
// CONTACT VENDOR
// ==========================================

function contactDemoVendor(
    vendorName
) {

    alert(

        "Demo Marketplace\n\n" +

        "You selected:\n" +

        vendorName +

        "\n\n" +

        "Real contact and pickup booking " +
        "will be connected in a future version."

    );

}


// ==========================================
// START MARKETPLACE
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        createMarketplace();

    }
);
/*
 * ==========================================
 * VENDOR CONTACT & PICKUP REQUEST
 * ==========================================
 */


/*
 * CONTACT VENDOR
 */

window.contactVendor = function(vendorName) {

    alert(
        "💬 Contact Vendor\n\n" +
        "Vendor: " + vendorName + "\n\n" +
        "Vendor contact feature will be connected " +
        "to the marketplace system soon."
    );

};


/*
 * OPEN PICKUP REQUEST
 */

window.openPickupRequest = function(
    vendorName,
    wasteCategory,
    quantity
) {

    const existingModal =
        document.getElementById(
            "pickupRequestModal"
        );

    if (existingModal) {
        existingModal.remove();
    }


    const modalHTML = `

        <div
            id="pickupRequestModal"
            class="pickup-modal-overlay"
        >

            <div class="pickup-modal">

                <div class="pickup-modal-header">

                    <h2>
                        📦 Request Waste Pickup
                    </h2>

                    <button
                        class="pickup-close-btn"
                        onclick="closePickupRequest()"
                    >
                        ✕
                    </button>

                </div>


                <div class="pickup-info">

                    <p>
                        <strong>Vendor:</strong>
                        ${vendorName}
                    </p>

                    <p>
                        <strong>Waste Type:</strong>
                        ${wasteCategory}
                    </p>

                    <p>
                        <strong>Quantity:</strong>
                        ${
                            quantity > 0
                            ? quantity + " kg"
                            : "Not specified"
                        }
                    </p>

                </div>


                <form
                    onsubmit="submitPickupRequest(event, '${vendorName}', '${wasteCategory}', ${quantity})"
                >

                    <label>
                        Your Name
                    </label>

                    <input
                        type="text"
                        id="pickupName"
                        placeholder="Enter your name"
                        required
                    >


                    <label>
                        Mobile Number
                    </label>

                    <input
                        type="tel"
                        id="pickupPhone"
                        placeholder="Enter mobile number"
                        pattern="[0-9]{10}"
                        required
                    >


                    <label>
                        Pickup Address
                    </label>

                    <textarea
                        id="pickupAddress"
                        placeholder="Enter complete pickup address"
                        rows="3"
                        required
                    ></textarea>


                    <label>
                        Preferred Pickup Date
                    </label>

                    <input
                        type="date"
                        id="pickupDate"
                        required
                    >


                    <label>
                        Additional Message
                    </label>

                    <textarea
                        id="pickupMessage"
                        placeholder="Any additional information..."
                        rows="2"
                    ></textarea>


                    <button
                        type="submit"
                        class="submit-pickup-btn"
                    >
                        🚚 Submit Pickup Request
                    </button>

                </form>

            </div>

        </div>

    `;


    document.body.insertAdjacentHTML(
        "beforeend",
        modalHTML
    );


    /*
     * Prevent selecting past dates
     */

    const dateInput =
        document.getElementById(
            "pickupDate"
        );

    if (dateInput) {

        const today =
            new Date()
                .toISOString()
                .split("T")[0];

        dateInput.min = today;

    }

};


/*
 * CLOSE PICKUP MODAL
 */

window.closePickupRequest = function() {

    const modal =
        document.getElementById(
            "pickupRequestModal"
        );

    if (modal) {
        modal.remove();
    }

};


/*
 * SUBMIT PICKUP REQUEST
 */

window.submitPickupRequest = function(
    event,
    vendorName,
    wasteCategory,
    quantity
) {

    event.preventDefault();


    const name =
        document.getElementById(
            "pickupName"
        ).value.trim();


    const phone =
        document.getElementById(
            "pickupPhone"
        ).value.trim();


    const address =
        document.getElementById(
            "pickupAddress"
        ).value.trim();


    const date =
        document.getElementById(
            "pickupDate"
        ).value;


    const message =
        document.getElementById(
            "pickupMessage"
        ).value.trim();


    /*
     * Create pickup request object
     */

    const pickupRequest = {

        id:
            "WW-" +
            Date.now(),

        vendor:
            vendorName,

        waste:
            wasteCategory,

        quantity:
            quantity,

        customerName:
            name,

        phone:
            phone,

        address:
            address,

        pickupDate:
            date,

        message:
            message,

        status:
            "Pending",

        createdAt:
            new Date().toISOString()

    };


    /*
     * Save request locally
     */

    let requests =
        JSON.parse(
            localStorage.getItem(
                "wasteWisePickupRequests"
            )
        ) || [];


    requests.push(
        pickupRequest
    );


    localStorage.setItem(
        "wasteWisePickupRequests",
        JSON.stringify(requests)
    );


    /*
     * Close form
     */

    closePickupRequest();


    /*
     * Show confirmation
     */

    setTimeout(() => {

        alert(

            "✅ Pickup Request Submitted!\n\n" +

            "Request ID: " +
            pickupRequest.id +

            "\n\nVendor: " +
            vendorName +

            "\nWaste: " +
            wasteCategory +

            "\nQuantity: " +
            (
                quantity > 0
                ? quantity + " kg"
                : "Not specified"
            ) +

            "\n\nStatus: Pending"

        );

    }, 200);

};
/*
 * ==========================================
 * WASTEWISE AI
 * PICKUP REQUEST DASHBOARD
 * ==========================================
 */


/*
 * CREATE DASHBOARD BUTTON
 */

function createPickupDashboardButton() {

    if (
        document.getElementById(
            "pickupDashboardButton"
        )
    ) {
        return;
    }


    const button =
        document.createElement("button");

    button.id =
        "pickupDashboardButton";

    button.className =
        "pickup-dashboard-button";

    button.innerHTML =
        "📋 My Pickup Requests";


    button.onclick =
        function() {

            openPickupDashboard();

        };


    document.body.appendChild(
        button
    );

}


/*
 * OPEN PICKUP DASHBOARD
 */

window.openPickupDashboard = function() {

    const existingDashboard =
        document.getElementById(
            "pickupDashboardModal"
        );


    if (existingDashboard) {

        existingDashboard.remove();

    }


    /*
     * Get saved requests
     */

    const requests =
        JSON.parse(
            localStorage.getItem(
                "wasteWisePickupRequests"
            )
        ) || [];


    /*
     * Create request cards
     */

    let requestHTML = "";


    if (requests.length === 0) {

        requestHTML = `

            <div class="no-pickup-requests">

                <div class="no-request-icon">
                    📦
                </div>

                <h3>
                    No Pickup Requests Yet
                </h3>

                <p>
                    Your submitted waste pickup
                    requests will appear here.
                </p>

            </div>

        `;

    } else {


        /*
         * Show newest request first
         */

        const reversedRequests =
            [...requests].reverse();


        requestHTML =
            reversedRequests.map(
                request => {


                    let statusClass =
                        "status-pending";


                    let statusIcon =
                        "⏳";


                    if (
                        request.status ===
                        "Accepted"
                    ) {

                        statusClass =
                            "status-accepted";

                        statusIcon =
                            "✅";

                    }


                    if (
                        request.status ===
                        "Pickup Scheduled"
                    ) {

                        statusClass =
                            "status-scheduled";

                        statusIcon =
                            "🚚";

                    }


                    if (
                        request.status ===
                        "Completed"
                    ) {

                        statusClass =
                            "status-completed";

                        statusIcon =
                            "🎉";

                    }


                    return `

                        <div
                            class="pickup-request-card"
                        >

                            <div
                                class="pickup-request-top"
                            >

                                <div>

                                    <span
                                        class="request-id"
                                    >
                                        ${request.id}
                                    </span>

                                    <h3>
                                        ${request.waste}
                                    </h3>

                                </div>


                                <span
                                    class="
                                        pickup-status
                                        ${statusClass}
                                    "
                                >
                                    ${statusIcon}
                                    ${request.status}
                                </span>

                            </div>


                            <div
                                class="pickup-request-details"
                            >

                                <p>
                                    🏢
                                    <strong>
                                        Vendor:
                                    </strong>
                                    ${request.vendor}
                                </p>


                                <p>
                                    ⚖️
                                    <strong>
                                        Quantity:
                                    </strong>
                                    ${
                                        request.quantity > 0
                                        ? request.quantity +
                                          " kg"
                                        : "Not specified"
                                    }
                                </p>


                                <p>
                                    📅
                                    <strong>
                                        Pickup Date:
                                    </strong>
                                    ${request.pickupDate}
                                </p>


                                <p>
                                    📍
                                    <strong>
                                        Address:
                                    </strong>
                                    ${request.address}
                                </p>

                            </div>


                            <div
                                class="pickup-progress"
                            >

                                <div
                                    class="
                                        progress-step
                                        ${
                                            [
                                                "Pending",
                                                "Accepted",
                                                "Pickup Scheduled",
                                                "Completed"
                                            ].includes(
                                                request.status
                                            )
                                            ? "active"
                                            : ""
                                        }
                                    "
                                >
                                    <span>
                                        ⏳
                                    </span>

                                    <small>
                                        Pending
                                    </small>
                                </div>


                                <div
                                    class="
                                        progress-line
                                        ${
                                            [
                                                "Accepted",
                                                "Pickup Scheduled",
                                                "Completed"
                                            ].includes(
                                                request.status
                                            )
                                            ? "active"
                                            : ""
                                        }
                                    "
                                ></div>


                                <div
                                    class="
                                        progress-step
                                        ${
                                            [
                                                "Accepted",
                                                "Pickup Scheduled",
                                                "Completed"
                                            ].includes(
                                                request.status
                                            )
                                            ? "active"
                                            : ""
                                        }
                                    "
                                >
                                    <span>
                                        ✅
                                    </span>

                                    <small>
                                        Accepted
                                    </small>
                                </div>


                                <div
                                    class="
                                        progress-line
                                        ${
                                            [
                                                "Pickup Scheduled",
                                                "Completed"
                                            ].includes(
                                                request.status
                                            )
                                            ? "active"
                                            : ""
                                        }
                                    "
                                ></div>


                                <div
                                    class="
                                        progress-step
                                        ${
                                            [
                                                "Pickup Scheduled",
                                                "Completed"
                                            ].includes(
                                                request.status
                                            )
                                            ? "active"
                                            : ""
                                        }
                                    "
                                >
                                    <span>
                                        🚚
                                    </span>

                                    <small>
                                        Pickup
                                    </small>
                                </div>


                                <div
                                    class="
                                        progress-line
                                        ${
                                            request.status ===
                                            "Completed"
                                            ? "active"
                                            : ""
                                        }
                                    "
                                ></div>


                                <div
                                    class="
                                        progress-step
                                        ${
                                            request.status ===
                                            "Completed"
                                            ? "active"
                                            : ""
                                        }
                                    "
                                >
                                    <span>
                                        🎉
                                    </span>

                                    <small>
                                        Completed
                                    </small>
                                </div>

                            </div>

                        </div>

                    `;

                }
            ).join("");

    }


    /*
     * Dashboard HTML
     */

    const dashboardHTML = `

        <div
            id="pickupDashboardModal"
            class="pickup-modal-overlay"
        >

            <div
                class="
                    pickup-modal
                    pickup-dashboard-modal
                "
            >

                <div
                    class="pickup-modal-header"
                >

                    <div>

                        <span
                            class="smart-label"
                        >
                            ♻️ WASTEWISE AI
                        </span>

                        <h2>
                            My Pickup Requests
                        </h2>

                    </div>


                    <button
                        class="pickup-close-btn"
                        onclick="closePickupDashboard()"
                    >
                        ✕
                    </button>

                </div>


                <div
                    class="dashboard-summary"
                >

                    <div
                        class="dashboard-stat"
                    >

                        <strong>
                            ${requests.length}
                        </strong>

                        <span>
                            Total Requests
                        </span>

                    </div>


                    <div
                        class="dashboard-stat"
                    >

                        <strong>
                            ${
                                requests.filter(
                                    r =>
                                        r.status ===
                                        "Pending"
                                ).length
                            }
                        </strong>

                        <span>
                            Pending
                        </span>

                    </div>


                    <div
                        class="dashboard-stat"
                    >

                        <strong>
                            ${
                                requests.filter(
                                    r =>
                                        r.status ===
                                        "Completed"
                                ).length
                            }
                        </strong>

                        <span>
                            Completed
                        </span>

                    </div>

                </div>


                <div
                    class="pickup-requests-list"
                >

                    ${requestHTML}

                </div>

            </div>

        </div>

    `;


    document.body.insertAdjacentHTML(
        "beforeend",
        dashboardHTML
    );

};


/*
 * CLOSE DASHBOARD
 */

window.closePickupDashboard =
    function() {

        const dashboard =
            document.getElementById(
                "pickupDashboardModal"
            );


        if (dashboard) {

            dashboard.remove();

        }

    };


/*
 * CREATE DASHBOARD BUTTON
 * AFTER PAGE LOAD
 */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        createPickupDashboardButton();

    }
);
/*
 * ==========================================
 * WASTEWISE AI
 * VENDOR DASHBOARD
 * ==========================================
 */

window.openVendorDashboard = function() {
    const vendorProfile =
    JSON.parse(
        localStorage.getItem(
            "wasteWiseVendorProfile"
        )
    );

if (!vendorProfile) {

    alert(
        "🏢 Please register as a vendor first."
    );

    openVendorRegistration();

    return;

}

    const existing =
        document.getElementById(
            "vendorDashboardModal"
        );

    if (existing) {
        existing.remove();
    }


    let requests =
        JSON.parse(
            localStorage.getItem(
                "wasteWisePickupRequests"
            )
        ) || [];


    /*
     * If there are no requests
     */

    if (requests.length === 0) {

        showVendorDashboard([]);

        return;

    }


    showVendorDashboard(requests);

};


/*
 * DISPLAY VENDOR DASHBOARD
 */

function showVendorDashboard(requests) {

    let requestHTML = "";


    if (requests.length === 0) {

        requestHTML = `

            <div class="vendor-no-requests">

                <div>
                    📦
                </div>

                <h3>
                    No Pickup Requests
                </h3>

                <p>
                    New customer pickup requests
                    will appear here.
                </p>

            </div>

        `;

    } else {

        requestHTML =
            [...requests]
                .reverse()
                .map(request => {

                    return `

                        <div
                            class="vendor-request-card"
                        >

                            <div
                                class="vendor-request-header"
                            >

                                <div>

                                    <span
                                        class="request-id"
                                    >
                                        ${request.id}
                                    </span>

                                    <h3>
                                        ${request.waste}
                                    </h3>

                                </div>


                                <span
                                    class="
                                        pickup-status
                                        ${
                                            getVendorStatusClass(
                                                request.status
                                            )
                                        }
                                    "
                                >

                                    ${
                                        getVendorStatusIcon(
                                            request.status
                                        )
                                    }

                                    ${request.status}

                                </span>

                            </div>


                            <div
                                class="vendor-request-info"
                            >

                                <div>

                                    <strong>
                                        👤 Customer
                                    </strong>

                                    <span>
                                        ${request.customerName}
                                    </span>

                                </div>


                                <div>

                                    <strong>
                                        📱 Phone
                                    </strong>

                                    <span>
                                        ${request.phone}
                                    </span>

                                </div>


                                <div>

                                    <strong>
                                        ⚖️ Quantity
                                    </strong>

                                    <span>
                                        ${
                                            request.quantity > 0
                                            ? request.quantity + " kg"
                                            : "Not specified"
                                        }
                                    </span>

                                </div>


                                <div>

                                    <strong>
                                        📅 Pickup Date
                                    </strong>

                                    <span>
                                        ${request.pickupDate}
                                    </span>

                                </div>


                                <div
                                    class="vendor-address"
                                >

                                    <strong>
                                        📍 Pickup Address
                                    </strong>

                                    <span>
                                        ${request.address}
                                    </span>

                                </div>


                                ${
                                    request.message
                                    ? `

                                        <div
                                            class="vendor-message"
                                        >

                                            <strong>
                                                💬 Customer Message
                                            </strong>

                                            <span>
                                                ${request.message}
                                            </span>

                                        </div>

                                    `
                                    : ""
                                }

                            </div>


                            <div
                                class="vendor-request-actions"
                            >

                                ${
                                    request.status ===
                                    "Pending"

                                    ? `

                                        <button
                                            class="
                                                vendor-action-btn
                                                accept
                                            "
                                            onclick="
                                                updatePickupStatus(
                                                    '${request.id}',
                                                    'Accepted'
                                                )
                                            "
                                        >
                                            ✅ Accept Request
                                        </button>

                                    `

                                    : ""
                                }


                                ${
                                    request.status ===
                                    "Accepted"

                                    ? `

                                        <button
                                            class="
                                                vendor-action-btn
                                                schedule
                                            "
                                            onclick="
                                                updatePickupStatus(
                                                    '${request.id}',
                                                    'Pickup Scheduled'
                                                )
                                            "
                                        >
                                            🚚 Schedule Pickup
                                        </button>

                                    `

                                    : ""
                                }


                                ${
                                    request.status ===
                                    "Pickup Scheduled"

                                    ? `

                                        <button
                                            class="
                                                vendor-action-btn
                                                complete
                                            "
                                            onclick="
                                                updatePickupStatus(
                                                    '${request.id}',
                                                    'Completed'
                                                )
                                            "
                                        >
                                            🎉 Mark Completed
                                        </button>

                                    `

                                    : ""
                                }


                                ${
                                    request.status ===
                                    "Completed"

                                    ? `

                                        <span
                                            class="
                                                vendor-completed-text
                                            "
                                        >
                                            🎉 Request Completed
                                        </span>

                                    `
                                    : ""
                                }

                            </div>

                        </div>

                    `;

                })
                .join("");

    }


    const dashboardHTML = `

        <div
            id="vendorDashboardModal"
            class="pickup-modal-overlay"
        >

            <div
                class="
                    pickup-modal
                    vendor-dashboard-modal
                "
            >

                <div
                    class="pickup-modal-header"
                >

                    <div>

                        <span
                            class="smart-label"
                        >
                            🏢 VENDOR PORTAL
                        </span>

                        <h2>
                            Pickup Requests
                        </h2>

                    </div>


                    <button
                        class="pickup-close-btn"
                        onclick="
                            closeVendorDashboard()
                        "
                    >
                        ✕
                    </button>

                </div>


                <div
                    class="vendor-dashboard-summary"
                >

                    <div
                        class="vendor-stat"
                    >

                        <strong>
                            ${
                                requests.length
                            }
                        </strong>

                        <span>
                            Total
                        </span>

                    </div>


                    <div
                        class="vendor-stat pending
                        "
                    >

                        <strong>
                            ${
                                requests.filter(
                                    r =>
                                        r.status ===
                                        "Pending"
                                ).length
                            }
                        </strong>

                        <span>
                            Pending
                        </span>

                    </div>


                    <div
                        class="vendor-stat accepted"
                    >

                        <strong>
                            ${
                                requests.filter(
                                    r =>
                                        r.status ===
                                        "Accepted"
                                ).length
                            }
                        </strong>

                        <span>
                            Accepted
                        </span>

                    </div>


                    <div
                        class="vendor-stat completed"
                    >

                        <strong>
                            ${
                                requests.filter(
                                    r =>
                                        r.status ===
                                        "Completed"
                                ).length
                            }
                        </strong>

                        <span>
                            Completed
                        </span>

                    </div>

                </div>


                <div
                    class="vendor-requests-list"
                >

                    ${requestHTML}

                </div>

            </div>

        </div>

    `;


    document.body.insertAdjacentHTML(
        "beforeend",
        dashboardHTML
    );

}


/*
 * STATUS CLASS
 */

function getVendorStatusClass(status) {

    if (status === "Accepted") {
        return "status-accepted";
    }

    if (status === "Pickup Scheduled") {
        return "status-scheduled";
    }

    if (status === "Completed") {
        return "status-completed";
    }

    return "status-pending";

}


/*
 * STATUS ICON
 */

function getVendorStatusIcon(status) {

    if (status === "Accepted") {
        return "✅";
    }

    if (status === "Pickup Scheduled") {
        return "🚚";
    }

    if (status === "Completed") {
        return "🎉";
    }

    return "⏳";

}


/*
 * UPDATE REQUEST STATUS
 */

window.updatePickupStatus =
    function(requestId, newStatus) {

        let requests =
            JSON.parse(
                localStorage.getItem(
                    "wasteWisePickupRequests"
                )
            ) || [];


        const request =
            requests.find(
                item =>
                    item.id === requestId
            );


        if (!request) {

            alert(
                "❌ Pickup request not found."
            );

            return;

        }


        request.status =
            newStatus;


        request.updatedAt =
            new Date().toISOString();


        localStorage.setItem(
            "wasteWisePickupRequests",
            JSON.stringify(requests)
        );


        /*
         * Refresh dashboard
         */

        showVendorDashboard(
            requests
        );


        /*
         * Confirmation
         */

        setTimeout(() => {

            alert(
                "✅ Request " +
                requestId +
                "\n\nStatus updated to:\n" +
                newStatus
            );

        }, 100);

    };


/*
 * CLOSE VENDOR DASHBOARD
 */

window.closeVendorDashboard =
    function() {

        const dashboard =
            document.getElementById(
                "vendorDashboardModal"
            );


        if (dashboard) {

            dashboard.remove();

        }

    };


/*
 * CREATE VENDOR BUTTON
 */

/*
 * ==========================================
 * WASTEWISE AI
 * VENDOR REGISTRATION
 * ==========================================
 */

window.openVendorRegistration = function() {

    const existing =
        document.getElementById(
            "vendorRegistrationModal"
        );

    if (existing) {
        existing.remove();
    }

    const modalHTML = `

        <div
            id="vendorRegistrationModal"
            class="pickup-modal-overlay"
        >

            <div
                class="pickup-modal vendor-registration-modal"
            >

                <div class="pickup-modal-header">

                    <div>

                        <span class="smart-label">
                            ♻️ WASTEWISE AI
                        </span>

                        <h2>
                            Join as a Vendor
                        </h2>

                    </div>

                    <button
                        class="pickup-close-btn"
                        onclick="closeVendorRegistration()"
                    >
                        ✕
                    </button>

                </div>


                <p class="vendor-form-intro">
                    Register your recycling business and
                    start receiving waste pickup requests
                    from nearby users.
                </p>


                <form
                    onsubmit="submitVendorRegistration(event)"
                >

                    <label>
                        Business / Vendor Name
                    </label>

                    <input
                        type="text"
                        id="vendorBusinessName"
                        placeholder="e.g. Green Recycling Centre"
                        required
                    >


                    <label>
                        Owner Name
                    </label>

                    <input
                        type="text"
                        id="vendorOwnerName"
                        placeholder="Enter owner name"
                        required
                    >


                    <label>
                        Mobile Number
                    </label>

                    <input
                        type="tel"
                        id="vendorPhone"
                        placeholder="10 digit mobile number"
                        pattern="[0-9]{10}"
                        required
                    >


                    <label>
                        Email Address
                    </label>

                    <input
                        type="email"
                        id="vendorEmail"
                        placeholder="vendor@example.com"
                        required
                    >


                    <label>
                        Business Address
                    </label>

                    <textarea
                        id="vendorAddress"
                        placeholder="Enter complete business address"
                        rows="3"
                        required
                    ></textarea>


                    <label>
                        City
                    </label>

                    <input
                        type="text"
                        id="vendorCity"
                        placeholder="e.g. Kanpur"
                        required
                    >


                    <label>
                        Waste Types Accepted
                    </label>

                    <div class="vendor-waste-options">

                        <label class="vendor-checkbox">
                            <input
                                type="checkbox"
                                name="vendorWaste"
                                value="Plastic"
                            >
                            Plastic
                        </label>

                        <label class="vendor-checkbox">
                            <input
                                type="checkbox"
                                name="vendorWaste"
                                value="Paper"
                            >
                            Paper
                        </label>

                        <label class="vendor-checkbox">
                            <input
                                type="checkbox"
                                name="vendorWaste"
                                value="Metal"
                            >
                            Metal
                        </label>

                        <label class="vendor-checkbox">
                            <input
                                type="checkbox"
                                name="vendorWaste"
                                value="E-Waste"
                            >
                            E-Waste
                        </label>

                        <label class="vendor-checkbox">
                            <input
                                type="checkbox"
                                name="vendorWaste"
                                value="Glass"
                            >
                            Glass
                        </label>

                        <label class="vendor-checkbox">
                            <input
                                type="checkbox"
                                name="vendorWaste"
                                value="Textile"
                            >
                            Textile
                        </label>

                        <label class="vendor-checkbox">
                            <input
                                type="checkbox"
                                name="vendorWaste"
                                value="Organic"
                            >
                            Organic
                        </label>

                    </div>


                    <label>
                        Minimum Quantity Accepted (kg)
                    </label>

                    <input
                        type="number"
                        id="vendorMinQuantity"
                        placeholder="e.g. 10"
                        min="1"
                        required
                    >


                    <label class="vendor-pickup-checkbox">

                        <input
                            type="checkbox"
                            id="vendorPickup"
                        >

                        🚚 I provide waste pickup service

                    </label>


                    <label>
                        Waste Buying Price
                    </label>

                    <input
                        type="text"
                        id="vendorPrice"
                        placeholder="e.g. ₹20–₹50/kg"
                        required
                    >


                    <button
                        type="submit"
                        class="submit-vendor-btn"
                    >
                        🏢 Register as Vendor
                    </button>

                </form>

            </div>

        </div>

    `;


    document.body.insertAdjacentHTML(
        "beforeend",
        modalHTML
    );

};


/*
 * CLOSE VENDOR REGISTRATION
 */

window.closeVendorRegistration =
    function() {

        const modal =
            document.getElementById(
                "vendorRegistrationModal"
            );

        if (modal) {
            modal.remove();
        }

    };


/*
 * SUBMIT VENDOR REGISTRATION
 */

window.submitVendorRegistration =
    function(event) {

        event.preventDefault();


        /*
         * Get selected waste types
         */

        const wasteCheckboxes =
            document.querySelectorAll(
                'input[name="vendorWaste"]:checked'
            );


        const wasteTypes =
            Array.from(
                wasteCheckboxes
            ).map(
                checkbox =>
                    checkbox.value
            );


        if (wasteTypes.length === 0) {

            alert(
                "⚠️ Please select at least one waste type."
            );

            return;

        }


        /*
         * Create vendor profile
         */

        const vendorProfile = {

            id:
                "VENDOR-" +
                Date.now(),

            businessName:
                document.getElementById(
                    "vendorBusinessName"
                ).value.trim(),

            ownerName:
                document.getElementById(
                    "vendorOwnerName"
                ).value.trim(),

            phone:
                document.getElementById(
                    "vendorPhone"
                ).value.trim(),

            email:
                document.getElementById(
                    "vendorEmail"
                ).value.trim(),

            address:
                document.getElementById(
                    "vendorAddress"
                ).value.trim(),

            city:
                document.getElementById(
                    "vendorCity"
                ).value.trim(),

            wasteTypes:
                wasteTypes,

            minQuantity:
                Number(
                    document.getElementById(
                        "vendorMinQuantity"
                    ).value
                ),

            pickup:
                document.getElementById(
                    "vendorPickup"
                ).checked,

            price:
                document.getElementById(
                    "vendorPrice"
                ).value.trim(),

            rating:
                5,

            verified:
                false,

            status:
                "Pending Verification",

            joinedAt:
                new Date().toISOString()

        };


        /*
         * Save vendor profile
         */

        localStorage.setItem(
            "wasteWiseVendorProfile",
            JSON.stringify(
                vendorProfile
            )
        );


        /*
         * Close registration
         */

        closeVendorRegistration();


        /*
         * Confirmation
         */

        setTimeout(() => {

            alert(

                "🎉 Vendor Registration Successful!\n\n" +

                "Vendor ID: " +
                vendorProfile.id +

                "\n\nBusiness: " +
                vendorProfile.businessName +

                "\n\nStatus: Pending Verification"

            );


            /*
             * Show vendor dashboard
             */

            openVendorDashboard();

        }, 200);

    };
    /*
 * ==========================================
 * JOIN AS VENDOR BUTTON
 * ==========================================
 */

// ======================================================
// WASTEWISE AI - USER & VENDOR AUTHENTICATION UI
// ======================================================

window.openAuthModal = function () {

    const modal = document.getElementById("authModal");

    if (modal) {
        modal.style.display = "flex";
    }

    showUserAuth();
};


window.closeAuthModal = function () {

    const modal = document.getElementById("authModal");

    if (modal) {
        modal.style.display = "none";
    }

};


// ======================================================
// USER / VENDOR TABS
// ======================================================

window.showUserAuth = function () {

    document.getElementById("userAuth").style.display = "block";
    document.getElementById("vendorAuth").style.display = "none";

    document.getElementById("userAuthTab").classList.add("active");
    document.getElementById("vendorAuthTab").classList.remove("active");

};


window.showVendorAuth = function () {

    document.getElementById("userAuth").style.display = "none";
    document.getElementById("vendorAuth").style.display = "block";

    document.getElementById("userAuthTab").classList.remove("active");
    document.getElementById("vendorAuthTab").classList.add("active");

};


// ======================================================
// USER LOGIN / REGISTER
// ======================================================

window.showUserLogin = function () {

    document.getElementById("userLoginForm").style.display = "block";
    document.getElementById("userRegisterForm").style.display = "none";

};


window.showUserRegister = function () {

    document.getElementById("userLoginForm").style.display = "none";
    document.getElementById("userRegisterForm").style.display = "block";

};


// ======================================================
// VENDOR LOGIN / REGISTER
// ======================================================

window.showVendorLogin = function () {

    document.getElementById("vendorLoginForm").style.display = "block";
    document.getElementById("vendorRegisterForm").style.display = "none";

};


window.showVendorRegister = function () {

    document.getElementById("vendorLoginForm").style.display = "none";
    document.getElementById("vendorRegisterForm").style.display = "block";

};


// ======================================================
// TEMPORARY USER REGISTRATION
// ======================================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const userRegisterForm =
            document.getElementById("userRegisterForm");

        if (userRegisterForm) {

            userRegisterForm.addEventListener(
                "submit",
                function (event) {

                    event.preventDefault();

                    const user = {

                        id:
                            "USER-" +
                            Date.now(),

                        name:
                            document.getElementById(
                                "userName"
                            ).value,

                        email:
                            document.getElementById(
                                "userEmail"
                            ).value,

                        phone:
                            document.getElementById(
                                "userPhone"
                            ).value,

                        password:
                            document.getElementById(
                                "userPassword"
                            ).value,

                        role: "user",

                        createdAt:
                            new Date().toISOString()

                    };


                    localStorage.setItem(
                        "wasteWiseUser",
                        JSON.stringify(user)
                    );


                    alert(
                        "✅ User account created successfully!"
                    );


                    closeAuthModal();

                }
            );

        }


        // ==================================================
        // TEMPORARY VENDOR REGISTRATION
        // ==================================================
// ======================================================
// WASTEWISE AI - REAL DATABASE AUTHENTICATION
// Flask + MySQL
// ======================================================

const API_BASE_URL = "http://127.0.0.1:5000";


// ======================================================
// USER REGISTRATION
// ======================================================

document.addEventListener("DOMContentLoaded", function () {

    const userRegisterForm =
        document.getElementById("userRegisterForm");

    if (userRegisterForm) {

        userRegisterForm.addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();

                const data = {

                    name:
                        document.getElementById(
                            "userName"
                        ).value.trim(),

                    email:
                        document.getElementById(
                            "userEmail"
                        ).value.trim(),

                    phone:
                        document.getElementById(
                            "userPhone"
                        ).value.trim(),

                    password:
                        document.getElementById(
                            "userPassword"
                        ).value

                };


                try {

                    const response = await fetch(
                        API_BASE_URL +
                        "/api/register/user",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(data)
                        }
                    );


                    const result =
                        await response.json();


                    if (!response.ok) {

                        alert(
                            "❌ " +
                            (result.message ||
                                "Registration failed.")
                        );

                        return;
                    }


                    alert(
                        "✅ User account created successfully!"
                    );


                    closeAuthModal();


                    userRegisterForm.reset();


                }
                catch (error) {

                    console.error(
                        "User registration error:",
                        error
                    );

                    alert(
                        "❌ Cannot connect to WasteWise AI server."
                    );

                }

            }
        );

    }



    // ==================================================
    // USER LOGIN
    // ==================================================

    const userLoginForm =
        document.getElementById("userLoginForm");


    if (userLoginForm) {

        userLoginForm.addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();


                const data = {

                    email:
                        document.getElementById(
                            "userLoginEmail"
                        ).value.trim(),

                    password:
                        document.getElementById(
                            "userLoginPassword"
                        ).value

                };


                try {

                    const response = await fetch(
                        API_BASE_URL +
                        "/api/login/user",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(data)
                        }
                    );


                    const result =
                        await response.json();


                    if (!response.ok) {

                        alert(
                            "❌ " +
                            (result.message ||
                                "Login failed.")
                        );

                        return;
                    }


                    // Store ONLY session information.
                    // Never store the password.

                    localStorage.setItem(
                        "wasteWiseSession",
                        JSON.stringify({
                            id:
                                result.user.id,

                            name:
                                result.user.name,

                            email:
                                result.user.email,

                            phone:
                                result.user.phone,

                            role:
                                result.user.role,

                            loggedIn:
                                true
                        })
                    );


                    alert(
                        "✅ Welcome " +
                        result.user.name +
                        "!"
                    );


                    closeAuthModal();


                    userLoginForm.reset();


                    updateAuthButton();


                }
                catch (error) {

                    console.error(
                        "User login error:",
                        error
                    );

                    alert(
                        "❌ Cannot connect to WasteWise AI server."
                    );

                }

            }
        );

    }



    // ==================================================
    // VENDOR REGISTRATION
    // ==================================================

    const vendorRegisterForm =
        document.getElementById(
            "vendorRegisterForm"
        );


    if (vendorRegisterForm) {

        vendorRegisterForm.addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();


                const data = {

                    businessName:
                        document.getElementById(
                            "vendorRegisterName"
                        ).value.trim(),

                    ownerName:
                        document.getElementById(
                            "vendorOwnerName"
                        ).value.trim(),

                    email:
                        document.getElementById(
                            "vendorRegisterEmail"
                        ).value.trim(),

                    phone:
                        document.getElementById(
                            "vendorRegisterPhone"
                        ).value.trim(),

                    password:
                        document.getElementById(
                            "vendorRegisterPassword"
                        ).value

                };


                try {

                    const response = await fetch(
                        API_BASE_URL +
                        "/api/register/vendor",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(data)
                        }
                    );


                    const result =
                        await response.json();


                    if (!response.ok) {

                        alert(
                            "❌ " +
                            (result.message ||
                                "Vendor registration failed.")
                        );

                        return;
                    }


                    alert(
                        "🏢 Vendor registration submitted successfully!"
                    );


                    closeAuthModal();


                    vendorRegisterForm.reset();


                }
                catch (error) {

                    console.error(
                        "Vendor registration error:",
                        error
                    );

                    alert(
                        "❌ Cannot connect to WasteWise AI server."
                    );

                }

            }
        );

    }



    // ==================================================
    // VENDOR LOGIN
    // ==================================================

    const vendorLoginForm =
        document.getElementById(
            "vendorLoginForm"
        );


    if (vendorLoginForm) {

        vendorLoginForm.addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();


                const data = {

                    email:
                        document.getElementById(
                            "vendorLoginEmail"
                        ).value.trim(),

                    password:
                        document.getElementById(
                            "vendorLoginPassword"
                        ).value

                };


                try {

                    const response = await fetch(
                        API_BASE_URL +
                        "/api/login/vendor",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(data)
                        }
                    );


                    const result =
                        await response.json();


                    if (!response.ok) {

                        alert(
                            "❌ " +
                            (result.message ||
                                "Vendor login failed.")
                        );

                        return;
                    }


                    // Store vendor session.
                    // Never store the password.

                    localStorage.setItem(
                        "wasteWiseSession",
                        JSON.stringify({
                            userId:
                                result.vendor.userId,

                            vendorId:
                                result.vendor.vendorId,

                            businessName:
                                result.vendor.businessName,

                            ownerName:
                                result.vendor.ownerName,

                            email:
                                result.vendor.email,

                            phone:
                                result.vendor.phone,

                            status:
                                result.vendor.status,

                            verified:
                                result.vendor.verified,

                            rating:
                                result.vendor.rating,

                            role:
                                "vendor",

                            loggedIn:
                                true
                        })
                    );


                    alert(
                        "🏢 Welcome " +
                        result.vendor.businessName +
                        "!"
                    );


                    closeAuthModal();


                    vendorLoginForm.reset();


                    updateAuthButton();


                }
                catch (error) {

                    console.error(
                        "Vendor login error:",
                        error
                    );

                    alert(
                        "❌ Cannot connect to WasteWise AI server."
                    );

                }

            }
        );

    }

});


// ======================================================
// UPDATE LOGIN BUTTON
// ======================================================

function updateAuthButton() {

    const button =
        document.querySelector(
            ".auth-btn"
        );


    if (!button) {
        return;
    }


    const session =
        localStorage.getItem(
            "wasteWiseSession"
        );


    if (!session) {

        button.innerHTML =
            "👤 Login / Register";

        return;
    }


    try {

        const user =
            JSON.parse(session);


        if (user.role === "vendor") {

            button.innerHTML =
                "🏢 " +
                (
                    user.businessName ||
                    "Vendor Account"
                );

        }
        else {

            button.innerHTML =
                "👤 " +
                (
                    user.name ||
                    "My Account"
                );

        }

    }
    catch (error) {

        console.error(
            "Session error:",
            error
        );

        localStorage.removeItem(
            "wasteWiseSession"
        );

        button.innerHTML =
            "👤 Login / Register";

    }

}


// ======================================================
// LOGOUT
// ======================================================

window.logoutWasteWise =
    function () {

        localStorage.removeItem(
            "wasteWiseSession"
        );


        alert(
            "You have been logged out."
        );


        updateAuthButton();

    };


// ======================================================
// CHECK SESSION WHEN WEBSITE LOADS
// ======================================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        updateAuthButton();

    }
);
    }
);
