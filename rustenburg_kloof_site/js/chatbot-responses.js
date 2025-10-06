// Chatbot responses for Rustenburg Kloof Assistant
const seasonalInfo = {
    seasons: {
        outSeason: {
            name: 'Out Season',
            description: 'Best value rates (Sunday to Thursday)',
            pricing: {
                chaletA: 2200,
                chaletC: 1650,
                enSuite: 1100,
                camping: 250,
                dayVisitorAdult: 120,
                dayVisitorKids: 60
            }
        },
        inSeason: {
            name: 'In Season',
            description: 'Normal weekend rates (Friday & Saturday)',
            pricing: {
                chaletA: 2900,
                chaletC: 1900,
                enSuite: 1100,
                camping: 380,
                dayVisitorAdult: 120,
                dayVisitorKids: 60
            }
        },
        highSeason: {
            name: 'High Season',
            description: 'School holiday rates',
            pricing: {
                chaletA: 3200,
                chaletC: 2020,
                enSuite: 1100,
                camping: 450,
                dayVisitorAdult: 120,
                dayVisitorKids: 60
            }
        },
        peakSeason: {
            name: 'Peak Season',
            description: 'December holidays & long weekend rates',
            pricing: {
                chaletA: 3500,
                chaletC: 2200,
                enSuite: 1100,
                camping: 530,
                dayVisitorAdult: 150,
                dayVisitorKids: 80
            }
        }
    },
    schoolHolidays2025: [
        {
            name: 'Summer Holiday',
            period: 'January 1 - January 15, 2025',
            season: 'highSeason'
        },
        {
            name: 'Easter Holiday',
            period: 'March 21 - April 11, 2025',
            season: 'highSeason'
        },
        {
            name: 'Winter Holiday',
            period: 'June 27 - July 19, 2025',
            season: 'highSeason'
        },
        {
            name: 'Spring Holiday',
            period: 'September 23 - October 6, 2025',
            season: 'highSeason'
        },
        {
            name: 'Summer Holiday',
            period: 'December 3 - December 31, 2025',
            season: 'peakSeason'
        }
    ],
    publicHolidays2025: [
        {
            date: '2025-01-01',
            name: "New Year's Day",
            season: 'peakSeason'
        },
        {
            date: '2025-03-21',
            name: 'Human Rights Day',
            season: 'peakSeason'
        },
        {
            date: '2025-04-18',
            name: 'Good Friday',
            season: 'peakSeason'
        },
        {
            date: '2025-04-21',
            name: 'Family Day',
            season: 'peakSeason'
        },
        {
            date: '2025-04-27',
            name: 'Freedom Day',
            season: 'peakSeason'
        }
    ]
};

// Helper function to determine current season
function getCurrentSeason(date = new Date()) {
    const dateStr = date.toISOString().split('T')[0];
    const dayOfWeek = date.getDay();

    // Check if it's a public holiday
    const isPublicHoliday = seasonalInfo.publicHolidays2025.some(
        holiday => holiday.date === dateStr
    );
    if (isPublicHoliday) return 'peakSeason';

    // Check if it's in school holidays
    const isSchoolHoliday = seasonalInfo.schoolHolidays2025.some(holiday => {
        const start = new Date(holiday.period.split(' - ')[0] + ', 2025');
        const end = new Date(holiday.period.split(' - ')[1]);
        return date >= start && date <= end;
    });
    if (isSchoolHoliday) return 'highSeason';

    // Check if it's December (peak season)
    if (date.getMonth() === 11) return 'peakSeason';

    // Check if it's weekend (in season)
    if (dayOfWeek === 5 || dayOfWeek === 6) return 'inSeason';

    // Otherwise it's out season
    return 'outSeason';
}

// Function to get accommodation price for a specific date
function getPriceForDate(accommodationType, date) {
    const season = getCurrentSeason(date);
    return seasonalInfo.seasons[season].pricing[accommodationType];
}

