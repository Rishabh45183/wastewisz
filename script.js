/* =====================================================
   WASTEWISE AI - VERSION 4
   Waste Knowledge Database + Vendor Matching
===================================================== */

const wasteDatabase = [

    /* ================= ORGANIC ================= */

    {
        keywords: ["food", "food waste", "kitchen waste", "leftover food"],
        name: "Food Waste",
        category: "Organic / Wet Waste",
        bin: "Green / Wet Waste Bin",
        storage: "Keep food waste in a covered container and separate it from plastic packaging.",
        reuse: "Suitable food scraps can be composted or used for animal feed where appropriate.",
        recycle: "Convert into compost or send to a biogas/organic-waste processing facility.",
        action: "Compost / Biogas",
        value: "Usually processed rather than sold",
        vendor: "Composting & Biogas Companies",
        impact: "Organic waste in landfills can generate methane."
    },

    {
        keywords: ["banana peel", "banana skin", "fruit peel", "vegetable peel"],
        name: "Fruit & Vegetable Waste",
        category: "Organic / Biodegradable",
        bin: "Wet Waste Bin",
        storage: "Keep in a covered wet-waste container.",
        reuse: "Use for composting or suitable natural fertilizer preparation.",
        recycle: "Compost or send to an organic waste processor.",
        action: "Composting",
        value: "Low direct monetary value",
        vendor: "Composting Businesses",
        impact: "Composting returns nutrients to soil and reduces landfill waste."
    },

    {
        keywords: ["leaves", "dry leaves", "garden waste", "grass", "plant waste"],
        name: "Garden Waste",
        category: "Organic Waste",
        bin: "Organic Waste",
        storage: "Keep leaves and garden waste separate from plastic and other materials.",
        reuse: "Use leaves as mulch or compost material.",
        recycle: "Compost or send to a green-waste processing facility.",
        action: "Compost / Mulch",
        value: "Low",
        vendor: "Composting / Landscaping Businesses",
        impact: "Composting garden waste reduces landfill load."
    },

    /* ================= PAPER ================= */

    {
        keywords: ["paper", "waste paper", "office paper"],
        name: "Paper Waste",
        category: "Dry / Recyclable Waste",
        bin: "Dry Waste Bin",
        storage: "Keep paper dry and away from food and liquids.",
        reuse: "Use blank sides for notes, crafts or packaging.",
        recycle: "Sell or give clean paper to paper recyclers.",
        action: "Recycle / Sell",
        value: "₹10–₹25/kg",
        vendor: "Paper Recycling Companies / Scrap Dealers",
        impact: "Recycling paper reduces demand for virgin raw materials."
    },

    {
        keywords: ["newspaper", "old newspaper", "news paper"],
        name: "Newspaper",
        category: "Paper / Dry Waste",
        bin: "Dry Waste Bin",
        storage: "Keep newspapers dry and bundled.",
        reuse: "Use for packaging, cleaning glass or craft activities.",
        recycle: "Sell to a paper recycler or scrap dealer.",
        action: "Recycle / Sell",
        value: "₹10–₹30/kg",
        vendor: "Paper Recyclers / Scrap Dealers",
        impact: "Recycling newspapers saves paper resources."
    },

    {
        keywords: ["cardboard", "carton", "box", "corrugated box"],
        name: "Cardboard",
        category: "Paper / Recyclable",
        bin: "Dry Waste Bin",
        storage: "Flatten boxes and keep them dry.",
        reuse: "Reuse boxes for storage, packaging or crafts.",
        recycle: "Send clean cardboard to paper/cardboard recyclers.",
        action: "Reuse / Sell",
        value: "₹8–₹20/kg",
        vendor: "Cardboard Recyclers / Paper Mills",
        impact: "Cardboard recycling reduces landfill volume."
    },

    {
        keywords: ["book", "old books", "notebook", "magazine"],
        name: "Books & Magazines",
        category: "Paper Waste",
        bin: "Dry Waste",
        storage: "Keep books dry and protected from moisture.",
        reuse: "Donate usable books to schools, libraries or individuals.",
        recycle: "Recycle damaged books through paper recyclers.",
        action: "Donate / Reuse / Recycle",
        value: "Depends on condition",
        vendor: "Used Book Dealers / Paper Recyclers",
        impact: "Reuse extends the useful life of paper products."
    },

    /* ================= PLASTIC ================= */

    {
        keywords: ["plastic", "plastic waste"],
        name: "Plastic Waste",
        category: "Dry / Recyclable Waste",
        bin: "Dry / Plastic Collection",
        storage: "Clean and dry plastic before storing.",
        reuse: "Reuse suitable containers or upcycle them.",
        recycle: "Send recyclable plastic to a plastic recycler.",
        action: "Recycle",
        value: "₹15–₹50/kg depending on plastic type",
        vendor: "Plastic Recyclers",
        impact: "Recycling reduces plastic entering landfills and the environment."
    },

    {
        keywords: ["plastic bottle", "pet bottle", "water bottle"],
        name: "PET Plastic Bottle",
        category: "PET / Recyclable",
        bin: "Dry Waste",
        storage: "Empty, rinse and dry bottles before storage.",
        reuse: "Reuse only for appropriate non-food purposes where safe.",
        recycle: "Send PET bottles to a PET/plastic recycling facility.",
        action: "Recycle / Sell",
        value: "₹20–₹50/kg",
        vendor: "PET Recycling Companies",
        impact: "PET can be processed into recycled plastic products."
    },

    {
        keywords: ["polythene", "poly bag", "plastic bag", "carry bag"],
        name: "Plastic Bags",
        category: "Plastic Waste",
        bin: "Dry Waste",
        storage: "Keep plastic bags clean and dry.",
        reuse: "Reuse durable bags where possible.",
        recycle: "Send suitable plastic film to specialized recyclers.",
        action: "Reduce / Reuse / Recycle",
        value: "Depends on material",
        vendor: "Plastic Recycling Units",
        impact: "Reducing single-use plastic helps prevent environmental pollution."
    },

    {
        keywords: ["thermocol", "styrofoam", "eps"],
        name: "Thermocol / Styrofoam",
        category: "Special Plastic Waste",
        bin: "Separate Dry Waste",
        storage: "Keep dry and prevent pieces from spreading.",
        reuse: "Reuse clean packaging material where appropriate.",
        recycle: "Look for specialized EPS recycling facilities.",
        action: "Specialized Recycling",
        value: "Usually low",
        vendor: "EPS / Plastic Recyclers",
        impact: "Thermocol can persist in the environment for long periods."
    },

    /* ================= METAL ================= */

    {
        keywords: ["metal", "metal scrap"],
        name: "Metal Scrap",
        category: "Recyclable Metal",
        bin: "Dry / Scrap Collection",
        storage: "Keep metal separate and safely store sharp pieces.",
        reuse: "Reuse suitable metal items for repair or construction.",
        recycle: "Sell to metal scrap dealers or authorized recyclers.",
        action: "Recycle / Sell",
        value: "Depends on metal type",
        vendor: "Metal Scrap Dealers / Recyclers",
        impact: "Metal recycling saves energy and raw materials."
    },

    {
        keywords: ["iron", "iron scrap"],
        name: "Iron Scrap",
        category: "Ferrous Metal",
        bin: "Scrap / Dry Waste",
        storage: "Keep dry and handle sharp pieces carefully.",
        reuse: "Reuse suitable structural or mechanical components.",
        recycle: "Sell to a metal recycler or scrap dealer.",
        action: "Recycle / Sell",
        value: "Market dependent",
        vendor: "Iron & Steel Scrap Dealers",
        impact: "Recycling steel reduces the need for new raw materials."
    },

    {
        keywords: ["copper", "copper wire", "copper scrap"],
        name: "Copper Scrap",
        category: "Valuable Metal",
        bin: "Separate Scrap",
        storage: "Store separately and safely.",
        reuse: "Recover usable wire and components where appropriate.",
        recycle: "Sell to a metal recycler.",
        action: "Recycle / Sell",
        value: "Relatively high scrap value",
        vendor: "Copper / Metal Recyclers",
        impact: "Copper recycling conserves valuable natural resources."
    },

    {
        keywords: ["aluminium", "aluminum", "aluminium can", "tin can"],
        name: "Aluminium Waste",
        category: "Recyclable Metal",
        bin: "Dry / Metal Waste",
        storage: "Keep cans and aluminium items dry.",
        reuse: "Reuse containers where appropriate.",
        recycle: "Send to an aluminium recycler or scrap dealer.",
        action: "Recycle / Sell",
        value: "Market dependent",
        vendor: "Aluminium Recyclers",
        impact: "Aluminium can be repeatedly recycled."
    },

    /* ================= GLASS ================= */

    {
        keywords: ["glass", "glass waste"],
        name: "Glass Waste",
        category: "Recyclable Glass",
        bin: "Separate Glass Collection",
        storage: "Store carefully to avoid breakage.",
        reuse: "Reuse intact jars and containers.",
        recycle: "Send glass to a suitable glass recycling facility.",
        action: "Reuse / Recycle",
        value: "Depends on type",
        vendor: "Glass Recyclers",
        impact: "Glass recycling reduces the need for new raw materials."
    },

    {
        keywords: ["glass bottle", "glass jar"],
        name: "Glass Bottle / Jar",
        category: "Glass",
        bin: "Glass Collection",
        storage: "Keep bottles intact and separate from other waste.",
        reuse: "Reuse clean jars for storage or decoration.",
        recycle: "Send to a glass collection or recycling facility.",
        action: "Reuse / Recycle",
        value: "Depends on quantity",
        vendor: "Glass Recycling Companies",
        impact: "Reusable glass containers can reduce packaging waste."
    },

    /* ================= E-WASTE ================= */

    {
        keywords: ["mobile", "mobile phone", "phone", "smartphone"],
        name: "Mobile Phone",
        category: "Electronic Waste",
        bin: "Separate E-Waste",
        storage: "Keep dry and do not throw into household bins.",
        reuse: "Repair, upgrade, donate or resell if functional.",
        recycle: "Give to an authorized e-waste recycler.",
        action: "Repair / Reuse / Recycle",
        value: "Depends on condition",
        vendor: "Authorized E-Waste Recyclers / Refurbishers",
        impact: "Responsible recycling recovers valuable materials and prevents pollution."
    },

    {
        keywords: ["laptop", "computer", "desktop", "pc"],
        name: "Computer / Laptop",
        category: "Electronic Waste",
        bin: "Separate E-Waste",
        storage: "Keep dry and secure. Remove personal data before disposal.",
        reuse: "Repair, upgrade, donate or refurbish.",
        recycle: "Use an authorized e-waste recycler.",
        action: "Repair / Refurbish / Recycle",
        value: "Depends on condition",
        vendor: "E-Waste Recyclers / Refurbishers",
        impact: "Proper recycling recovers metals and reduces hazardous waste."
    },

    {
        keywords: ["charger", "adapter", "power adapter"],
        name: "Chargers & Adapters",
        category: "E-Waste",
        bin: "Separate E-Waste",
        storage: "Keep dry and separate from normal waste.",
        reuse: "Reuse compatible working chargers.",
        recycle: "Send damaged chargers to an e-waste recycler.",
        action: "Reuse / Recycle",
        value: "Low to moderate",
        vendor: "E-Waste Recyclers",
        impact: "Responsible e-waste management prevents improper disposal."
    },

    {        keywords: ["battery", "batteries", "cell battery"],
        name: "Used Battery",
        category: "Battery / Hazardous Waste",
        bin: "Separate Battery Collection",
        storage: "Keep batteries dry and protect terminals from short circuits.",
        reuse: "Only reuse batteries designed for reuse and in safe condition.",
        recycle: "Take batteries to an authorized battery collection/recycling point.",
        action: "Authorized Recycling",
        value: "Depends on chemistry",
        vendor: "Battery Recycling Companies",
        impact: "Improper battery disposal can release harmful substances and create fire risks."
    },

    {
        keywords: ["earphone", "headphone", "bluetooth"],
        name: "Electronic Accessories",
        category: "E-Waste",
        bin: "Separate E-Waste",
        storage: "Keep electronics dry and separate.",
        reuse: "Repair or donate working accessories.",
        recycle: "Send to an e-waste recycler.",
        action: "Reuse / Recycle",
        value: "Usually low",
        vendor: "E-Waste Recyclers",
        impact: "Electronic components contain recoverable materials."
    },

    /* ================= TEXTILE ================= */

    {
        keywords: ["clothes", "cloth", "shirt", "tshirt", "jeans"],
        name: "Used Clothing",
        category: "Textile Waste",
        bin: "Dry / Textile Collection",
        storage: "Keep clothing clean and dry.",
        reuse: "Donate, repair, resell or repurpose.",
        recycle: "Send damaged textiles to textile recycling organizations.",
        action: "Donate / Reuse / Recycle",
        value: "Depends on condition",
        vendor: "Textile Recyclers / Second-Hand Businesses",
        impact: "Textile reuse reduces demand for new materials."
    },

    {
        keywords: ["fabric", "textile", "cotton", "cloth waste"],
        name: "Textile Fabric Waste",
        category: "Textile Waste",
        bin: "Dry Waste",
        storage: "Keep fabric clean and dry.",
        reuse: "Use as cleaning cloth, bags, crafts or other products.",
        recycle: "Send suitable textile waste to textile recyclers.",
        action: "Reuse / Recycle",
        value: "Material dependent",
        vendor: "Textile Recycling Companies",
        impact: "Textile recycling can reduce landfill waste."
    },

    /* ================= RUBBER ================= */

    {
        keywords: ["tyre", "tire", "old tyre", "rubber"],
        name: "Waste Tyre / Rubber",
        category: "Rubber Waste",
        bin: "Separate Collection",
        storage: "Store tyres in a dry area away from fire and standing water.",
        reuse: "Some tyres can be repurposed for furniture, landscaping or other applications.",
        recycle: "Send to an authorized tyre/rubber recycler.",
        action: "Reuse / Recycle",
        value: "Depends on condition",
        vendor: "Tyre Recycling / Rubber Processing Companies",
        impact: "Responsible tyre processing reduces dumping and environmental risks."
    },

    /* ================= WOOD ================= */

    {
        keywords: ["wood", "wooden waste", "wood scrap", "furniture"],
        name: "Wood Waste",
        category: "Wood / Reusable Waste",
        bin: "Separate Dry Waste",
        storage: "Keep wood dry and protected from moisture.",
        reuse: "Repair furniture, make shelves, crafts or other products.",
        recycle: "Send usable wood to reuse/upcycling businesses.",
        action: "Reuse / Upcycle",
        value: "Depends on quality",
        vendor: "Furniture / Wood Recycling Businesses",
        impact: "Wood reuse reduces demand for new timber."
    },

    /* ================= CONSTRUCTION ================= */

    {
        keywords: ["construction", "construction waste", "cement", "concrete", "brick"],
        name: "Construction & Demolition Waste",
        category: "C&D Waste",
        bin: "Separate Construction Waste",
        storage: "Store safely and prevent dust from spreading.",
        reuse: "Some bricks, concrete and materials can be reused.",
        recycle: "Send suitable materials to C&D waste processing facilities.",
        action: "Reuse / Recycle",
        value: "Material dependent",
        vendor: "C&D Recycling Companies",
        impact: "Recycling construction materials reduces extraction of raw resources."
    },

    /* ================= SPECIAL ================= */

    {
        keywords: ["medicine", "medicines", "tablet", "expired medicine"],
        name: "Expired Medicines",
        category: "Pharmaceutical / Special Waste",
        bin: "Do NOT use normal household disposal",
        storage: "Keep medicines secured and away from children.",
        reuse: "Do not reuse expired medicines.",
        recycle: "Follow local pharmacy/health-authority take-back or approved disposal options.",
        action: "Safe Collection / Disposal",
        value: "Not normally sold",
        vendor: "Authorized Pharmaceutical Waste Handlers",
        impact: "Improper pharmaceutical disposal can contaminate water and soil."
    },

    {
        keywords: ["paint", "paint can", "paint waste"],
        name: "Paint Waste",
        category: "Special / Potentially Hazardous Waste",
        bin: "Separate Special Waste",
        storage: "Keep containers closed and away from heat.",
        reuse: "Use remaining usable paint for suitable projects.",
        recycle: "Follow local hazardous/special-waste collection guidance.",
        action: "Safe Disposal / Reuse",
        value: "Usually low",
        vendor: "Special Waste Management Companies",
        impact: "Improper disposal may contaminate soil and water."
    },

    {
        keywords: ["cooking oil", "used oil", "waste cooking oil"],
        name: "Used Cooking Oil",
        category: "Used Cooking Oil",
        bin: "Separate Liquid Waste Container",
        storage: "Allow oil to cool and store in a sealed container.",
        reuse: "Do not repeatedly reuse degraded cooking oil.",
        recycle: "Collect separately for approved processing, such as biodiesel production where available.",
        action: "Collect / Process",
        value: "Can have commercial value",
        vendor: "Used Cooking Oil Collectors / Processors",
        impact: "Keeping used oil out of drains prevents water-system pollution."
    }

];


