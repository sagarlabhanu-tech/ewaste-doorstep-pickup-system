/* ========================================================
   EcoRecycle — Doorstep E-Waste Pickup Booking & Recycling
   Client-side application logic (localStorage persistence)
   ======================================================== */

const DB = {
    pickups: 'eco_pickups',
    counter: 'eco_counter',
    theme: 'eco_theme'
};

const ICON_SVG = {
    smartphone: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>',
    laptop: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/></svg>',
    keyboard: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="12" x="2" y="6" rx="2"/><path d="M6 10h.01"/><path d="M10 10h.01"/><path d="M14 10h.01"/><path d="M18 10h.01"/><path d="M7 14h10"/></svg>',
    battery: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="16" height="10" x="2" y="7" rx="2"/><line x1="22" x2="22" y1="11" y2="13"/><line x1="6" x2="6" y1="11" y2="13"/><line x1="10" x2="10" y1="11" y2="13"/></svg>',
    cable: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>',
    monitor: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>',
    printer: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect width="12" height="8" x="6" y="14"/></svg>',
    headphones: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    inbox: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>'
};

const EWASTE_ITEMS = [
    { id: 'smartphone', name: 'Old Smartphones', group: 'compute', points: 50, icon: 'smartphone', toxins: 'Lead, Lithium, Cobalt', toxinKg: 0.15 },
    { id: 'laptop', name: 'Laptops & Tablets', group: 'compute', points: 120, icon: 'laptop', toxins: 'Mercury, Cadmium, Lead', toxinKg: 0.90 },
    { id: 'keyboard', name: 'Keyboards & Mice', group: 'peripherals', points: 30, icon: 'keyboard', toxins: 'PVC, Brominated Plastics', toxinKg: 0.30 },
    { id: 'powerbank', name: 'Power Banks & Batteries', group: 'power', points: 40, icon: 'battery', toxins: 'Lithium-Ion, Cobalt, Nickel', toxinKg: 0.25 },
    { id: 'cable', name: 'Cables & Chargers', group: 'power', points: 15, icon: 'cable', toxins: 'PVC Insulation, Lead Solder', toxinKg: 0.10 },
    { id: 'monitor', name: 'Monitors & Screens', group: 'peripherals', points: 150, icon: 'monitor', toxins: 'Lead Glass, Mercury Backlight', toxinKg: 1.80 },
    { id: 'printer', name: 'Printers & Scanners', group: 'peripherals', points: 100, icon: 'printer', toxins: 'Toner Carbon, Heavy Metals', toxinKg: 1.20 },
    { id: 'headphones', name: 'Earphones & Headphones', group: 'compute', points: 20, icon: 'headphones', toxins: 'Neodymium, PVC, Lithium', toxinKg: 0.08 }
];

const HAZARD_DATA = [
    {
        code: 'Pb',
        title: 'Lead in Circuit Solder & Display Glass',
        level: 'high',
        subtitle: 'Found in printed circuit boards, old CRT monitors, and laptop solder joints',
        bg: 'var(--danger-bg)',
        ink: 'var(--danger-ink)',
        paragraphs: [
            'Lead accounts for a major share of regulated heavy metals inside abandoned consumer electronics. Rainwater percolating through crushed landfill waste turns slightly acidic and dissolves lead out of circuit boards into underlying soil and groundwater aquifers.',
            'Chronic exposure from contaminated water damages kidney function, impairs neurological development in children, and accumulates slowly in bone tissue over decades.'
        ]
    },
    {
        code: 'Hg',
        title: 'Mercury in Flat-Panel Backlights & Switches',
        level: 'high',
        subtitle: 'Found in LCD backlights, fluorescent lamps, relays, and older laptop screens',
        bg: 'var(--status-scheduled-bg)',
        ink: 'var(--status-scheduled-ink)',
        paragraphs: [
            'Even trace amounts of elemental mercury vaporize when screens shatter inside garbage compactors or enter municipal incinerators. Once airborne, rainfall washes mercury into lakes and rivers where bacteria convert it to methylmercury.',
            'Methylmercury magnifies up the aquatic food chain and causes severe damage to the central nervous system, vision, and immune response.'
        ]
    },
    {
        code: 'Cd',
        title: 'Cadmium in Rechargeable Batteries & Resistors',
        level: 'high',
        subtitle: 'Found in Nickel-Cadmium battery packs, chip resistors, and legacy semiconductors',
        bg: 'var(--gold-bg)',
        ink: 'var(--gold-ink)',
        paragraphs: [
            'One neglected rechargeable Ni-Cd pack contains enough cadmium to contaminate hundreds of thousands of liters of water above safe drinking limits. Unlike organic matter, cadmium never biodegrades in landfill soil.',
            'Inhaled or ingested cadmium accumulates permanently in human kidneys and weakens skeletal bone density over time.'
        ]
    },
    {
        code: 'Li',
        title: 'Lithium-Ion Battery Fires & Thermal Runaway',
        level: 'high',
        subtitle: 'Found in smartphone cells, swollen power banks, and notebook battery packs',
        bg: 'var(--danger-bg)',
        ink: 'var(--danger-ink)',
        paragraphs: [
            'When loose lithium-ion batteries are tossed into mixed household bins, hydraulic garbage trucks can puncture thin separator films. That short-circuit triggers rapid thermal runaway, igniting severe chemical fires in collection trucks and transfer stations.',
            'Certified doorstep pickup teams pack lithium cells separately in insulated fire-retardant bins with taped terminals.'
        ]
    },
    {
        code: 'BFR',
        title: 'Brominated Flame Retardants (PBDEs)',
        level: 'moderate',
        subtitle: 'Added to keyboard housings, adapter casings, and desktop plastics',
        bg: 'var(--warn-bg)',
        ink: 'var(--warn-ink)',
        paragraphs: [
            'Manufacturers coat plastic device casings with brominated chemicals to slow ignition. In open dump sites or uncontrolled informal burning, BFRs release persistent dioxins and furans that bind to indoor dust and soil.',
            'Documented endocrine risks include thyroid hormone disruption and developmental delays.'
        ]
    },
    {
        code: 'PVC',
        title: 'PVC Cable Jackets & Copper Recovery Pollution',
        level: 'moderate',
        subtitle: 'Found in power cords, USB leads, charger sheaths, and HDMI cabling',
        bg: 'var(--status-scheduled-bg)',
        ink: 'var(--status-scheduled-ink)',
        paragraphs: [
            'Burning plastic cable jackets to strip internal copper emits hydrogen chloride gas and chlorinated dioxins into surrounding neighborhoods. Mechanical cold-granulation at certified e-waste recyclers separates pure copper cleanly without atmospheric emissions.'
        ]
    }
];

