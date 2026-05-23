/**
 * ==========================================================================
 * PLATFORM STATE MANAGEMENT & CORE SEED DATA DATA DATA
 * ==========================================================================
 */

// Master system listings database state tracker
let pgListingsData = [
    {
        id: "PG-001",
        name: "Stanza Living Premium Corporate Hub",
        location: "Koromangala",
        sharing: "Single",
        category: "Boys",
        ac: "AC",
        price: 9500,
        deposit: 15000,
        amenities: ["WiFi", "Food", "Laundry", "CCTV", "Power Backup"],
        status: "Available",
        rating: 4.8,
        img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "PG-002",
        name: "Zolo Stay Elite Academic Residency",
        location: "HSR Layout",
        sharing: "Double",
        category: "Girls",
        ac: "AC",
        price: 7200,
        deposit: 12000,
        amenities: ["WiFi", "Food", "Parking", "AC", "Housekeeping"],
        status: "Available",
        rating: 4.6,
        img: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "PG-003",
        name: "Nestaway Prime Hub",
        location: "Indiranagar",
        sharing: "Triple",
        category: "Co-ed",
        ac: "Non-AC",
        price: 5400,
        deposit: 8000,
        amenities: ["WiFi", "Laundry", "24/7 Security", "CCTV"],
        status: "Available",
        rating: 4.2,
        img: "https://images.unsplash.com/photo-1560185893-a55cbc2c78a9?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "PG-004",
        name: "Colive Tech Park Corporate Suites",
        location: "Whitefield",
        sharing: "Single",
        category: "Co-ed",
        ac: "AC",
        price: 10200,
        deposit: 20000,
        amenities: ["WiFi", "Food", "AC", "Power Backup", "Gym Index"],
        status: "Occupied",
        rating: 4.9,
        img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "PG-005",
        name: "Silicon Valley Luxury Cohousing",
        location: "Electronic City",
        sharing: "Double",
        category: "Boys",
        ac: "Non-AC",
        price: 6800,
        deposit: 10000,
        amenities: ["WiFi", "Food", "Parking", "CCTV", "24/7 Security"],
        status: "Available",
        rating: 4.5,
        img: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=600&q=80"
    }
];

