import { generateSeasonalResponse } from './chatbot-responses.js';
import { BookingAssistant } from './booking-assistant.js';
import { BookingAssistant } from './booking-assistant.js';

document.addEventListener('DOMContentLoaded', () => {
    const bookingAssistant = new BookingAssistant();
    const chatInterface = document.getElementById('chat-interface');
    const userInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    if (chatInterface && userInput && chatMessages) {
        // Add welcome message
        addMessage('bot', 'Hi! I\'m the Rustenburg Kloof Assistant. I can help you with:\n' +
                         '- Booking accommodation\n' +
                         '- Checking availability and prices\n' +
                         '- Information about our facilities\n' +
                         'What would you like to know?');

        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = userInput.value.trim();
                if (query) {
                    // Add user message
                    addMessage('user', query);
                    
                    // Process the query
                    (async () => {
                    
                    // Get and add bot response
                    const response = await bookingAssistant.processQuery(query);
                    addMessage('bot', response);
                    
                    // If it's a booking query, scroll to the form
                    if (query.toLowerCase().includes('book')) {
                        document.getElementById('book').scrollIntoView({ behavior: 'smooth' });
                    }
                    
                    // Clear input
                    userInput.value = '';
                }
            }
        });
    }

    function addMessage(type, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${type}-message`;
        messageDiv.textContent = text;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
});