// VERSION 6 - remember the latest detected quantity
let currentWasteQuantity = null;

/* =====================================================
   SEARCH FUNCTION
===================================================== */

function searchWaste() {

    const input = document.getElementById("wasteSearch");

    if (!input) {
        return;
    }

    const originalText = input.value.trim();

    if (!originalText) {
        alert("Please enter a waste item.");
        return;
    }

    /*
     * Detect quantity
     * Examples:
     * 20 kg plastic bottles
     * 5kg newspaper
     * 10 kg copper
     */

    let quantity = null;

    const quantityMatch = originalText.match(
        /(\d+(?:\.\d+)?)\s*(kg|kgs|kilogram|kilograms)\b/i
    );

    if (quantityMatch) {
        quantity = parseFloat(quantityMatch[1]);
    }

    currentWasteQuantity = quantity;

    /*
     * Remove quantity from search text
     * so the waste database can identify the item.
     */

    const searchText = originalText
        .replace(
            /(\d+(?:\.\d+)?)\s*(kg|kgs|kilogram|kilograms)\b/gi,
            ""
        )
        .trim()
        .toLowerCase();

    /*
     * Find matching waste
     */

    let matchedWaste = null;

    for (const waste of wasteDatabase) {

        const keywordMatch = waste.keywords.some(keyword =>
            searchText.includes(keyword.toLowerCase())
        );

        const nameMatch =
            searchText.includes(waste.name.toLowerCase());

        if (keywordMatch || nameMatch) {
            matchedWaste = waste;
            break;
        }
    }

    /*
     * Show result
     */

    if (matchedWaste) {

        displayWasteResult(matchedWaste);

        /*
         * Add quantity/value information
         */

        if (quantity !== null) {
            showQuantityEstimate(
                matchedWaste,
                quantity
            );
        }

    } else {

        showUnknownWaste();
    }
}