const REWARD_TIERS = [
    { name: 'Eco Starter', min: 0, max: 199, perk: 'Verified doorstep receipt and points tracking' },
    { name: 'Green Advocate', min: 200, max: 499, perk: 'Priority weekend collection windows' },
    { name: 'Planet Guardian', min: 500, max: 999, perk: 'Green voucher eligibility at partner stores' },
    { name: 'Zero-Waste Champion', min: 1000, max: Infinity, perk: 'Zero-landfill household impact certificate' }
];

function getRelativeISO(offsetDays) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function buildDefaultPickups() {
    return [
        {
            id: 'PKP-1001',
            customerName: 'Aarav Mehta',
            phone: '+91 98765 43210',
            email: 'aarav.mehta@example.com',
            address: '42B Green Park Avenue, Phagwara, Punjab 144411',
            pickupDate: getRelativeISO(-4),
            pickupSlot: '9:00 AM - 12:00 PM',
            notes: 'Old laptop and phone factory reset completed',
            items: { smartphone: 2, laptop: 1, cable: 3 },
            points: 265,
            status: 'picked',
            createdAt: new Date(Date.now() - 4 * 86400000).toISOString()
        },
        {
            id: 'PKP-1002',
            customerName: 'Priya Nair',
            phone: '+91 91234 56789',
            email: 'priya.nair@example.com',
            address: '15 Rosewood Enclave, Jalandhar Road, Punjab 144401',
            pickupDate: getRelativeISO(2),
            pickupSlot: '3:00 PM - 6:00 PM',
            notes: 'Two swollen power banks packed in cardboard',
            items: { powerbank: 2, keyboard: 1 },
            points: 110,
            status: 'scheduled',
            createdAt: new Date(Date.now() - 1 * 86400000).toISOString()
        },
        {
            id: 'PKP-1003',
            customerName: 'Kabir Verma',
            phone: '+91 99881 22334',
            email: '',
            address: 'Flat 304, Oakwood Heights, Model Town, Jalandhar 144003',
            pickupDate: getRelativeISO(4),
            pickupSlot: '12:00 PM - 3:00 PM',
            notes: 'Include two frayed laptop adapters',
            items: { cable: 2, headphones: 1 },
            points: 50,
            status: 'scheduled',
            createdAt: new Date().toISOString()
        }
    ];
}

// ==================== STORAGE HELPERS ====================

function loadData(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch {
        // Ignore storage quota errors in private browsing
    }
}

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatDate(isoStr) {
    if (!isoStr) return 'N/A';
    const d = new Date(`${isoStr}T00:00:00`);
    if (Number.isNaN(d.getTime())) return escapeHtml(isoStr);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ==================== APPLICATION STATE ====================

let pickups = loadData(DB.pickups, null);
if (!Array.isArray(pickups) || pickups.length === 0) {
    pickups = buildDefaultPickups();
    saveData(DB.pickups, pickups);
}

let idCounter = loadData(DB.counter, 1004);
let itemQuantities = {};
let activeCategoryFilter = 'all';
let modalConfirmAction = null;
let lastFocusedElement = null;

function generatePickupId() {
    const id = `PKP-${idCounter}`;
    idCounter += 1;
    saveData(DB.counter, idCounter);
    return id;
}

function computeTotals(itemsMap) {
    return Object.entries(itemsMap || {}).reduce(
        (acc, [itemId, qty]) => {
            const def = EWASTE_ITEMS.find(i => i.id === itemId);
            const safeQty = Number(qty) || 0;
            if (!def || safeQty <= 0) return acc;
            acc.points += def.points * safeQty;
            acc.toxins += def.toxinKg * safeQty;
            acc.count += safeQty;
            return acc;
        },
        { points: 0, toxins: 0, count: 0 }
    );
}

function getTotalPoints() {
    return pickups
        .filter(p => p.status !== 'cancelled')
        .reduce((sum, p) => sum + (Number(p.points) || 0), 0);
}

function getTotalItemsCount() {
    return pickups
        .filter(p => p.status !== 'cancelled')
        .reduce((sum, p) => {
            return sum + Object.values(p.items || {}).reduce((s, q) => s + (Number(q) || 0), 0);
        }, 0);
}

function getTotalToxinsKg() {
    return pickups
        .filter(p => p.status !== 'cancelled')
        .reduce((sum, p) => sum + computeTotals(p.items).toxins, 0);
}

function getCurrentTier(pts) {
    return REWARD_TIERS.find(t => pts >= t.min && pts <= t.max) || REWARD_TIERS[0];
}

// ==================== NAVIGATION & SIDEBAR ====================

const PAGE_TITLES = {
    dashboard: 'Dashboard',
    book: 'Book Doorstep Pickup',
    mypickups: 'My Pickups',
    rewards: 'Eco Rewards',
    learn: 'Hazard Guide'
};

function navigateTo(pageId) {
    if (!PAGE_TITLES[pageId]) return;

    document.querySelectorAll('.nav-btn').forEach(btn => {
        const isCurrent = btn.dataset.page === pageId;
        btn.classList.toggle('active', isCurrent);
        if (isCurrent) {
            btn.setAttribute('aria-current', 'page');
        } else {
            btn.removeAttribute('aria-current');
        }
    });

    document.querySelectorAll('.page').forEach(page => {
        page.classList.toggle('active', page.id === `page-${pageId}`);
    });

    document.getElementById('pageTitle').textContent = PAGE_TITLES[pageId];
    closeSidebar();

    if (pageId === 'dashboard') renderDashboard();
    if (pageId === 'book') renderBookPage();
    if (pageId === 'mypickups') renderMyPickups();
    if (pageId === 'rewards') renderRewards();
    if (pageId === 'learn') renderLearnPage();
}

function openSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarBackdrop').classList.add('show');
    document.getElementById('menuToggle').setAttribute('aria-expanded', 'true');
}

function closeSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('show');
    document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
}

// ==================== THEME ====================

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const toggle = document.getElementById('themeToggle');
    const label = document.getElementById('themeLabel');
    const isDark = theme === 'dark';
    toggle.setAttribute('aria-pressed', String(isDark));
    label.textContent = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
}

function initTheme() {
    const saved = localStorage.getItem(DB.theme) || 'light';
    applyTheme(saved);
    document.getElementById('themeToggle').addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        localStorage.setItem(DB.theme, next);
        applyTheme(next);
    });
}

// ==================== TOASTS (PAUSE ON HOVER) ====================

function showToast(type, title, message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const badge = document.createElement('span');
    badge.className = 'toast-badge';
    badge.setAttribute('aria-hidden', 'true');

    const content = document.createElement('div');
    content.className = 'toast-content';
    const strong = document.createElement('strong');
    strong.className = 'toast-title';
    strong.textContent = title;
    const msg = document.createElement('span');
    msg.className = 'toast-msg';
    msg.textContent = message;
    content.append(strong, msg);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'toast-close';
    closeBtn.setAttribute('aria-label', 'Dismiss notification');
    closeBtn.innerHTML = '&times;';

    toast.append(badge, content, closeBtn);
    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('show'));

    let remainingMs = 4000;
    let timerId = null;
    let startedAt = Date.now();

    const removeToast = () => {
        clearTimeout(timerId);
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 220);
    };

    const startTimer = () => {
        startedAt = Date.now();
        timerId = setTimeout(removeToast, remainingMs);
    };

    const pauseTimer = () => {
        clearTimeout(timerId);
        remainingMs = Math.max(400, remainingMs - (Date.now() - startedAt));
    };

    toast.addEventListener('mouseenter', pauseTimer);
    toast.addEventListener('mouseleave', startTimer);
    closeBtn.addEventListener('click', removeToast);
    startTimer();
}

// ==================== ACCESSIBLE MODALS ====================

function openOverlay(overlayId) {
    lastFocusedElement = document.activeElement;
    const overlay = document.getElementById(overlayId);
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden', 'false');
    const dialog = overlay.querySelector('.modal');
    if (dialog) dialog.focus();
}

function closeOverlay(overlayId) {
    const overlay = document.getElementById(overlayId);
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
    if (overlayId === 'modalOverlay') {
        modalConfirmAction = null;
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
        lastFocusedElement = null;
    }
}

function showModal(title, bodyHtml, onConfirm) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    modalConfirmAction = onConfirm;
    openOverlay('modalOverlay');
}

function showReceipt(pickup) {
    const totals = computeTotals(pickup.items);
    const itemsRows = Object.entries(pickup.items || {})
        .filter(([, q]) => q > 0)
        .map(([itemId, qty]) => {
            const def = EWASTE_ITEMS.find(i => i.id === itemId);
            if (!def) return '';
            const linePts = def.points * qty;
            return `<div class="receipt-line">
                <span>${escapeHtml(def.name)} &times; ${qty}</span>
                <span class="mono-num">+${linePts} pts</span>
            </div>`;
        })
        .join('');

    const statusText = pickup.status === 'picked'
        ? 'Picked Up'
        : pickup.status === 'cancelled'
            ? 'Cancelled'
            : 'Scheduled';

    document.getElementById('receiptBody').innerHTML = `
        <div class="receipt-summary">
            <div class="receipt-meta-grid">
                <div>
                    <span class="detail-label">Pickup Reference</span>
                    <span class="detail-value mono-num">${escapeHtml(pickup.id)}</span>
                </div>
                <div>
                    <span class="detail-label">Status</span>
                    <span class="detail-value">${escapeHtml(statusText)}</span>
                </div>
                <div>
                    <span class="detail-label">Customer</span>
                    <span class="detail-value">${escapeHtml(pickup.customerName)}</span>
                </div>
                <div>
                    <span class="detail-label">Contact</span>
                    <span class="detail-value mono-num">${escapeHtml(pickup.phone)}</span>
                </div>
                <div>
                    <span class="detail-label">Scheduled Date</span>
                    <span class="detail-value">${formatDate(pickup.pickupDate)}</span>
                </div>
                <div>
                    <span class="detail-label">Time Window</span>
                    <span class="detail-value">${escapeHtml(pickup.pickupSlot)}</span>
                </div>
            </div>
            <div>
                <span class="detail-label">Doorstep Address</span>
                <span class="detail-value">${escapeHtml(pickup.address)}</span>
            </div>
            <div class="receipt-items-box">
                ${itemsRows}
            </div>
            <div class="receipt-total-bar">
                <span>Total Eco-Reward Points (${totals.toxins.toFixed(2)} kg toxins diverted)</span>
                <span class="mono-num">${pickup.points} pts</span>
            </div>
        </div>
    `;
    openOverlay('receiptOverlay');
}