// Room Variation Categories Specifications Layout Matrix
const roomMatrixSpecs = [
    { type: "Single Sharing Room", basePrice: 9500, deposit: 15000, imgs: ["https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=500&q=80", "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=500&q=80"], features: ["Complete Privacy Perimeter", "Attached Workspace Node", "Dedicated Bathroom Hub", "Full HVAC Air Conditioning Control Unit"] },
    { type: "Double Sharing Suite", basePrice: 7200, deposit: 12000, imgs: ["https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=500&q=80", "https://images.unsplash.com/photo-1560185893-a55cbc2c78a9?auto=format&fit=crop&w=500&q=80"], features: ["Shared Workspace Desks", "Independent Storage Lockers", "High-speed Ethernet Connections", "Weekly Deep Sanitization"] },
    { type: "Triple Sharing Ward", basePrice: 5400, deposit: 8000, imgs: ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=500&q=80", "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=500&q=80"], features: ["Maximum Cost Optimization Strategy", "Massive Personal Closets", "Shared Lounge Spaces Balcony", "Common Facility Accessibility Perks"] }
];

// Structural Host Profiles Database Model
const propertiesOwnersRegistry = [
    { name: "Maj. Radhakrishnan Gowda", verified: true, exp: "12 Years Hospitality", rating: 4.9, nodesCount: 4, phone: "+91 98450 11221", email: "r.gowda@pgowners.in", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80" },
    { name: "Dr. Ananya Rao Hegde", verified: true, exp: "7 Years Management", rating: 4.7, nodesCount: 3, phone: "+91 91132 88471", email: "ananya.hegde@stayhub.net", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80" }
];

// Virtual Transaction Tracking Registries
let dynamicActiveBookingsRegistry = {};
let systemMockRefundsClaimsRegistry = {
    "BK-7721-MOCK": { id: "BK-7721-MOCK", name: "Rohan Das", amount: 12000, status: "Processing" }
};

/**
 * ==========================================================================
 * APPLICATION LIFECYCLE & CORE BOOT INIT INITIALIZATIONS
 * ==========================================================================
 */
document.addEventListener("DOMContentLoaded", () => {
    // Kill Preloader Screen view panel immediately
    const preloader = document.getElementById("preloader");
    if (preloader) {
        setTimeout(() => preloader.style.opacity = "0", 400);
        setTimeout(() => preloader.style.display = "none", 900);
    }

    // Initialize core structural frameworks operations systems
    initializeSystemThemeChannel();
    initializeNavbarInteractivityControllers();
    initializeTypingAnimationSimulationEngine();
    initializeScrollRevealObserverMatrix();
    initializeSystemCountersDashboard();
    
    // Core Array Interface Mounting Engines
    renderMarketplaceCards(pgListingsData);
    renderRoomMatrixArchitecture();
    renderOwnersProfilesGrid();
    synchronizeBookingDropdownFormControls();

    // Event Wireframe Triggers Initializations
    setupFilterEventListeners();
    setupOnboardFormHandlerPipeline();
    setupReservationCalculationSystemEngine();
    setupPaymentGatewayEscrowProtocol();
    setupRefundManagementSystemEngine();
});

/**
 * ==========================================================================
 * CONTROLLERS: DARK MODE, NAVIGATION SCROLLING & RESPONSIVE HUBS
 * ==========================================================================
 */
function initializeSystemThemeChannel() {
    const themeToggle = document.getElementById("theme-toggle");
    const currentStoredTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", currentStoredTheme);
    updateThemeButtonIcon(currentStoredTheme);

    themeToggle.addEventListener("click", () => {
        const targetingTheme = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", targetingTheme);
        localStorage.setItem("theme", targetingTheme);
        updateThemeButtonIcon(targetingTheme);
    });
}

function updateThemeButtonIcon(theme) {
    const icon = document.querySelector("#theme-toggle i");
    if(icon) icon.className = theme === "light" ? "fas fa-moon" : "fas fa-sun";
}

function initializeNavbarInteractivityControllers() {
    const header = document.querySelector(".main-header");
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    // Dynamic sticky header injection configuration
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) header.classList.add("scrolled");
        else header.classList.remove("scrolled");
        
        // Handle Back-to-top visual visibility state constraints
        const scrollTopBtn = document.getElementById("scroll-top");
        if (window.scrollY > 400) scrollTopBtn.style.display = "flex";
        else scrollTopBtn.style.display = "none";
    });

    document.getElementById("scroll-top").addEventListener("click", () => window.scrollTo({top: 0, behavior: 'smooth'}));

    // Mobile Hamburger configuration
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
            
            navLinks.forEach(nl => nl.classList.remove("active"));
            link.classList.add("active");

            const targetSection = document.querySelector(link.getAttribute("href"));
            if(targetSection) {
                window.scrollTo({ top: targetSection.offsetTop - 80, behavior: "smooth" });
            }
        });
    });
}

/**
 * ==========================================================================
 * CORE ENGINE: TYPING EFFECT, SCROLL OBSERVERS & STAT COUNTERS
 * ==========================================================================
 */
function initializeTypingAnimationSimulationEngine() {
    const targetNode = document.getElementById("typing-text");
    const datasetsStrings = ["Students", "Working Professionals", "IT Employees", "Interns In Tech Hubs"];
    let wordIdx = 0, charIdx = 0, isDeleting = false;

    function runLoopStep() {
        const currentString = datasetsStrings[wordIdx];
        if (isDeleting) {
            targetNode.textContent = currentString.substring(0, charIdx - 1);
            charIdx--;
        } else {
            targetNode.textContent = currentString.substring(0, charIdx + 1);
            charIdx++;
        }

        let processingSpeed = isDeleting ? 40 : 120;
        if (!isDeleting && charIdx === currentString.length) {
            processingSpeed = 2000; // Standstill delay boundary threshold scale metric
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % datasetsStrings.length;
            processingSpeed = 400;
        }
        setTimeout(runLoopStep, processingSpeed);
    }
    if(targetNode) runLoopStep();
}

