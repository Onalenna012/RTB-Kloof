// Calendar data for 2025
const months = [
    { name: 'January', days: 31 },
    { name: 'February', days: 28 },
    { name: 'March', days: 31 },
    { name: 'April', days: 30 },
    { name: 'May', days: 31 },
    { name: 'June', days: 30 },
    { name: 'July', days: 31 },
    { name: 'August', days: 31 },
    { name: 'September', days: 30 },
    { name: 'October', days: 31 },
    { name: 'November', days: 30 },
    { name: 'December', days: 31 }
];

// Pricing data structure
const seasonPricing = {
    outSeason: {
        chaletA: 2200,
        chaletC: 1650,
        enSuite: 1100,
        camping: 250,
        name: 'Out Season',
        description: 'Best value rates (Sun-Thu)'
    },
    inSeason: {
        chaletA: 2900,
        chaletC: 1900,
        enSuite: 1100,
        camping: 380,
        name: 'In Season',
        description: 'Weekend rates (Fri-Sat)'
    },
    highSeason: {
        chaletA: 3200,
        chaletC: 2020,
        enSuite: 1100,
        camping: 450,
        name: 'High Season',
        description: 'School holiday rates'
    },
    peakSeason: {
        chaletA: 3500,
        chaletC: 2200,
        enSuite: 1100,
        camping: 530,
        name: 'Peak Season',
        description: 'December & long weekend rates'
    }
};

// Format price with currency
function formatPrice(price) {
    return `R${price.toLocaleString()}`;
}

// School holiday periods for 2025 (approximate, should be updated with actual dates)
const schoolHolidays = [
    { start: '2025-01-01', end: '2025-01-15' },  // Summer holiday
    { start: '2025-03-21', end: '2025-04-11' },  // Easter holiday
    { start: '2025-06-27', end: '2025-07-19' },  // Winter holiday
    { start: '2025-09-23', end: '2025-10-06' },  // Spring holiday
    { start: '2025-12-03', end: '2025-12-31' }   // Summer holiday
];

// Public holidays in 2025
const publicHolidays = [
    '2025-01-01',  // New Year's Day
    '2025-03-21',  // Human Rights Day
    '2025-04-18',  // Good Friday
    '2025-04-21',  // Family Day
    '2025-04-27',  // Freedom Day
    '2025-05-01',  // Workers Day
    '2025-06-16',  // Youth Day
    '2025-08-09',  // National Women's Day
    '2025-09-24',  // Heritage Day
    '2025-12-16',  // Day of Reconciliation
    '2025-12-25',  // Christmas Day
    '2025-12-26'   // Day of Goodwill
];

function isSchoolHoliday(date) {
    return schoolHolidays.some(period => {
        const start = new Date(period.start);
        const end = new Date(period.end);
        return date >= start && date <= end;
    });
}

function isPublicHoliday(dateStr) {
    return publicHolidays.includes(dateStr);
}

function createCalendar() {
    const calendarGrid = document.querySelector('.calendar-grid');
    if (!calendarGrid) return;

    // Clear existing content
    calendarGrid.innerHTML = '';

    months.forEach((month, monthIndex) => {
        const monthCard = document.createElement('div');
        monthCard.className = 'month-card';

        const monthName = document.createElement('h3');
        monthName.className = 'month-name';
        monthName.textContent = `${month.name} 2025`;

        const headerGrid = document.createElement('div');
        headerGrid.className = 'month-grid-header';
        ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach(day => {
            const daySpan = document.createElement('span');
            daySpan.textContent = day;
            headerGrid.appendChild(daySpan);
        });

        const daysGrid = document.createElement('div');
        daysGrid.className = 'month-grid';

        // Calculate first day of month
        const firstDay = new Date(2025, monthIndex, 1).getDay();

        // Add empty spaces for days before the 1st
        for (let i = 0; i < firstDay; i++) {
            const emptyDay = document.createElement('span');
            daysGrid.appendChild(emptyDay);
        }

        // Add days of the month
        for (let day = 1; day <= month.days; day++) {
            const dayCell = document.createElement('div');
            dayCell.className = 'calendar-day';
            dayCell.textContent = day;

            const date = new Date(2025, monthIndex, day);
            const dateStr = date.toISOString().split('T')[0];
            const dayOfWeek = date.getDay();

            // Apply season classes
            if (monthIndex === 11 || isPublicHoliday(dateStr)) {
                dayCell.classList.add('day-peak-season');
            } else if (isSchoolHoliday(date)) {
                dayCell.classList.add('day-high-season');
            } else if (dayOfWeek === 5 || dayOfWeek === 6) {
                dayCell.classList.add('day-in-season');
            } else {
                dayCell.classList.add('day-out-season');
            }

            daysGrid.appendChild(dayCell);
        }

        monthCard.appendChild(monthName);
        monthCard.appendChild(headerGrid);
        monthCard.appendChild(daysGrid);
        calendarGrid.appendChild(monthCard);
    });

    // Create legend if it doesn't exist
    if (!document.querySelector('.season-legend')) {
        const yearPlannerContent = document.querySelector('.year-planner-content');
        if (yearPlannerContent) {
            const legend = document.createElement('div');
            legend.className = 'season-legend';

            const legendItems = [
                { class: 'out-season', text: 'Out Season (Sun-Thu)' },
                { class: 'in-season', text: 'In Season (Fri-Sat)' },
                { class: 'high-season', text: 'High Season (School Holidays)' },
                { class: 'peak-season', text: 'Peak Season (Dec & Long Weekends)' }
            ];

            legendItems.forEach(item => {
                const legendItem = document.createElement('div');
                legendItem.className = 'legend-item';
                
                const colorBox = document.createElement('span');
                colorBox.className = `legend-color legend-${item.class}`;
                
                const text = document.createElement('span');
                text.textContent = item.text;
                
                legendItem.appendChild(colorBox);
                legendItem.appendChild(text);
                legend.appendChild(legendItem);
            });

            yearPlannerContent.appendChild(legend);
        }
    }
}

// Initialize calendar when DOM is loaded
document.addEventListener('DOMContentLoaded', createCalendar);