// ==================== DASHBOARD ====================

function updateTopBarPoints() {
    document.getElementById('topPointsBadge').textContent = getTotalPoints();
}

function renderDashboard() {
    const totalPts = getTotalPoints();
    const totalItems = getTotalItemsCount();
    const totalToxins = getTotalToxinsKg();
    const scheduledCount = pickups.filter(p => p.status === 'scheduled').length;
    const tier = getCurrentTier(totalPts);

    document.getElementById('dashTotalItems').textContent = totalItems;
    document.getElementById('dashScheduled').textContent = scheduledCount;
    document.getElementById('dashPoints').textContent = totalPts;
    document.getElementById('dashTierHint').textContent = `${tier.name} tier`;
    document.getElementById('dashToxinsKg').textContent = `${totalToxins.toFixed(1)} kg`;

    // Proportional hazardous diversion breakdown
    document.getElementById('impLead').textContent = `${(totalToxins * 0.48).toFixed(1)} kg Lead Diverted`;
    document.getElementById('impLithium').textContent = `${(totalToxins * 0.34).toFixed(1)} kg Battery Cells`;
    document.getElementById('impCadmium').textContent = `${(totalToxins * 0.18).toFixed(1)} kg Cadmium & Mercury`;
    document.getElementById('impCopper').textContent = `${(totalItems * 0.16).toFixed(1)} kg Metals Recovered`;

    updateTopBarPoints();
    renderDashUpcoming();
    renderDashBreakdown();
}