function initializeScrollRevealObserverMatrix() {
    const trackingNodes = document.querySelectorAll(".scroll-reveal");
    const layoutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add("revealed");
                layoutObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    trackingNodes.forEach(node => layoutObserver.observe(node));
}

function initializeSystemCountersDashboard() {
    const counterElements = document.querySelectorAll(".counter");
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                const counterNode = entry.target;
                const numericTargetVal = parseInt(counterNode.getAttribute("data-target"));
                let processingCurrent = 0;
                const incrementalStepVal = Math.ceil(numericTargetVal / 40);
                
                const frameIntervalLoop = setInterval(() => {
                    processingCurrent += incrementalStepVal;
                    if(processingCurrent >= numericTargetVal) {
                        counterNode.textContent = numericTargetVal + "+";
                        clearInterval(frameIntervalLoop);
                    } else {
                        counterNode.textContent = processingCurrent;
                    }
                }, 25);
                countObserver.unobserve(counterNode);
            }
        });
    }, { threshold: 0.8 });
    counterElements.forEach(counter => countObserver.observe(counter));
}

/**
 * ==========================================================================
 * RENDERING ENGINES: LIVE CARDS INJECTIONS & SLIDERS INTERACTION HOOKS
 * ==========================================================================
 */
function renderMarketplaceCards(listingsArray) {
    const container = document.getElementById("pg-cards-container");
    container.innerHTML = "";

    if (listingsArray.length === 0) {
        container.innerHTML = `<div class="text-center glass" style="grid-column: 1/-1; padding:40px;"><p style="color:var(--text-light); font-weight:600;">No properties match your current search parameters. Broaden inputs or explore alternative locations.</p></div>`;
        return;
    }

    listingsArray.forEach(data => {
        const elementCard = document.createElement("div");
        elementCard.className = "pg-card scroll-reveal revealed";
        elementCard.innerHTML = `
            <div class="pg-img-wrapper">
                <span class="tag-category">${data.category}</span>
                <span class="tag-status ${data.status.toLowerCase() === 'occupied' ? 'occupied' : ''}">${data.status}</span>
                <img src="${data.img}" alt="${data.name}" loading="lazy">
            </div>
            <div class="pg-info">
                <div class="pg-location"><i class="fas fa-map-marker-alt"></i> ${data.location}, Bangalore</div>
                <h3 class="pg-name">${data.name}</h3>
                <div class="pg-price-row">
                    <span class="price">₹${data.price}</span><span style="font-size:12px; color:var(--text-light);">/ month</span>
                    <span class="deposit">Deposit: ₹${data.deposit}</span>
                </div>
                <div style="font-size:13px; font-weight:600; margin: 4px 0; color:var(--accent-color);"><i class="fas fa-star"></i> ${data.rating} / 5 Rating Standard</div>
                <div style="font-size:12px; font-weight:600; color:var(--text-light);"><i class="fas fa-bed"></i> Setup Type: <span class="text-gradient bold">${data.sharing} Sharing (${data.ac})</span></div>
                <div class="amenities-list">
                    ${data.amenities.map(item => `<span class="amenity-tag">${item}</span>`).join('')}
                </div>
                <div class="pg-actions">
                    <button class="btn btn-secondary" onclick="triggerSystemViewDetails('${data.id}')">View Specs</button>
                    <button class="btn btn-primary" ${data.status === 'Occupied' ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''} onclick="routingReservationFlowTrigger('${data.id}')">${data.status === 'Occupied' ? 'Full' : 'Book Instantly'}</button>
                </div>
            </div>
        `;
        container.appendChild(elementCard);
    });
}