// Response categories and patterns
const responsePatterns = {
    facilities: {
        keywords: ['facility', 'facilities', 'amenities', 'available', 'offer'],
        response: `We offer the following facilities at Rustenburg Kloof:
- Luxury chalets with full kitchen and braai facilities
- Camping sites with power points
- Swimming pool
- Conference facilities
- Restaurant and convenience store
- Children's playground
- Hiking trails
- Bird watching spots
- Picnic areas
- 24-hour security`
    },
    activities: {
        keywords: ['activities', 'things to do', 'entertainment', 'fun', 'recreation'],
        response: `You can enjoy various activities at Rustenburg Kloof:
- Hiking trails with stunning views
- Swimming in our pool
- Bird watching (over 100 species)
- Rock climbing (with proper equipment)
- Mountain biking trails
- Picnicking in designated areas
- Kids playground activities
- Nature photography
- Star gazing at night`
    },
    directions: {
        keywords: ['direction', 'directions', 'location', 'address', 'find', 'where', 'situated'],
        response: `Rustenburg Kloof is located at:
[Address Details]
From Pretoria:
- Take N4 towards Rustenburg
- Take the exit towards Rustenburg
- Follow signs to Rustenburg Kloof

We're approximately:
- 1.5 hours from Pretoria
- 2 hours from Johannesburg
- 15 minutes from Rustenburg CBD`
    },
    rules: {
        keywords: ['rules', 'regulations', 'allowed', 'prohibited', 'pets', 'noise'],
        response: `Important rules to note:
- Check-in time: 14:00
- Check-out time: 10:00
- Quiet hours: 22:00 - 06:00
- No pets allowed (except service animals)
- No loud music
- No fireworks
- Braai only in designated areas
- Keep the environment clean
- Respect other guests' privacy`
    },
    weather: {
        keywords: ['weather', 'temperature', 'climate', 'rain', 'forecast'],
        response: `Rustenburg Kloof typically experiences:
- Summer (Dec-Feb): Warm to hot (25-35°C)
- Autumn (Mar-May): Mild (15-25°C)
- Winter (Jun-Aug): Cool to mild (5-20°C)
- Spring (Sep-Nov): Warm (20-30°C)

Rainfall mainly occurs in summer months.
Best visiting times are March-May and September-November.`
    },
    dining: {
        keywords: ['food', 'restaurant', 'dining', 'meals', 'breakfast', 'lunch', 'dinner', 'cafe'],
        response: `Our dining options include:
- On-site restaurant serving breakfast and lunch
- Convenience store for basic supplies
- Fully equipped kitchens in chalets
- Braai facilities at all units
- Local restaurants within 15 minutes drive
- Special dietary requirements can be accommodated with advance notice`
    }
};

// Chatbot response generator
function generateSeasonalResponse(query) {
    const currentDate = new Date();
    const currentSeason = getCurrentSeason(currentDate);
    query = query.toLowerCase();

    // Check for seasonal pricing queries
    if (query.includes('current season')) {
        return `The current season is ${seasonalInfo.seasons[currentSeason].name}. ${seasonalInfo.seasons[currentSeason].description}.`;
    }
    
    if (query.includes('price') || query.includes('rate')) {
        let response = 'Current rates for this season:\n';
        const pricing = seasonalInfo.seasons[currentSeason].pricing;
        for (const [type, price] of Object.entries(pricing)) {
            response += `${type}: R${price}\n`;
        }
        return response;
    }
    
    if (query.includes('school holiday') || query.includes('holiday period')) {
        let response = 'School holiday periods for 2025:\n';
        seasonalInfo.schoolHolidays2025.forEach(holiday => {
            response += `${holiday.name}: ${holiday.period}\n`;
        });
        return response;
    }
    
    if (query.includes('public holiday') || query.includes('long weekend')) {
        let response = 'Public holidays for 2025:\n';
        seasonalInfo.publicHolidays2025.forEach(holiday => {
            const date = new Date(holiday.date);
            response += `${holiday.name}: ${date.toLocaleDateString()}\n`;
        });
        return response;
    }

    // Check for other common queries
    for (const [category, data] of Object.entries(responsePatterns)) {
        if (data.keywords.some(keyword => query.includes(keyword))) {
            return data.response;
        }
    }

    // Combination queries
    if (query.includes('book') && query.includes('contact')) {
        return `To make a booking:
1. Use our online booking form
2. Contact us at [phone]
3. Email us at [email]
Our staff will respond within 24 hours.`;
    }

    if (query.includes('cancel') || query.includes('refund')) {
        return `Our cancellation policy:
- Full refund: 30+ days before arrival
- 75% refund: 15-29 days before arrival
- 50% refund: 7-14 days before arrival
- No refund: Less than 7 days before arrival
Please contact our booking office for specific cases.`;
    }

    if (query.includes('wifi') || query.includes('internet')) {
        return `WiFi Information:
- Free WiFi available in all chalets
- Available in main reception area
- Available in conference center
- Speed: Suitable for basic browsing and email
Note: Signal strength may vary in some areas due to our natural setting.`;
    }

    // Generic response with conversation starters
    return `I can help you with:
- Facility information and amenities
- Activities and things to do
- Directions and location
- Rules and regulations
- Weather and best times to visit
- Dining options and restaurants
- Booking and cancellation policies
- Current rates and seasonal pricing
- Holiday schedules
What would you like to know more about?`;
}

// Export the functions and data
export {
    seasonalInfo,
    getCurrentSeason,
    getPriceForDate,
    generateSeasonalResponse
};