function renderDashUpcoming() {
    const container = document.getElementById('dashUpcomingList');
    const upcoming = pickups
        .filter(p => p.status === 'scheduled')
        .sort((a, b) => a.pickupDate.localeCompare(b.pickupDate));

    if (upcoming.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-head">
                    <span class="empty-state-icon" aria-hidden="true">${ICON_SVG.inbox}</span>
                    <div>
                        <h2>No upcoming pickups</h2>
                        <p>Schedule a doorstep collection to recycle unused devices.</p>
                    </div>
                </div>
                <button type="button" class="btn btn-primary btn-sm" data-goto="book">Book Pickup</button>
            </div>
        `;
        return;
    }

    container.innerHTML = `<div class="upcoming-list">${upcoming.slice(0, 4).map(p => {
        const count = Object.values(p.items || {}).reduce((s, q) => s + q, 0);
        return `
            <div class="upcoming-item">
                <div class="upcoming-left">
                    <span class="upcoming-id">${escapeHtml(p.id)}</span>
                    <div class="upcoming-meta">
                        <strong>${escapeHtml(p.customerName)} (${count} items)</strong>
                        <span>${formatDate(p.pickupDate)} &middot; ${escapeHtml(p.pickupSlot)}</span>
                    </div>
                </div>
                <span class="upcoming-pts">+${p.points} pts</span>
            </div>
        `;
    }).join('')}</div>`;
}

function renderDashBreakdown() {
    const container = document.getElementById('dashCategoryBreakdown');
    const counts = {};
    pickups
        .filter(p => p.status !== 'cancelled')
        .forEach(p => {
            Object.entries(p.items || {}).forEach(([id, q]) => {
                counts[id] = (counts[id] || 0) + (Number(q) || 0);
            });
        });

    const entries = EWASTE_ITEMS
        .map(item => ({ name: item.name, qty: counts[item.id] || 0 }))
        .filter(e => e.qty > 0)
        .sort((a, b) => b.qty - a.qty);

    if (entries.length === 0) {
        container.innerHTML = '<p class="summary-subtext">Recycle gadgets in any category to view your breakdown here.</p>';
        return;
    }

    const maxQty = Math.max(...entries.map(e => e.qty), 1);
    container.innerHTML = `<div class="breakdown-list">${entries.slice(0, 6).map(e => {
        const widthPct = Math.round((e.qty / maxQty) * 100);
        return `
            <div>
                <div class="breakdown-item-head">
                    <span>${escapeHtml(e.name)}</span>
                    <strong>${e.qty} ${e.qty === 1 ? 'unit' : 'units'}</strong>
                </div>
                <div class="breakdown-track">
                    <div class="breakdown-fill" style="width: ${widthPct}%"></div>
                </div>
            </div>
        `;
    }).join('')}</div>`;
}

// ==================== BOOK PICKUP ====================

function renderBookPage() {
    const dateInput = document.getElementById('pickupDate');
    const todayStr = getRelativeISO(0);
    dateInput.min = todayStr;
    if (!dateInput.value) {
        dateInput.value = getRelativeISO(1);
    }
    renderItemSelector();
    updatePointsPreview();
}

function renderItemSelector() {
    const grid = document.getElementById('itemSelectorGrid');
    const filtered = activeCategoryFilter === 'all'
        ? EWASTE_ITEMS
        : EWASTE_ITEMS.filter(i => i.group === activeCategoryFilter);

    grid.innerHTML = filtered.map(item => {
        const qty = itemQuantities[item.id] || 0;
        const selectedClass = qty > 0 ? 'selected' : '';
        return `
            <div class="item-row ${selectedClass}" data-item-id="${item.id}">
                <div class="item-info">
                    <span class="item-icon">${ICON_SVG[item.icon]}</span>
                    <div class="item-details">
                        <h3>${escapeHtml(item.name)}</h3>
                        <div class="item-meta">
                            <span class="item-pts-tag">+${item.points} pts/unit</span>
                            <span>Toxins: ${escapeHtml(item.toxins)}</span>
                        </div>
                    </div>
                </div>
                <div class="qty-controls">
                    <button type="button" class="qty-btn" data-qty-action="dec" data-item="${item.id}" aria-label="Decrease ${escapeHtml(item.name)} quantity">-</button>
                    <input type="number" class="qty-input" min="0" max="99" value="${qty}" data-qty-input="${item.id}" aria-label="${escapeHtml(item.name)} quantity">
                    <button type="button" class="qty-btn" data-qty-action="inc" data-item="${item.id}" aria-label="Increase ${escapeHtml(item.name)} quantity">+</button>
                </div>
            </div>
        `;
    }).join('');
}

function setItemQuantity(itemId, value) {
    const clean = Math.max(0, Math.min(99, parseInt(value, 10) || 0));
    if (clean === 0) {
        delete itemQuantities[itemId];
    } else {
        itemQuantities[itemId] = clean;
    }
    document.getElementById('errItems').textContent = '';
    renderItemSelector();
    updatePointsPreview();
}

function updatePointsPreview() {
    const totals = computeTotals(itemQuantities);
    document.getElementById('previewPoints').textContent = `${totals.points} Points`;
    document.getElementById('previewMeta').textContent =
        `${totals.count} ${totals.count === 1 ? 'item' : 'items'} selected (${totals.toxins.toFixed(2)} kg hazardous e-waste)`;
}

function clearFieldError(inputId, errorId) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errorId);
    if (input) {
        input.classList.remove('error');
        input.removeAttribute('aria-invalid');
    }
    if (err) err.textContent = '';
}

function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errorId);
    if (input) {
        input.classList.add('error');
        input.setAttribute('aria-invalid', 'true');
    }
    if (err) err.textContent = message;
    return input;
}

function submitPickup(e) {
    e.preventDefault();

    const fieldPairs = [
        ['customerName', 'errName'],
        ['customerPhone', 'errPhone'],
        ['customerEmail', 'errEmail'],
        ['pickupAddress', 'errAddress'],
        ['pickupDate', 'errDate'],
        ['pickupSlot', 'errSlot']
    ];
    fieldPairs.forEach(([id, errId]) => clearFieldError(id, errId));
    document.getElementById('errItems').textContent = '';

    const totals = computeTotals(itemQuantities);
    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const email = document.getElementById('customerEmail').value.trim();
    const address = document.getElementById('pickupAddress').value.trim();
    const pickupDate = document.getElementById('pickupDate').value;
    const pickupSlot = document.getElementById('pickupSlot').value;
    const notes = document.getElementById('pickupNotes').value.trim();

    let firstInvalidEl = null;

    if (totals.count === 0) {
        document.getElementById('errItems').textContent = 'Select at least one e-waste item category to schedule pickup.';
        showToast('error', 'No Items Selected', 'Add at least one device category before submitting.');
        return;
    }

    if (name.length < 2) {
        firstInvalidEl = firstInvalidEl || setFieldError('customerName', 'errName', 'Enter a valid customer name (at least 2 characters).');
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
        firstInvalidEl = firstInvalidEl || setFieldError('customerPhone', 'errPhone', 'Enter a valid 10-digit contact number.');
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        firstInvalidEl = firstInvalidEl || setFieldError('customerEmail', 'errEmail', 'Enter a valid email address or leave blank.');
    }

    if (address.length < 8) {
        firstInvalidEl = firstInvalidEl || setFieldError('pickupAddress', 'errAddress', 'Enter a complete doorstep address for pickup.');
    }

    const todayStr = getRelativeISO(0);
    if (!pickupDate || pickupDate < todayStr) {
        firstInvalidEl = firstInvalidEl || setFieldError('pickupDate', 'errDate', 'Select today or a future preferred pickup date.');
    }

    if (!pickupSlot) {
        firstInvalidEl = firstInvalidEl || setFieldError('pickupSlot', 'errSlot', 'Choose a preferred collection time window.');
    }

    if (firstInvalidEl) {
        firstInvalidEl.focus();
        showToast('error', 'Check Form Details', 'Please fix the highlighted fields.');
        return;
    }

    const newPickup = {
        id: generatePickupId(),
        customerName: name,
        phone,
        email,
        address,
        pickupDate,
        pickupSlot,
        notes,
        items: { ...itemQuantities },
        points: totals.points,
        status: 'scheduled',
        createdAt: new Date().toISOString()
    };

    pickups.unshift(newPickup);
    saveData(DB.pickups, pickups);

    document.getElementById('pickupForm').reset();
    itemQuantities = {};
    renderBookPage();
    updateTopBarPoints();

    showToast('success', 'Pickup Scheduled', `Reference ${newPickup.id} confirmed for ${totals.points} eco-reward points.`);
    showReceipt(newPickup);
}

// ==================== MY PICKUPS ====================

function renderMyPickups() {
    const listEl = document.getElementById('pickupsList');
    const query = document.getElementById('pickupSearch').value.trim().toLowerCase();
    const statusFilter = document.getElementById('pickupStatusFilter').value;

    const filtered = pickups.filter(p => {
        if (statusFilter !== 'all' && p.status !== statusFilter) return false;
        if (!query) return true;
        const itemNames = Object.keys(p.items || {})
            .map(id => EWASTE_ITEMS.find(i => i.id === id)?.name || '')
            .join(' ');
        const haystack = `${p.id} ${p.customerName} ${p.address} ${p.phone} ${itemNames}`.toLowerCase();
        return haystack.includes(query);
    });

    if (filtered.length === 0) {
        const hasFilters = Boolean(query) || statusFilter !== 'all';
        listEl.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-head">
                    <span class="empty-state-icon" aria-hidden="true">${ICON_SVG.inbox}</span>
                    <div>
                        <h2>No matching pickups found</h2>
                        <p>${hasFilters ? 'Try clearing the search term or status filter.' : 'Schedule a doorstep collection to start tracking pickups.'}</p>
                    </div>
                </div>
                ${hasFilters
                    ? '<button type="button" class="btn btn-secondary btn-sm" id="clearPickupFiltersBtn">Clear Filters</button>'
                    : '<button type="button" class="btn btn-primary btn-sm" data-goto="book">Book Pickup</button>'}
            </div>
        `;
        return;
    }

    listEl.innerHTML = filtered.map(p => {
        const statusText = p.status === 'picked' ? 'Picked Up' : p.status === 'cancelled' ? 'Cancelled' : 'Scheduled';
        const tagsHtml = Object.entries(p.items || {})
            .filter(([, q]) => q > 0)
            .map(([id, qty]) => {
                const def = EWASTE_ITEMS.find(i => i.id === id);
                if (!def) return '';
                return `<span class="pickup-item-tag">${ICON_SVG[def.icon]} ${escapeHtml(def.name)} &times; ${qty}</span>`;
            })
            .join('');

        return `
            <article class="pickup-card">
                <div class="pickup-card-top">
                    <div>
                        <span class="pickup-card-id">${escapeHtml(p.id)}</span>
                        <h2>${escapeHtml(p.customerName)}</h2>
                    </div>
                    <span class="status-badge ${escapeHtml(p.status)}">${statusText}</span>
                </div>
                <div class="pickup-items-tags">${tagsHtml}</div>
                <div class="pickup-card-details">
                    <div>
                        <span class="detail-label">Pickup Date</span>
                        <span class="detail-value">${formatDate(p.pickupDate)}</span>
                    </div>
                    <div>
                        <span class="detail-label">Time Window</span>
                        <span class="detail-value">${escapeHtml(p.pickupSlot)}</span>
                    </div>
                    <div>
                        <span class="detail-label">Doorstep Address</span>
                        <span class="detail-value">${escapeHtml(p.address)}</span>
                    </div>
                    <div>
                        <span class="detail-label">Contact</span>
                        <span class="detail-value mono-num">${escapeHtml(p.phone)}</span>
                    </div>
                </div>
                <div class="pickup-card-footer">
                    <span class="pickup-points">+${p.points} eco points</span>
                    <div class="action-btns">
                        <button type="button" class="btn btn-secondary btn-xs" data-pickup-action="receipt" data-pickup-id="${escapeHtml(p.id)}">View Receipt</button>
                        ${p.status === 'scheduled' ? `
                            <button type="button" class="btn btn-primary btn-xs" data-pickup-action="pick" data-pickup-id="${escapeHtml(p.id)}">Mark Picked Up</button>
                            <button type="button" class="btn btn-danger btn-xs" data-pickup-action="cancel" data-pickup-id="${escapeHtml(p.id)}">Cancel</button>
                        ` : ''}
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function markPicked(pickupId) {
    const pickup = pickups.find(p => p.id === pickupId);
    if (!pickup) return;
    showModal(
        'Confirm Doorstep Collection',
        `<p>Confirm that items for pickup <strong>${escapeHtml(pickupId)}</strong> have been collected?</p>`,
        () => {
            pickup.status = 'picked';
            saveData(DB.pickups, pickups);
            renderMyPickups();
            updateTopBarPoints();
            showToast('success', 'Pickup Marked Completed', `${pickup.points} points finalized for ${pickupId}.`);
        }
    );
}

function cancelPickup(pickupId) {
    const pickup = pickups.find(p => p.id === pickupId);
    if (!pickup) return;
    showModal(
        'Cancel Pickup Request',
        `<p>Cancel doorstep pickup <strong>${escapeHtml(pickupId)}</strong>? Estimated reward points for this request will be deducted.</p>`,
        () => {
            pickup.status = 'cancelled';
            saveData(DB.pickups, pickups);
            renderMyPickups();
            updateTopBarPoints();
            showToast('info', 'Pickup Cancelled', `Pickup ${pickupId} has been cancelled.`);
        }
    );
}

// ==================== ECO REWARDS ====================

function renderRewards() {
    const totalPts = getTotalPoints();
    const tier = getCurrentTier(totalPts);
    const circumference = 2 * Math.PI * 52;
    const cap = tier.max === Infinity ? Math.max(totalPts, 1000) : tier.max + 1;
    const progress = Math.min(totalPts / cap, 1);

    document.getElementById('rewardsPtsDisplay').textContent = totalPts;
    document.getElementById('rewardsTierLabel').textContent = tier.name;

    const nextTier = REWARD_TIERS.find(t => t.min > totalPts);
    document.getElementById('rewardsNextTierNote').textContent = nextTier
        ? `${nextTier.min - totalPts} points remaining to reach ${nextTier.name} (${nextTier.perk}).`
        : 'Highest household tier earned. Keep recycling to prevent toxic landfill buildup.';

    requestAnimationFrame(() => {
        document.getElementById('rewardRingFill').style.strokeDashoffset = (circumference * (1 - progress)).toFixed(2);
    });

    document.getElementById('pointsTable').innerHTML = EWASTE_ITEMS.map(item => `
        <div class="points-table-row">
            <span class="pt-icon">${ICON_SVG[item.icon]}</span>
            <div>
                <div class="pt-name">${escapeHtml(item.name)}</div>
                <div class="pt-toxin">Contains: ${escapeHtml(item.toxins)}</div>
            </div>
            <span class="pt-weight">${item.toxinKg.toFixed(2)} kg toxin/unit</span>
            <span class="pt-points">+${item.points} pts</span>
        </div>
    `).join('');

    document.getElementById('tiersGrid').innerHTML = REWARD_TIERS.map(t => {
        const isActive = totalPts >= t.min && totalPts <= t.max;
        const rangeLabel = t.max === Infinity ? `${t.min}+ pts` : `${t.min} - ${t.max} pts`;
        return `
            <div class="tier-card ${isActive ? 'active' : ''}">
                <div class="tier-card-top">
                    <span class="tier-name">${escapeHtml(t.name)}</span>
                    <span class="tier-range">${rangeLabel}</span>
                </div>
                <p class="tier-perk">${escapeHtml(t.perk)}</p>
            </div>
        `;
    }).join('');

    const history = pickups
        .filter(p => p.status !== 'cancelled')
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const historyEl = document.getElementById('rewardsHistory');
    if (history.length === 0) {
        historyEl.innerHTML = '<p class="summary-subtext">No active reward entries yet. Book a pickup to earn points.</p>';
        return;
    }

    historyEl.innerHTML = `<div class="reward-history-list">${history.map(p => {
        const itemCount = Object.values(p.items || {}).reduce((s, q) => s + q, 0);
        const statusText = p.status === 'picked' ? 'Picked Up' : 'Scheduled';
        return `
            <div class="reward-history-item">
                <div class="rh-details">
                    <strong>${escapeHtml(p.id)} &middot; ${itemCount} items</strong>
                    <span>${formatDate(p.pickupDate)} &middot; ${statusText}</span>
                </div>
                <span class="rh-points">+${p.points} pts</span>
            </div>
        `;
    }).join('')}</div>`;
}

// ==================== HAZARD GUIDE PAGE ====================

function renderLearnPage() {
    const accordionEl = document.getElementById('hazardAccordion');
    accordionEl.innerHTML = HAZARD_DATA.map((h, idx) => {
        const expanded = idx === 0;
        const riskText = h.level === 'high' ? 'High Risk' : 'Moderate Risk';
        return `
            <div class="accordion-item ${expanded ? 'active' : ''}" data-acc-item="${idx}">
                <h3 class="accordion-heading">
                    <button type="button"
                        class="accordion-trigger"
                        aria-expanded="${expanded}"
                        aria-controls="hazard-panel-${idx}"
                        data-acc-idx="${idx}">
                        <span class="accordion-left">
                            <span class="hazard-code" style="background:${h.bg};color:${h.ink};">${escapeHtml(h.code)}</span>
                            <span>
                                <span class="hazard-title-row">
                                    <span>${escapeHtml(h.title)}</span>
                                    <span class="hazard-level hazard-${h.level}">${riskText}</span>
                                </span>
                                <span class="hazard-subtitle">${escapeHtml(h.subtitle)}</span>
                            </span>
                        </span>
                        <span class="accordion-chevron">${ICON_SVG.chevronDown}</span>
                    </button>
                </h3>
                <div class="accordion-panel" id="hazard-panel-${idx}" role="region">
                    <div class="accordion-panel-inner">
                        <div class="accordion-body">
                            ${h.paragraphs.map(para => `<p>${escapeHtml(para)}</p>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    document.getElementById('recycleGrid').innerHTML = EWASTE_ITEMS.map(item => `
        <div class="recycle-item">
            <span class="recycle-item-icon">${ICON_SVG[item.icon]}</span>
            <span>${escapeHtml(item.name)}</span>
        </div>
    `).join('');
}

function toggleAccordion(idx) {
    document.querySelectorAll('.accordion-item').forEach((item, i) => {
        const isTarget = i === idx;
        const shouldOpen = isTarget ? !item.classList.contains('active') : false;
        item.classList.toggle('active', shouldOpen);
        const btn = item.querySelector('.accordion-trigger');
        if (btn) btn.setAttribute('aria-expanded', String(shouldOpen));
    });
}

// ==================== EVENT WIRING ====================

document.addEventListener('DOMContentLoaded', () => {
    initTheme();

    // Navigation & shortcuts
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => navigateTo(btn.dataset.page));
    });

    document.querySelector('.logo').addEventListener('click', e => {
        e.preventDefault();
        navigateTo('dashboard');
    });

    document.getElementById('topRewardChip').addEventListener('click', () => navigateTo('rewards'));
    document.getElementById('quickBookTopBtn').addEventListener('click', () => navigateTo('book'));

    document.addEventListener('click', e => {
        const gotoTrigger = e.target.closest('[data-goto]');
        if (gotoTrigger) {
            navigateTo(gotoTrigger.dataset.goto);
            return;
        }

        const catPill = e.target.closest('#itemCategoryFilter .filter-pill');
        if (catPill) {
            activeCategoryFilter = catPill.dataset.cat;
            document.querySelectorAll('#itemCategoryFilter .filter-pill').forEach(p => {
                p.classList.toggle('active', p === catPill);
            });
            renderItemSelector();
            return;
        }

        const qtyBtn = e.target.closest('[data-qty-action]');
        if (qtyBtn) {
            const id = qtyBtn.dataset.item;
            const cur = itemQuantities[id] || 0;
            setItemQuantity(id, qtyBtn.dataset.qtyAction === 'inc' ? cur + 1 : cur - 1);
            return;
        }

        const pickupActionBtn = e.target.closest('[data-pickup-action]');
        if (pickupActionBtn) {
            const action = pickupActionBtn.dataset.pickupAction;
            const id = pickupActionBtn.dataset.pickupId;
            if (action === 'receipt') {
                const target = pickups.find(p => p.id === id);
                if (target) showReceipt(target);
            } else if (action === 'pick') {
                markPicked(id);
            } else if (action === 'cancel') {
                cancelPickup(id);
            }
            return;
        }

        if (e.target.id === 'clearPickupFiltersBtn') {
            document.getElementById('pickupSearch').value = '';
            document.getElementById('pickupStatusFilter').value = 'all';
            renderMyPickups();
            return;
        }

        const accBtn = e.target.closest('.accordion-trigger');
        if (accBtn) {
            toggleAccordion(parseInt(accBtn.dataset.accIdx, 10));
        }
    });

    document.getElementById('itemSelectorGrid').addEventListener('input', e => {
        const input = e.target.closest('[data-qty-input]');
        if (!input) return;
        const id = input.dataset.qtyInput;
        const parsed = Math.max(0, Math.min(99, parseInt(input.value, 10) || 0));
        if (parsed === 0) {
            delete itemQuantities[id];
        } else {
            itemQuantities[id] = parsed;
        }
        const row = input.closest('.item-row');
        if (row) row.classList.toggle('selected', parsed > 0);
        document.getElementById('errItems').textContent = '';
        updatePointsPreview();
    });

    document.getElementById('itemSelectorGrid').addEventListener('change', e => {
        const input = e.target.closest('[data-qty-input]');
        if (input) setItemQuantity(input.dataset.qtyInput, input.value);
    });

    document.getElementById('clearItemsBtn').addEventListener('click', () => {
        itemQuantities = {};
        renderItemSelector();
        updatePointsPreview();
        showToast('info', 'Quantities Cleared', 'All gadget counts reset to zero.');
    });

    // Clear field validation live on user edit
    [
        ['customerName', 'errName'],
        ['customerPhone', 'errPhone'],
        ['customerEmail', 'errEmail'],
        ['pickupAddress', 'errAddress'],
        ['pickupDate', 'errDate'],
        ['pickupSlot', 'errSlot']
    ].forEach(([fieldId, errId]) => {
        const el = document.getElementById(fieldId);
        const evt = el.tagName === 'SELECT' || el.type === 'date' ? 'change' : 'input';
        el.addEventListener(evt, () => clearFieldError(fieldId, errId));
    });

    document.getElementById('pickupForm').addEventListener('submit', submitPickup);
    document.getElementById('pickupForm').addEventListener('reset', () => {
        setTimeout(() => {
            document.querySelectorAll('.error-msg').forEach(el => { el.textContent = ''; });
            document.querySelectorAll('.error').forEach(el => {
                el.classList.remove('error');
                el.removeAttribute('aria-invalid');
            });
            itemQuantities = {};
            renderBookPage();
        }, 0);
    });

    // My Pickups controls
    document.getElementById('pickupSearch').addEventListener('input', renderMyPickups);
    document.getElementById('pickupStatusFilter').addEventListener('change', renderMyPickups);
    document.getElementById('resetDemoBtn').addEventListener('click', () => {
        showModal(
            'Restore Sample Pickups',
            '<p>Restore the default household pickup records while keeping current preferences?</p>',
            () => {
                pickups = buildDefaultPickups();
                saveData(DB.pickups, pickups);
                renderMyPickups();
                updateTopBarPoints();
                showToast('info', 'Sample Pickups Restored', 'Default collection entries have been reloaded.');
            }
        );
    });

    // Sidebar mobile controls
    document.getElementById('menuToggle').addEventListener('click', openSidebar);
    document.getElementById('sidebarClose').addEventListener('click', closeSidebar);
    document.getElementById('sidebarBackdrop').addEventListener('click', closeSidebar);

    // Modals & Escape dismissal
    document.getElementById('modalClose').addEventListener('click', () => closeOverlay('modalOverlay'));
    document.getElementById('modalCancel').addEventListener('click', () => closeOverlay('modalOverlay'));
    document.getElementById('modalConfirm').addEventListener('click', () => {
        const fn = modalConfirmAction;
        closeOverlay('modalOverlay');
        if (fn) fn();
    });

    document.getElementById('receiptClose').addEventListener('click', () => closeOverlay('receiptOverlay'));
    document.getElementById('receiptDoneBtn').addEventListener('click', () => closeOverlay('receiptOverlay'));
    document.getElementById('printReceiptBtn').addEventListener('click', () => window.print());

    ['modalOverlay', 'receiptOverlay'].forEach(id => {
        document.getElementById(id).addEventListener('click', e => {
            if (e.target.id === id) closeOverlay(id);
        });
    });

    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        if (document.getElementById('receiptOverlay').classList.contains('show')) {
            closeOverlay('receiptOverlay');
        } else if (document.getElementById('modalOverlay').classList.contains('show')) {
            closeOverlay('modalOverlay');
        } else if (document.getElementById('sidebar').classList.contains('open')) {
            closeSidebar();
        }
    });

    // Initial render
    renderDashboard();
    renderBookPage();
    renderLearnPage();
});