function renderRoomMatrixArchitecture() {
    const container = document.getElementById("room-matrix-grid");
    if(!container) return;
    container.innerHTML = "";

    roomMatrixSpecs.forEach((spec, specIdx) => {
        const card = document.createElement("div");
        card.className = "pg-card";
        card.innerHTML = `
            <div class="pg-img-wrapper room-slider-container" id="slider-wrap-${specIdx}">
                ${spec.imgs.map((imgSrc, imgIdx) => `<img src="${imgSrc}" class="room-slide ${imgIdx === 0 ? 'active' : ''}" data-index="${imgIdx}" alt="Variation Standard">`).join('')}
            </div>
            <div class="pg-info">
                <h3 class="pg-name">${spec.type} Standard Config</h3>
                <div class="pg-price-row"><span class="price">₹${spec.basePrice}</span><span>/ base mo</span></div>
                <p style="font-size:13px; color:var(--text-light); margin-bottom:12px;">Standardized Escrow Deposit Baseline: <strong>₹${spec.deposit}</strong></p>
                <div class="amenities-list" style="flex-direction:column; align-items:flex-start; gap:6px; border:none; padding:0;">
                    ${spec.features.map(f => `<span style="font-size:12px; font-weight:600; color:var(--text-main);"><i class="fas fa-circle-check text-primary"></i> ${f}</span>`).join('')}
                </div>
                <button class="btn btn-primary w-100 mt-3" onclick="routingReservationFlowTrigger('auto-config')">Select Variant Tier</button>
            </div>
        `;
        container.appendChild(card);
        initializeRoomSliderInterfaceLoop(document.getElementById(`slider-wrap-${specIdx}`));
    });
}

function initializeRoomSliderInterfaceLoop(sliderContainerNode) {
    if(!sliderContainerNode) return;
    let slides = sliderContainerNode.querySelectorAll(".room-slide");
    let trackingIndex = 0;
    setInterval(() => {
        slides[trackingIndex].classList.remove("active");
        trackingIndex = (trackingIndex + 1) % slides.length;
        slides[trackingIndex].classList.add("active");
    }, 4000);
}

function renderOwnersProfilesGrid() {
    const container = document.getElementById("owners-grid");
    if(!container) return;
    container.innerHTML = "";

    propertiesOwnersRegistry.forEach(owner => {
        const card = document.createElement("div");
        card.className = "owner-card glass";
        card.innerHTML = `
            <img src="${owner.img}" alt="${owner.name}" class="owner-avatar">
            <h4 style="font-weight:700; font-size:18px; color:var(--secondary-color);">${owner.name}</h4>
            <div style="font-size:12px; margin: 4px 0; font-weight:700;" class="text-primary"><i class="fas fa-user-shield"></i> Platform Verified Portfolio Host</div>
            <div class="owner-details-box">
                <p><span>Track Record Experience:</span><strong>${owner.exp}</strong></p>
                <p><span>System User Rating:</span><strong><i class="fas fa-star text-gradient"></i> ${owner.rating} / 5</strong></p>
                <p><span>Active Hub Managed:</span><strong>${owner.nodesCount} PGs Listed</strong></p>
                <p><span>Communication:</span><span style="font-size:11px; font-weight:600; color:var(--text-light);">${owner.email}</span></p>
            </div>
            <a href="tel:${owner.phone}" class="btn btn-secondary w-100" style="font-size:13px;"><i class="fas fa-phone"></i> Dial Host Operations</a>
        `;
        container.appendChild(card);
    });
}

function synchronizeBookingDropdownFormControls() {
    const selectNode = document.getElementById("book-pg-select");
    if(!selectNode) return;
    selectNode.innerHTML = pgListingsData.map(pg => `<option value="${pg.id}" data-price="${pg.price}" data-deposit="${pg.deposit}">${pg.name} (₹${pg.price}/mo)</option>`).join('');
}

/**
 * ==========================================================================
 * REAL-TIME PROCESSING FILTER MATRIX ENGINE SOLUTIONS
 * ==========================================================================
 */
