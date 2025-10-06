// Facilities data structure
const facilities = [
    {
        id: 'pools',
        title: 'Swimming Pools',
        description: 'Relax and cool off in our well-maintained swimming pools for all ages.',
        icon: `<svg width="32" height="32" fill="none" viewBox="0 0 32 32">
            <ellipse cx="16" cy="20" rx="10" ry="4" fill="#2f7a4d" opacity=".2"/>
            <ellipse cx="16" cy="12" rx="10" ry="4" stroke="#2f7a4d" stroke-width="2"/>
            <path d="M6 12v8c0 2.21 4.48 4 10 4s10-1.79 10-4v-8" stroke="#2f7a4d" stroke-width="2"/>
        </svg>`
    },
    {
        id: 'playground',
        title: 'Kids\' Playground',
        description: 'Safe and fun playground area for children.',
        icon: `<svg width="32" height="32" fill="none" viewBox="0 0 32 32">
            <rect x="8" y="16" width="16" height="8" rx="4" fill="#f3c26b"/>
            <circle cx="16" cy="12" r="4" fill="#2f7a4d"/>
            <rect x="14" y="24" width="4" height="4" rx="2" fill="#2f7a4d"/>
        </svg>`
    },
    {
        id: 'waterfall',
        title: 'Waterfall & Hiking',
        description: 'Explore our spectacular waterfall and scenic hiking trails.',
        icon: `<svg width="32" height="32" fill="none" viewBox="0 0 32 32">
            <path d="M8 28c0-2 2-2 2-4s-2-2-2-4 2-2 2-4-2-2-2-4" stroke="#2f7a4d" stroke-width="2"/>
            <path d="M24 28c0-2-2-2-2-4s2-2 2-4-2-2-2-4 2-2 2-4" stroke="#2f7a4d" stroke-width="2"/>
            <rect x="6" y="6" width="20" height="20" rx="10" stroke="#2f7a4d" stroke-width="2"/>
        </svg>`
    },
    {
        id: 'restaurant',
        title: 'Restaurant & Bar',
        description: 'Enjoy meals and refreshments at our on-site restaurant.',
        icon: `<svg width="32" height="32" fill="none" viewBox="0 0 32 32">
            <rect x="8" y="12" width="16" height="12" rx="4" fill="#f3c26b"/>
            <circle cx="16" cy="18" r="4" fill="#2f7a4d"/>
            <rect x="14" y="8" width="4" height="4" rx="2" fill="#2f7a4d"/>
        </svg>`
    },
    {
        id: 'minigolf',
        title: 'Mini Golf',
        description: 'Fun mini golf course for all ages.',
        icon: `<svg width="32" height="32" fill="none" viewBox="0 0 32 32">
            <rect x="8" y="20" width="16" height="4" rx="2" fill="#2f7a4d"/>
            <circle cx="16" cy="16" r="4" fill="#f3c26b"/>
            <rect x="14" y="8" width="4" height="8" rx="2" fill="#2f7a4d"/>
        </svg>`
    },
    {
        id: 'conference',
        title: 'Conference Center',
        description: 'Modern facilities for business meetings and events.',
        icon: `<svg width="32" height="32" fill="none" viewBox="0 0 32 32">
            <rect x="6" y="10" width="20" height="12" rx="2" fill="#2f7a4d"/>
            <rect x="10" y="14" width="12" height="4" rx="1" fill="#f3c26b"/>
        </svg>`
    }
    // Add more facilities as needed
];

// Function to initialize the facilities grid
function initializeFacilities() {
    const container = document.querySelector('.facilities-grid');
    if (!container) return;

    facilities.forEach(facility => {
        const card = document.createElement('article');
        card.className = 'facility-card';
        card.innerHTML = `
            <div class="facility-icon">${facility.icon}</div>
            <h4>${facility.title}</h4>
            <p>${facility.description}</p>
        `;
        container.appendChild(card);
    });
}
