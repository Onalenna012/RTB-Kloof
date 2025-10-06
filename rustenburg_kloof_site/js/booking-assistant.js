// Booking Assistant for Rustenburg Kloof
class BookingAssistant {
    constructor() {
        this.formData = {
            accommodation: '',
            checkIn: '',
            checkOut: '',
            guests: 0
        };
    }

    // Handle user queries
    async processQuery(query) {
        query = query.toLowerCase().trim();
        
        // Check for booking-related keywords
        if (query.includes('book') || query.includes('reserve')) {
            return this.handleBookingIntent(query);
        }
        
        // Check for date-related queries
        if (query.includes('available') || query.includes('when')) {
            return this.handleAvailabilityQuery(query);
        }
        
        // Check for accommodation questions
        if (query.includes('chalet') || query.includes('room') || query.includes('stand')) {
            return this.handleAccommodationQuery(query);
        }
        
        // Default to the seasonal response handler
        return generateSeasonalResponse(query);
    }

    // Handle booking requests
    handleBookingIntent(query) {
        // Extract accommodation type if mentioned
        const types = {
            'chalet a': '6 Bed Chalet (A Type)',
            'chalet c': '4 Bed Chalet (C Type)',
            'en suite': 'En Suite Room',
            'caravan': 'Caravan / Tent Stand',
            'tent': 'Caravan / Tent Stand'
        };

        for (const [key, value] of Object.entries(types)) {
            if (query.includes(key)) {
                this.formData.accommodation = value;
                this.populateForm();
                return `I'll help you book a ${value}. I've pre-selected this in the booking form below. Please fill in your details and click 'Send Enquiry'.`;
            }
        }

        return "I can help you book accommodation. We have:\n" +
               "- 6 Bed Chalets (A Type)\n" +
               "- 4 Bed Chalets (C Type)\n" +
               "- En Suite Rooms\n" +
               "- Caravan/Tent Stands\n\n" +
               "Which would you like to book?";
    }

    // Handle availability queries
    handleAvailabilityQuery(query) {
        const currentDate = new Date();
        const currentSeason = getCurrentSeason(currentDate);
        const pricing = seasonalInfo.seasons[currentSeason].pricing;

        return `We're currently in ${seasonalInfo.seasons[currentSeason].name}. Prices are:\n` +
               `- 6 Bed Chalet: R${pricing.chaletA}\n` +
               `- 4 Bed Chalet: R${pricing.chaletC}\n` +
               `- En Suite Room: R${pricing.enSuite}\n` +
               `- Camping/Caravan: R${pricing.camping}\n\n` +
               `Would you like to make a booking?`;
    }

    // Handle accommodation queries
    handleAccommodationQuery(query) {
        if (query.includes('chalet a') || query.includes('6 bed')) {
            return "Our 6 Bed Chalets (A Type) feature:\n" +
                   "- Full kitchen\n" +
                   "- Living area\n" +
                   "- Maximum 6 people\n" +
                   "- 2 vehicles allowed\n" +
                   "Would you like to book one?";
        }
        if (query.includes('chalet c') || query.includes('4 bed')) {
            return "Our 4 Bed Chalets (C Type) feature:\n" +
                   "- Kitchen facilities\n" +
                   "- Maximum 4 people\n" +
                   "- 1 vehicle allowed\n" +
                   "Would you like to book one?";
        }
        if (query.includes('en suite') || query.includes('room')) {
            return "Our En Suite Rooms feature:\n" +
                   "- Comfortable bedding\n" +
                   "- Private bathroom\n" +
                   "- No food preparation allowed\n" +
                   "Would you like to book one?";
        }
        if (query.includes('caravan') || query.includes('tent') || query.includes('stand')) {
            return "Our Caravan/Tent Stands include:\n" +
                   "- Power points\n" +
                   "- Water access\n" +
                   "- Maximum 4 people (additional cost for extra people)\n" +
                   "Would you like to book one?";
        }
        return "We offer various accommodation options. What type are you interested in?";
    }

    // Populate the booking form
    populateForm() {
        const form = document.getElementById('bookingForm');
        if (form && this.formData.accommodation) {
            const select = form.querySelector('select[name="accom"]');
            if (select) {
                select.value = this.formData.accommodation;
            }
        }
    }
}

export { BookingAssistant };