function setupFilterEventListeners() {
    const inputsSelectors = ["filter-sharing", "filter-type", "filter-ac", "filter-sort"];
    inputsSelectors.forEach(id => {
        document.getElementById(id).addEventListener("change", executeFilteringPipelineCalculation);
    });

    // Global Search Intermediary Hooks Execution Trigger Action Routing
    document.getElementById("hero-search-btn").addEventListener("click", () => {
        const searchKeyword = document.getElementById("global-search-input").value.toLowerCase().trim();
        const locationSelected = document.getElementById("global-location-select").value;
        const budgetCeiling = document.getElementById("global-budget-select").value;

        let trackingDataset = pgListingsData.filter(item => {
            let statusKeywordFlag = !searchKeyword || item.name.toLowerCase().includes(searchKeyword);
            let statusLocationFlag = !locationSelected || item.location === locationSelected;
            let statusBudgetFlag = !budgetCeiling || item.price <= parseInt(budgetCeiling);
            return statusKeywordFlag && statusLocationFlag && statusBudgetFlag;
        });

        renderMarketplaceCards(trackingDataset);
        window.scrollTo({ top: document.getElementById("listings").offsetTop - 80, behavior: "smooth" });
    });
}

function executeFilteringPipelineCalculation() {
    const valSharing = document.getElementById("filter-sharing").value;
    const valType = document.getElementById("filter-type").value;
    const valAC = document.getElementById("filter-ac").value;
    const valSort = document.getElementById("filter-sort").value;

    let computedDataset = pgListingsData.filter(item => {
        let conditionSharing = !valSharing || item.sharing === valSharing;
        let conditionType = !valType || item.category === valType;
        let conditionAC = !valAC || item.ac === valAC;
        return conditionSharing && conditionType && conditionAC;
    });

    if (valSort === "low") computedDataset.sort((a, b) => a.price - b.price);
    else if (valSort === "high") computedDataset.sort((a, b) => b.price - a.price);

    renderMarketplaceCards(computedDataset);
}

/**
 * ==========================================================================
 * CONTROLLERS: STATE EXTRACTION & DYNAMIC FORMS ONBOARDING PIPELINES
 * ==========================================================================
 */
function setupOnboardFormHandlerPipeline() {
    const btnOpen = document.getElementById("open-onboard-form-btn");
    const btnClose = document.getElementById("close-onboard");
    const modalOnboard = document.getElementById("onboard-modal");
    const formOnboard = document.getElementById("onboard-pg-form");

    if(!btnOpen) return;
    btnOpen.addEventListener("click", () => modalOnboard.classList.add("active"));
    btnClose.addEventListener("click", () => modalOnboard.classList.remove("active"));

    formOnboard.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const fileUploadNode = document.getElementById("owner-input-file");
        let fallbackTargetImgUrl = "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80";

        if (fileUploadNode.files && fileUploadNode.files[0]) {
            fallbackTargetImgUrl = URL.createObjectURL(fileUploadNode.files[0]);
        }

        const pricingInputValue = parseInt(document.getElementById("owner-input-price").value);
        if (pricingInputValue < 5000 || pricingInputValue > 10500) {
            alert("Error Constraint: Startup platform architecture requires price index parameters to scale exclusively between ₹5,000 and ₹10,500 monthly.");
            return;
        }

        const generatedListingObject = {
            id: "PG-" + Math.floor(1000 + Math.random() * 9000),
            name: document.getElementById("owner-input-name").value.trim(),
            location: document.getElementById("owner-input-location").value,
            sharing: document.getElementById("owner-input-sharing").value,
            category: document.getElementById("owner-input-category").value,
            ac: document.getElementById("owner-input-ac").value,
            price: pricingInputValue,
            deposit: parseInt(document.getElementById("owner-input-deposit").value) || (pricingInputValue * 1.5),
            amenities: ["WiFi", "Food Curated System", "24/7 Power Security Ecosystem"],
            status: "Available",
            rating: 5.0,
            img: fallbackTargetImgUrl
        };

        // Real-time structural data reactivity update state processing arrays loops injections
        pgListingsData.unshift(generatedListingObject);
        renderMarketplaceCards(pgListingsData);
        synchronizeBookingDropdownFormControls();

        formOnboard.reset();
        modalOnboard.classList.remove("active");
        alert("Success: Dynamic Real-time Onboarding Matrix Injection Completed. Property Card is now live across runtime state instances.");
        window.scrollTo({ top: document.getElementById("listings").offsetTop - 80, behavior: "smooth" });
    });
}