/* =====================================================
   DISPLAY WASTE RESULT
===================================================== */

function displayWasteResult(waste) {

    const resultBox =
        document.getElementById("aiResult");

    resultBox.innerHTML = `

        <div class="ai-result-card">

            <div class="result-main">

                <div class="big-result-icon">
                    ♻️
                </div>

                <div>

                    <span class="result-label">
                        WASTEWISE ANALYSIS
                    </span>

                    <h2>
                        ${waste.name}
                    </h2>

                    <p>
                        ${waste.category}
                    </p>

                </div>

            </div>


            <div class="result-grid">

                <div class="result-info">
                    <span>🗑️ SEGREGATION</span>
                    <strong>${waste.bin}</strong>
                </div>

                <div class="result-info">
                    <span>📦 STORAGE</span>
                    <strong>${waste.storage}</strong>
                </div>

                <div class="result-info">
                    <span>🔄 REUSE</span>
                    <strong>${waste.reuse}</strong>
                </div>

                <div class="result-info">
                    <span>♻️ RECYCLING</span>
                    <strong>${waste.recycle}</strong>
                </div>

                <div class="result-info">
                    <span>🏭 SUITABLE VENDOR</span>
                    <strong>${waste.vendor}</strong>
                </div>

                <div class="result-info">
                    <span>🌱 ENVIRONMENTAL IMPACT</span>
                    <strong>${waste.impact}</strong>
                </div>

            </div>


            <div class="recommendation">

                <div>
                    <span>BEST ACTION</span>
                    <strong>${waste.action}</strong>
                </div>

                <div>
                    <span>POTENTIAL VALUE</span>
                    <strong>${waste.value}</strong>
                </div>

                <button onclick="findVendorsForWaste('${waste.name}')">
                    Find Matching Vendors →
                </button>

            </div>


            <div class="warning">

                💡 Responsible waste management helps keep
                valuable materials in the circular economy.

            </div>

        </div>

    `;


    document
        .getElementById("aiResultSection")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =====================================================
   UNKNOWN WASTE
===================================================== */

function showUnknownWaste(input) {

    const resultBox =
        document.getElementById("aiResult");

    resultBox.innerHTML = `

        <div class="ai-result-card">

            <div class="result-main">

                <div class="big-result-icon">
                    🤖
                </div>

                <div>

                    <span class="result-label">
                        AI SEARCH
                    </span>

                    <h2>
                        We need more information
                    </h2>

                    <p>
                        We couldn't identify "${input}"
                        from our current knowledge database.
                    </p>
                                    </div>

            </div>


            <div class="result-info">

                <span>TRY SEARCHING FOR</span>

                <strong>
                    Plastic, Paper, Cardboard, Glass, Metal,
                    Mobile, Laptop, Battery, Clothes, Food,
                    Tyre, Wood, Used Oil or Medicine
                </strong>

            </div>

        </div>

    `;


    document
        .getElementById("aiResultSection")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =====================================================
   FEATURE BUTTONS
===================================================== */

function openFeature(feature) {

    const input =
        document.getElementById("wasteSearch");

    if (feature === "identify") {

        input.placeholder =
            "Enter the name of your waste...";

        input.focus();

    }


    if (feature === "segregate") {

        input.placeholder =
            "Enter waste to learn segregation & storage...";

        input.focus();

    }


    if (feature === "recycle") {

        input.placeholder =
            "Enter waste to find reuse & recycling ideas...";

        input.focus();

    }

}


/* =====================================================
   VERSION 4 - FIND MATCHING VENDORS
===================================================== */

function findVendorsForWaste(wasteName) {

    const waste = wasteDatabase.find(item =>
        item.name === wasteName
    );


    if (!waste) {

        alert("Waste information not found.");

        return;
    }


    const marketplace =
        document.getElementById("vendorMarketplace");


    if (!marketplace) {

        alert(
            "Marketplace could not be loaded. Please refresh the page."
        );

        return;
    }


    if (
        typeof window.showSmartVendorMatches ===
        "function"
    ) {

        window.showSmartVendorMatches(waste, currentWasteQuantity);

    }

    else {

        // Fallback matching

        if (
            typeof window.displayMarketplaceVendors ===
            "function"
        ) {

            const category =
                waste.category.toLowerCase();

            let matchingCategory = null;


            if (
                category.includes("plastic") ||
                category.includes("pet")
            ) {

                matchingCategory = "Plastic";

            }

            else if (category.includes("paper")) {

                matchingCategory = "Paper";

            }

            else if (
                category.includes("metal") ||
                category.includes("ferrous") ||
                category.includes("valuable")
            ) {

                matchingCategory = "Metal";

            }

            else if (
                category.includes("electronic") ||
                category.includes("e-waste") ||
                category.includes("battery")
            ) {

                matchingCategory = "E-Waste";

            }

            else if (category.includes("glass")) {

                matchingCategory = "Glass";

            }

            else if (category.includes("textile")) {

                matchingCategory = "Textile";

            }

            else if (
                category.includes("organic") ||
                category.includes("wet") ||
                category.includes("biodegradable")
            ) {

                matchingCategory = "Organic";

            }


            if (matchingCategory) {

                const vendors =
                    window.marketplaceVendors.filter(
                        vendor =>
                            vendor.category ===
                            matchingCategory
                    );

                window.displayMarketplaceVendors(
                    vendors
                );

            }

        }

    }


    marketplace.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* =====================================================
   OLD VENDOR SECTION
===================================================== */

function scrollToVendors() {

    const marketplace =
        document.getElementById("vendorMarketplace");

    const oldVendors =
        document.getElementById("vendors");


    if (marketplace) {

        marketplace.scrollIntoView({
            behavior: "smooth"
        });

    }

    else if (oldVendors) {

        oldVendors.scrollIntoView({
            behavior: "smooth"
        });

    }

}


/* =====================================================
   VENDOR CONTACT
===================================================== */

function contactVendor(vendorName) {

    alert(
        "Vendor connection will be available in the next version.\n\n" +
        "Selected vendor: " +
        vendorName
    );

}


/* =====================================================
   VENDOR REGISTRATION
===================================================== */

function showVendorMessage() {

    alert(
        "Vendor registration will be added when we build the marketplace backend."
    );

}


/* =====================================================
   ENTER KEY SEARCH
===================================================== */

document
    .getElementById("wasteSearch")
    .addEventListener("keypress", function(event) {

        if (event.key === "Enter") {

            searchWaste();

        }

    });
    function showQuantityEstimate(waste, quantity) {

    const resultBox =
        document.getElementById("aiResult");

    if (!resultBox) {
        return;
    }

    /*
     * Extract numeric value from the database
     *
     * Examples:
     * ₹20–₹50/kg
     * ₹10 - ₹25/kg
     * ₹30/kg
     */

    const valueText = String(waste.value || "");

    const numbers = valueText.match(
        /(\d+(?:\.\d+)?)/g
    );

    let minPrice = null;
    let maxPrice = null;

    if (numbers && numbers.length >= 1) {

        minPrice = parseFloat(numbers[0]);

        if (numbers.length >= 2) {
            maxPrice = parseFloat(numbers[1]);
        } else {
            maxPrice = minPrice;
        }
    }

    /*
     * Calculate estimated earnings
     */

    let estimateHTML = "";

    if (minPrice !== null) {

        const minimumValue =
            quantity * minPrice;

        const maximumValue =
            quantity * maxPrice;

        estimateHTML = `
            <div class="quantity-estimate"
                 style="
                    margin-top:20px;
                    padding:18px;
                    border-radius:12px;
                    background:#f0fdf4;
                    border:1px solid #bbf7d0;
                 ">

                <h3>
                    💰 Estimated Recycling Value
                </h3>

                <p>
                    <strong>Quantity:</strong>
                    ${quantity} kg
                </p>

                <p>
                    <strong>Rate:</strong>
                    ₹${minPrice}–₹${maxPrice}/kg
                </p>

                <h2>
                    ₹${minimumValue.toLocaleString("en-IN")}
                    –
                    ₹${maximumValue.toLocaleString("en-IN")}
                </h2>

                <p style="font-size:13px;">
                    Actual price may vary depending on
                    quality, quantity and vendor.
                </p>

            </div>
        `;

    } else {

        estimateHTML = `
            <div class="quantity-estimate"
                 style="
                    margin-top:20px;
                    padding:18px;
                    border-radius:12px;
                    background:#f8fafc;
                 ">

                <h3>📦 Quantity Detected</h3>

                <p>
                    ${quantity} kg of ${waste.name}
                </p>

                <p>
                    Exact recycling value is currently
                    unavailable.
                </p>

            </div>
        `;
    }

    resultBox.insertAdjacentHTML(
        "beforeend",
        estimateHTML
    );
        // Automatically find suitable vendors
    setTimeout(() => {

        if (
            typeof window.showSmartVendorMatches ===
            "function"
        ) {
            window.showSmartVendorMatches(waste, quantity);
        }

    }, 300);
}























// ======================================================
// WASTEWISE AI - IMAGE WASTE IDENTIFICATION
// ======================================================

async function identifyWasteImage() {

    const imageInput = document.getElementById("wasteImageInput");
    const loading = document.getElementById("aiLoading");
    const resultBox = document.getElementById("aiResult");

    if (!imageInput.files || imageInput.files.length === 0) {
        alert("Please select a waste image first.");
        return;
    }

    const imageFile = imageInput.files[0];

    const formData = new FormData();
    formData.append("image", imageFile);

    loading.style.display = "block";
    resultBox.style.display = "none";

    try {

        const response = await fetch(
            "http://127.0.0.1:5000/api/ai/identify-waste",
            {
                method: "POST",
                body: formData
            }
        );

        const data = await response.json();

        console.log("AI RESPONSE:", data);

        if (!response.ok || !data.success) {

            throw new Error(
                data.message || "AI identification failed."
            );
        }

        displayAIResult(data);

        loading.style.display = "none";
        resultBox.style.display = "block";

    } catch (error) {

        console.error(
            "AI identification error:",
            error
        );

        loading.style.display = "none";

        resultBox.style.display = "block";

        resultBox.innerHTML = `
            <h3>❌ AI Error</h3>
            <p>${error.message}</p>
        `;
    }
}

// ======================================================
// DISPLAY AI RESULT
// ======================================================

function displayAIResult(result) {

    const resultBox = document.getElementById("aiResult");

    if (!resultBox) {
        console.error("AI result box not found.");
        return;
    }

    const wasteName = String(result.waste || "Unknown Waste");
    const confidence = Number(result.confidence || 0);

    let categoryText = "Dry / Recyclable";
    let recommendationText =
        "Place the waste in the appropriate recyclable waste stream.";

    const waste = wasteName.toLowerCase();

    if (
        waste.includes("food") ||
        waste.includes("organic")
    ) {

        categoryText = "Wet / Biodegradable";

        recommendationText =
            "Separate from dry waste and send for composting or organic waste processing.";

    } else if (
        waste.includes("electronic") ||
        waste.includes("phone") ||
        waste.includes("computer")
    ) {

        categoryText = "E-Waste";

        recommendationText =
            "Do not mix with household waste. Send to an authorized e-waste recycler.";

    } else if (
        waste.includes("glass")
    ) {

        categoryText = "Glass / Recyclable";

        recommendationText =
            "Keep glass separate and handle carefully before sending for recycling.";

    } else if (
        waste.includes("metal")
    ) {

        categoryText = "Metal / Recyclable";

        recommendationText =
            "Keep metal separate from wet waste and send to a metal recycler.";

    } else if (
        waste.includes("textile") ||
        waste.includes("cloth")
    ) {

        categoryText = "Textile";

        recommendationText =
            "Reuse, donate, or send the material to a textile recycling facility.";

    } else if (
        waste.includes("paper") ||
        waste.includes("cardboard")
    ) {

        categoryText = "Paper / Recyclable";

        recommendationText =
            "Keep paper dry and separate from wet waste for recycling.";

    } else if (
        waste.includes("plastic")
    ) {

        categoryText = "Plastic / Recyclable";

        recommendationText =
            "Clean and separate the plastic before sending it to a recycler.";
    }

    resultBox.innerHTML = `
        <div class="ai-result-card">

            <h3>♻️ AI Waste Identification</h3>

            <div class="result-info">
                <span>🤖 IDENTIFIED WASTE</span>
                <strong>${wasteName}</strong>
            </div>

            <div class="result-info">
                <span>🎯 CONFIDENCE</span>
                <strong>${confidence}%</strong>
            </div>

            <div class="result-info">
                <span>🗑️ CATEGORY</span>
                <strong>${categoryText}</strong>
            </div>

            <div class="result-info">
                <span>💡 RECOMMENDATION</span>
                <strong>${recommendationText}</strong>
            </div>

            <div id="aiValue" class="result-info">
                💰 Loading estimated value...
            </div>

            <button
                type="button"
                onclick="findAIWasteVendors()"
                class="ai-vendor-btn"
            >
                🏢 Find Verified Vendors
            </button>

            <div id="aiVendorResult"></div>

        </div>
    `;

    resultBox.style.display = "block";

    window.currentAIWaste = wasteName;

    loadAIWastePrice(categoryText);
}// ======================================================
// GET BASE WASTE TYPE
// ======================================================

function getBaseWasteType(
    wasteName
) {

    const waste =
        wasteName.toLowerCase();


    if (
        waste.includes("plastic")
    ) {

        return "Plastic";

    }


    if (
        waste.includes("paper") ||
        waste.includes("cardboard")
    ) {

        return "Paper";

    }


    if (
        waste.includes("metal")
    ) {

        return "Metal";

    }


    if (
        waste.includes("electronic") ||
        waste.includes("phone") ||
        waste.includes("computer")
    ) {

        return "E-Waste";

    }


    if (
        waste.includes("glass")
    ) {

        return "Glass";

    }


    if (
        waste.includes("textile") ||
        waste.includes("cloth")
    ) {

        return "Textile";

    }


    if (
        waste.includes("food") ||
        waste.includes("organic")
    ) {

        return "Organic";

    }


    return null;

}
// ======================================================
// LOAD WASTE PRICE
// ======================================================

async function loadAIWastePrice(wasteType) {

    try {

        const baseWasteType = getBaseWasteType(wasteType);

        const response = await fetch(
            `http://127.0.0.1:5000/api/waste-value/${encodeURIComponent(baseWasteType)}`
        );

        const data = await response.json();

        if (!data.success) {
            document.getElementById("aiValue").innerHTML =
                "💰 Value information unavailable.";
            return;
        }

        document.getElementById("aiValue").innerHTML =
            `💰 Estimated value: ₹${data.price} per kg`;

    } catch (error) {

        console.error(
            "Waste price loading error:",
            error
        );

        document.getElementById("aiValue").innerHTML =
            "💰 Value information unavailable.";
    }
}
// ======================================================
// FIND VERIFIED VENDORS
// ======================================================

async function findAIWasteVendors() {

    if (!window.currentAIWaste) {

        alert(
            "Identify the waste first."
        );

        return;

    }


    const resultBox =
        document.getElementById(
            "aiVendorResult"
        );


    resultBox.innerHTML =
        "🔎 Finding verified vendors...";


    try {

        let marketplaceWaste =
    window.currentAIWaste.toLowerCase();


if (
    marketplaceWaste.includes("plastic")
) {

    marketplaceWaste =
        "Plastic";

}
else if (
    marketplaceWaste.includes("paper") ||
    marketplaceWaste.includes("cardboard")
) {

    marketplaceWaste =
        "Paper";

}
else if (
    marketplaceWaste.includes("metal")
) {

    marketplaceWaste =
        "Metal";

}
else if (
    marketplaceWaste.includes("electronic") ||
    marketplaceWaste.includes("phone") ||
    marketplaceWaste.includes("computer")
) {

    marketplaceWaste =
        "E-Waste";

}
else if (
    marketplaceWaste.includes("glass")
) {

    marketplaceWaste =
        "Glass";

}
else if (
    marketplaceWaste.includes("textile") ||
    marketplaceWaste.includes("cloth")
) {

    marketplaceWaste =
        "Textile";

}
else if (
    marketplaceWaste.includes("food") ||
    marketplaceWaste.includes("organic")
) {

    marketplaceWaste =
        "Organic";

}


const wasteName =
    encodeURIComponent(
        marketplaceWaste
    );


        const response =
            await fetch(
                "http://127.0.0.1:5000/api/vendors/match/" +
                wasteName
            );


        const result =
            await response.json();


        if (
            !result.success ||
            result.vendors.length === 0
        ) {

            resultBox.innerHTML =
                "No verified vendor found for this waste type.";

            return;

        }


        let html =
            "<h4>🏢 Verified Vendors</h4>";


        result.vendors.forEach(
            function(vendor) {

                html += `

                    <div class="vendor-card">

                        <strong>
                            ${vendor.business_name}
                        </strong>

                        <br>

                        ⭐ ${vendor.rating}

                        <br>

                        📍
                        ${vendor.city || "Location not provided"}

                        <br>

                        📞
                        ${vendor.phone || "Phone not provided"}

                    </div>

                `;

            }
        );


        resultBox.innerHTML =
            html;


    }
    catch (error) {

        console.error(error);


        resultBox.innerHTML =
            "❌ Could not load vendors.";

    }

}