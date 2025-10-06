
// Basic interactivity: mobile menu, booking form mailto, and simple chatbot

document.addEventListener('DOMContentLoaded', function(){
  // Mobile menu functionality moved to modern-features.js

  // Booking form: open mail client with details (demo - no backend)
  const bookingForm = document.getElementById('bookingForm');
  bookingForm && bookingForm.addEventListener('submit', function(e){
    e.preventDefault();
    const data = new FormData(bookingForm);
    const subject = encodeURIComponent('Rustenburg Kloof Booking Enquiry - ' + data.get('name'));
    const body = encodeURIComponent(
      'Name: ' + data.get('name') + '\n' +
      'Phone: ' + data.get('phone') + '\n' +
      'Email: ' + data.get('email') + '\n' +
      'Accommodation: ' + data.get('accom') + '\n' +
      'Check-in: ' + data.get('checkin') + '\n' +
      'Check-out: ' + data.get('checkout') + '\n' +
      'Message: ' + data.get('message')
    );
    window.location.href = 'mailto:admin@rtbkloof.co.za?subject=' + subject + '&body=' + body;
  });

  // Chatbot simple logic
  const chatToggle = document.getElementById('chatToggle');
  const chatWindow = document.getElementById('chatWindow');
  const chatClose = document.getElementById('chatClose');
  const chatBody = document.getElementById('chatBody');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatbot = document.getElementById('chatbot');

  function openChat(){
    chatbot.classList.remove('chatbot-closed');
    chatWindow.style.display = 'flex';
    chatWindow.setAttribute('aria-hidden','false');
    chatBody.innerHTML = '<div class="bot">Hello 👋 — I am the Rustenburg Kloof assistant. Ask me about prices, bookings, check-in times or contact details.</div>';
    chatBody.scrollTop = chatBody.scrollHeight;
  }
  function closeChat(){
    chatbot.classList.add('chatbot-closed');
    chatWindow.style.display = 'none';
    chatWindow.setAttribute('aria-hidden','true');
  }

  chatToggle && chatToggle.addEventListener('click', openChat);
  chatClose && chatClose.addEventListener('click', closeChat);

  // Simple canned responses
  function botReply(message){
    message = message.toLowerCase();
    if(message.includes('price') || message.includes('cost') || message.includes('how much')){
      return "You can view our full 2025 price list on the Prices page. Chalets, stands and day visitor rates are listed there.";
    }
    if(message.includes('book') || message.includes('booking')){
      return "To book: use the 'Book Now' button or send a WhatsApp message to +27 14 594 1038. You can also complete the booking form on the site.";
    }
    if(message.includes('check') && message.includes('in')){
      return "Arrival time is 14:00 and departure time is 10:00. Key deposit: R250.";
    }
    if(message.includes('contact') || message.includes('phone') || message.includes('email')){
      return "Tel: 014 594 1038 · Email: admin@rtbkloof.co.za · Address: No. 1 Donkerhoek Road";
    }
    if(message.includes('children') || message.includes('kids')){
      return "Extra person charges apply for children between ages 3 and 11. Please check the Prices page for details.";
    }
    if(message.includes('rules') || message.includes('music') || message.includes('music')){
      return "Note: Day visitors — no music allowed. No food preparation or storage allowed in rooms, Only allowed in Chalets(fine R1000).";
    }
        if(message.includes('pools') || message.includes('Heated Pools') || message.includes('slides')){
      return "Note: We have 4 pools, Both Heated and cold pools, A Slide/Tube.";
    }
           if(message.includes('Catering') || message.includes('Food') || message.includes('food')){
      return "Note: It is self-Catered, There is also a Resturant to buy food from, and a Bar that sell alchoholic Beverages.s";
    }
    return "Sorry, I didn't fully understand. Try asking about 'prices', 'booking', 'check-in', or 'contact'. For direct help, call 014 594 1038.";
  }

  chatForm && chatForm.addEventListener('submit', function(e){
    e.preventDefault();
    const text = chatInput.value.trim();
    if(!text) return;
    const userDiv = document.createElement('div'); userDiv.className = 'user'; userDiv.textContent = text;
    chatBody.appendChild(userDiv);
    const reply = botReply(text);
    setTimeout(()=> {
      const botDiv = document.createElement('div'); botDiv.className = 'bot'; botDiv.textContent = reply;
      chatBody.appendChild(botDiv);
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 500);
    chatInput.value = '';
  });

});