/**
 * ==========================================================================
 * COMPUTATION ENGINE: SECURE RESERVATIONS REAL-TIME INVOICING CALCULATOR
 * ==========================================================================
 */
function setupReservationCalculationSystemEngine() {
    const selectPg = document.getElementById("book-pg-select");
    const selectSharing = document.getElementById("book-sharing-select");
    const inputDuration = document.getElementById("book-duration");
    const inputReservationForm = document.getElementById("reservation-form");

    function executeLiveCalculations() {
        if(!selectPg.value) return;
        const optionActiveSelected = selectPg.options[selectPg.selectedIndex];
        const nominalBaseRentVal = parseFloat(optionActiveSelected.getAttribute("data-price")) || 0;
        const nominalBaseDepositVal = parseFloat(optionActiveSelected.getAttribute("data-deposit")) || 0;

        const factorScalingModifier = parseFloat(selectSharing.options[selectSharing.selectedIndex].getAttribute("data-factor")) || 1;
        const monthsCount = parseInt(inputDuration.value) || 1;

        const dynamicAdjustedMonthlyRent = Math.round(nominalBaseRentVal * factorScalingModifier);
        const dynamicAggregateCalculatedDeposit = Math.round(nominalBaseDepositVal * (factorScalingModifier * 0.9));
        const statutoryMaintenanceLevy = 350;

        const totalEscrowPayableAmount = (dynamicAdjustedMonthlyRent * monthsCount) + dynamicAggregateCalculatedDeposit + statutoryMaintenanceLevy;

        // Populate visual UI ledger layout representation matrix nodes
        document.getElementById("sm-rent").textContent = `I-₹${dynamicAdjustedMonthlyRent} x ${monthsCount} mo`;
        document.getElementById("sm-deposit").textContent = `₹${dynamicAggregateCalculatedDeposit}`;
        document.getElementById("sm-total").textContent = `₹${totalEscrowPayableAmount}`;

        return { dynamicAdjustedMonthlyRent, dynamicAggregateCalculatedDeposit, totalEscrowPayableAmount, monthsCount };
    }

    if(selectPg) {
        selectPg.addEventListener("change", executeLiveCalculations);
        selectSharing.addEventListener("change", executeLiveCalculations);
        inputDuration.addEventListener("input", executeLiveCalculations);
    }

    inputReservationForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const financialCalculatedMetadata = executeLiveCalculations();
        const activeTargetSelectedPgName = selectPg.options[selectPg.selectedIndex].text.split("(")[0].trim();
        
        const runtimeGeneratedBookingID = "BK-" + Math.floor(1000 + Math.random() * 9000) + "-2026";
        
        // Cache data payload onto global framework variable reference tracking structures
        dynamicActiveBookingsRegistry = {
            id: runtimeGeneratedBookingID,
            name: document.getElementById("book-name").value.trim(),
            email: document.getElementById("book-email").value.trim(),
            phone: document.getElementById("book-phone").value,
            pgName: activeTargetSelectedPgName,
            roomType: selectSharing.value + " Sharing Arrangement",
            date: document.getElementById("book-date").value,
            duration: financialCalculatedMetadata.monthsCount,
            totalPaid: financialCalculatedMetadata.totalEscrowPayableAmount
        };

        // Fire gateway visibility trigger system pipelines mapping architectures
        document.getElementById("payment-booking-id").textContent = runtimeGeneratedBookingID;
        document.getElementById("payment-modal").classList.add("active");
    });
}

function routingReservationFlowTrigger(propertyID) {
    const selectPg = document.getElementById("book-pg-select");
    if (propertyID !== "auto-config" && selectPg) {
        selectPg.value = propertyID;
        // Dispatch synthetic change trigger event alert loops to compute financials tracking matrix
        selectPg.dispatchEvent(new Event('change'));
    }
    window.scrollTo({ top: document.getElementById("booking").offsetTop - 80, behavior: "smooth" });
}

