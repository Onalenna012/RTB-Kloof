// Facility data
const facilities = [
    {
        id: 'waterfall',
        title: 'Waterfall & Hiking',
        description: 'Explore our spectacular waterfall and scenic hiking trails in the Magaliesberg mountains.',
        icon: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <path d="M16 56c0-4 4-4 4-8s-4-4-4-8 4-4 4-8-4-4-4-8" stroke="#22c55e" stroke-width="3"/>
            <path d="M48 56c0-4-4-4-4-8s4-4 4-8-4-4-4-8 4-4 4-8" stroke="#22c55e" stroke-width="3"/>
            <rect x="12" y="12" width="40" height="40" rx="20" stroke="#22c55e" stroke-width="3"/>
        </svg>`,
        details: {
            image: 'assets/images/waterfall.jpg',
            fullDescription: `Experience the natural beauty of our resort's centerpiece waterfall and hiking trails. Set against the stunning backdrop of the Magaliesberg mountains, our trails offer various difficulty levels suitable for both casual walkers and experienced hikers.
            
            The main waterfall trail takes approximately 30-45 minutes to complete and rewards you with breathtaking views and excellent photography opportunities. The trail is well-maintained and includes resting points along the way.`,
            features: [
                'Multiple hiking trails',
                'Scenic viewpoints',
                'Bird watching spots',
                'Rest areas',
                'Trail markers',
                'Safety guidelines posted'
            ],
            hours: '6:00 - 18:00 daily',
            notes: 'Proper hiking shoes recommended. Please carry water and follow trail safety guidelines.'
        }
    },
    {
        id: 'pools',
        title: 'Swimming Pools',
        description: 'Enjoy our refreshing swimming pools, including a dedicated kids\' pool with fun features.',
        icon: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <ellipse cx="32" cy="40" rx="20" ry="8" fill="#22c55e" opacity=".2"/>
            <ellipse cx="32" cy="24" rx="20" ry="8" stroke="#22c55e" stroke-width="3"/>
            <path d="M12 24v16c0 4.42 8.96 8 20 8s20-3.58 20-8V24" stroke="#22c55e" stroke-width="3"/>
        </svg>`,
        details: {
            image: 'assets/images/pool1.jpg',
            fullDescription: `Our resort features multiple swimming pools designed for all ages and preferences. The main pool is perfect for swimming laps or cooling off, while our children's pool includes fun water features and shallow depths for safe play.
            
            All pools are maintained daily and supervised during peak hours. The surrounding deck area offers plenty of loungers and umbrellas for your comfort.`,
            features: [
                'Main swimming pool',
                'Kids\' pool with features',
                'Pool loungers',
                'Umbrellas',
                'Change rooms',
                'Shower facilities'
            ],
            hours: '7:00 - 19:00 daily',
            notes: 'Children under 12 must be supervised. No food or glass containers in pool area.'
        }
    }
    // Add more facilities here
];

// Initialize facilities section
function initializeFacilities() {
    const activitiesGrid = document.querySelector('.activities-grid');
    if (!activitiesGrid) return;

    // Create facility cards
    facilities.forEach(facility => {
        const card = createFacilityCard(facility);
        activitiesGrid.appendChild(card);
    });

    // Add modal container to body
    const modalContainer = document.createElement('div');
    modalContainer.className = 'facility-modal';
    modalContainer.innerHTML = `
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <img class="modal-image" alt="">
            <h3 class="modal-title"></h3>
            <div class="modal-description"></div>
            <div class="modal-features"></div>
            <div class="modal-hours"></div>
            <div class="modal-notes"></div>
        </div>
    `;
    document.body.appendChild(modalContainer);

    // Close modal on background click
    modalContainer.addEventListener('click', (e) => {
        if (e.target === modalContainer) {
            closeModal();
        }
    });

    // Close modal on close button click
    modalContainer.querySelector('.modal-close').addEventListener('click', closeModal);
}

// Create facility card
function createFacilityCard(facility) {
    const card = document.createElement('div');
    card.className = 'facility-card';
    card.innerHTML = `
        <div class="facility-icon">${facility.icon}</div>
        <h3 class="facility-title">${facility.title}</h3>
        <p class="facility-description">${facility.description}</p>
    `;

    // Add hover effect tracking
    card.addEventListener('mousemove', handleCardHover);
    card.addEventListener('mouseleave', handleCardLeave);

    // Add click handler
    card.addEventListener('click', () => {
        card.classList.add('clicked');
        setTimeout(() => card.classList.remove('clicked'), 600);
        openModal(facility);
    });

    return card;
}

// Handle card hover effect
function handleCardHover(e) {
    const rect = e.target.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.target.style.setProperty('--x', `${x}%`);
    e.target.style.setProperty('--y', `${y}%`);
}

function handleCardLeave(e) {
    e.target.style.setProperty('--x', '50%');
    e.target.style.setProperty('--y', '50%');
}

// Modal functions
function openModal(facility) {
    const modal = document.querySelector('.facility-modal');
    const content = modal.querySelector('.modal-content');
    
    content.querySelector('.modal-image').src = facility.details.image;
    content.querySelector('.modal-image').alt = facility.title;
    content.querySelector('.modal-title').textContent = facility.title;
    content.querySelector('.modal-description').innerHTML = facility.details.fullDescription.replace(/\n\s+/g, '<br><br>');
    
    // Create features list
    const featuresList = facility.details.features.map(feature => 
        `<div class="feature-item">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M16.7 5.3c-.4-.4-1-.4-1.4 0l-6.9 6.9-3.7-3.7c-.4-.4-1-.4-1.4 0-.4.4-.4 1 0 1.4l4.4 4.4c.2.2.5.3.7.3s.5-.1.7-.3l7.6-7.6c.4-.4.4-1 0-1.4z" fill="currentColor"/>
            </svg>
            <span>${feature}</span>
        </div>`
    ).join('');
    content.querySelector('.modal-features').innerHTML = featuresList;
    
    content.querySelector('.modal-hours').innerHTML = `<strong>Hours:</strong> ${facility.details.hours}`;
    content.querySelector('.modal-notes').innerHTML = `<strong>Notes:</strong> ${facility.details.notes}`;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.querySelector('.facility-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeFacilities);