/**
 * ==========================================================================
 * SECURE ESCROW SANDBOX PAYMENT SELECTIONS GATEWAY SIMULATOR
 * ==========================================================================
 */
function setupPaymentGatewayEscrowProtocol() {
    const tabButtons = document.querySelectorAll(".pay-method-btn");
    const viewsPanels = document.querySelectorAll(".payment-view");

    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            viewsPanels.forEach(v => v.classList.remove("active"));

            btn.classList.add("active");
            document.getElementById(btn.getAttribute("data-target")).classList.add("active");
        });
    });

    document.getElementById("execute-payment-btn").addEventListener("click", () => {
        document.getElementById("payment-modal").classList.remove("active");
        
        // Populate System Digital Receipt Template Structure Content Frame View
        const receiptContainerNode = document.getElementById("receipt-dynamic-content");
        receiptContainerNode.innerHTML = `
            <div class="receipt-row-item"><span>INVOICE CONTEXT ID:</span><strong>${dynamicActiveBookingsRegistry.id}</strong></div>
            <div class="receipt-row-item"><span>TENANT IDENTIFICATION:</span><strong>${dynamicActiveBookingsRegistry.name}</strong></div>
            <div class="receipt-row-item"><span>PHONE ANCHOR:</span><strong>${dynamicActiveBookingsRegistry.phone}</strong></div>
            <div class="receipt-row-item"><span>PROPERTY ASSIGNED:</span><strong>${dynamicActiveBookingsRegistry.pgName}</strong></div>
            <div class="receipt-row-item"><span>ROOM TYPE SET:</span><strong>${dynamicActiveBookingsRegistry.roomType}</strong></div>
            <div class="receipt-row-item"><span>CHECK-IN HORIZON:</span><strong>${dynamicActiveBookingsRegistry.date}</strong></div>
            <div class="receipt-row-item"><span>TENURE MATRIX SCALE:</span><strong>${dynamicActiveBookingsRegistry.duration} Months</strong></div>
            <hr style="margin:10px 0; border:none; border-top:1px dashed #ccc;">
            <div class="receipt-row-item" style="font-size:15px; font-weight:bold;"><span>TOTAL SETTLED CAPITAL:</span><strong>₹${dynamicActiveBookingsRegistry.totalPaid}</strong></div>
            <p style="font-size:10px; margin-top:12px; color:gray; text-align:center;">Escrow Gateway Validation Token Secured via pure client operations. Keep this receipt copy safe.</p>
        `;

        // Archive into systemic memory store for refund querying actions tracking indexes lookup workflows
        systemMockRefundsClaimsRegistry[dynamicActiveBookingsRegistry.id] = {
            id: dynamicActiveBookingsRegistry.id,
            name: dynamicActiveBookingsRegistry.name,
            amount: Math.round(dynamicActiveBookingsRegistry.totalPaid * 0.85), // processing systemic forfeiture metrics computation models
            status: "Approved & Escrow Settled"
        };

        document.getElementById("receipt-modal").classList.add("active");
        document.getElementById("reservation-form").reset();
    });

    document.getElementById("close-receipt-btn").addEventListener("click", () => {
        document.getElementById("receipt-modal").classList.remove("active");
    });
}

/**
 * ==========================================================================
 * MODULE: REFUNDS ESCROW TRACKING PLATFORM CONTROLLER MANAGEMENT
 * ==========================================================================
 */
function setupRefundManagementSystemEngine() {
    const formRefund = document.getElementById("refund-submission-form");
    formRefund.addEventListener("submit", (e) => {
        e.preventDefault();
        const inputId = document.getElementById("rf-id").value.trim();
        const inputName = document.getElementById("rf-name").value.trim();
        
        systemMockRefundsClaimsRegistry[inputId] = {
            id: inputId,
            name: inputName,
            amount: "Calculating Parameters Matrix Scale...",
            status: "Pending Investigation Processing Framework Validation"
        };

        alert("Refund Query Matrix Logged. Active Tracking context state loop initialized. Use tracking console tools panel below to query resolution index status.");
        formRefund.reset();
    });

    document.getElementById("execute-track-btn").addEventListener("click", () => {
        const queryTargetId = document.getElementById("track-refund-input").value.trim();
        const visualizerBlockNode = document.querySelector(".tracker-visualizer-node");
        const trackingTextConsoleMessageNode = document.getElementById("tracker-msg");

        if(!queryTargetId) { alert("Please provide a valid Booking tracking token string parameter."); return; }

        visualizerBlockNode.style.display = "block";
        const queryMatchPayloadObject = systemMockRefundsClaimsRegistry[queryTargetId];

        const s1 = document.getElementById("ts-1");
        const s2 = document.getElementById("ts-2");
        const s3 = document.getElementById("ts-3");

        // Reset step state vectors tracking classes
        s2.classList.remove("active"); s3.classList.remove("active");

        if (queryMatchPayloadObject) {
            s1.classList.add("active");
            if (queryMatchPayloadObject.status.includes("Processing")) {
                s2.classList.add("active");
                trackingTextConsoleMessageNode.innerHTML = `<strong>Context Token found:</strong> Status: <span class="text-gradient bold">${queryMatchPayloadObject.status}</span>. Financial valuation ledger target aggregate: ${queryMatchPayloadObject.amount}`;
            } else if (queryMatchPayloadObject.status.includes("Settled") || queryMatchPayloadObject.status.includes("Approved")) {
                s2.classList.add("active"); s3.classList.add("active");
                trackingTextConsoleMessageNode.innerHTML = `<strong>Disbursement Verified:</strong> Status: <span style="color:#10b981; font-weight:bold;">Capital Transmitted</span>. Settled value parameter matching standard limits payload.`;
            } else {
                trackingTextConsoleMessageNode.innerHTML = `<strong>Status Updated:</strong> Logs reveal: <em>${queryMatchPayloadObject.status}</em>`;
            }
        } else {
            s1.classList.remove("active");
            trackingTextConsoleMessageNode.innerHTML = `<span class="text-danger font-weight:bold;"><i class="fas fa-circle-xmark"></i> Token Context Target Missing. Ensure database parameter records match current inputs exactly.</span>`;
        }
    });
}

/**
 * ==========================================================================
 * CENTRAL POPUP ARCHITECTURES TRIGGER CONTROLLERS DIALOG ACTIONS WIREFRAMES
 * ==========================================================================
 */
// UI Static Actions Wireframes Binding Triggers
function triggerSystemViewDetails(propertyId) {
    const dataContextMatch = pgListingsData.find(item => item.id === propertyId);
    if(dataContextMatch) {
        alert(`Property Specs Profile Master: \n\nName: ${dataContextMatch.name} \nLocation Matrix: ${dataContextMatch.location} Hub, Bangalore \nBase Price Component: ₹${dataContextMatch.price}/mo \nAmenities Setup Index: ${dataContextMatch.amenities.join(', ')} \nSystem Status Metric: ${dataContextMatch.status}`);
    }
}

// Emergency SOS Trigger UI Logic Controls Wireframe Operations
const btnSos = document.getElementById("sos-btn");
const modalSos = document.getElementById("sos-modal");
const btnCloseSos = document.getElementById("close-sos");

if(btnSos) {
    btnSos.addEventListener("click", () => modalSos.classList.add("active"));
    btnCloseSos.addEventListener("click", () => modalSos.classList.remove("active"));
}

// Universal Global App Static Submissions Action Alerts Interceptors Framework Hooks Loop
const globalInterceptFormSelectors = ["contact-central-form", "newsletter-form"];
globalInterceptFormSelectors.forEach(formId => {
    const node = document.getElementById(formId);
    if(node) {
        node.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Platform Operation Notice: Form interaction payload transmitted successfully inside this UI processing container simulation workspace runtime state.");
            node.reset();
        });
    }
});