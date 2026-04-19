document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        once: true,
        offset: 50,
    });

    // 2. Initialize Swiper.js
    const swiper = new Swiper('.mySwiper', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        loop: true,
    });

    // 3. Initialize Vanilla-tilt.js (3D hover on cards)
    VanillaTilt.init(document.querySelectorAll('.tilt-card'), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
        scale: 1.05
    });

    // 4. Navbar Scroll Effect (adds shadow/border on scroll)
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('shadow-[0_4px_30px_rgba(0,0,0,0.5)]', 'border-b', 'border-white/5');
        } else {
            nav.classList.remove('shadow-[0_4px_30px_rgba(0,0,0,0.5)]', 'border-b', 'border-white/5');
        }
    });

    // 5. Chatbot Logic
    const chatToggle = document.getElementById('chat-toggle');
    const closeChat = document.getElementById('close-chat');
    const chatWindow = document.getElementById('chat-window');
    const chatInput = document.getElementById('chat-input');
    const sendChat = document.getElementById('send-chat');
    const chatMessages = document.getElementById('chat-messages');

    // Simple response base
    const responses = {
        "admission": "Admissions are strictly open for MPC, BiPC, and CEC. Apply through the top right button!",
        "location": "We have amazing high-tech campuses located in Kathlapur and Korutla.",
        "hello": "Hi there! How can I assist your anti-gravity journey today?",
        "hi": "Hi there! How can I assist your anti-gravity journey today?",
        "default": "I'm still learning! Could you ask about 'admission' or 'location'?"
    };

    // Toggle logic with transition animations
    const toggleChat = () => {
        if (chatWindow.classList.contains('hidden')) {
            chatWindow.classList.remove('hidden');
            // Small timeout to allow display:block to apply before animating opacity/transform
            setTimeout(() => {
                chatWindow.classList.remove('scale-95', 'opacity-0');
                chatWindow.classList.add('scale-100', 'opacity-100');
                chatInput.focus();
            }, 10);
        } else {
            chatWindow.classList.remove('scale-100', 'opacity-100');
            chatWindow.classList.add('scale-95', 'opacity-0');
            setTimeout(() => {
                chatWindow.classList.add('hidden');
            }, 300); // Wait for transition
        }
    };

    chatToggle.addEventListener('click', toggleChat);
    closeChat.addEventListener('click', toggleChat);

    // Message append function
    const appendMessage = (text, isUser = false) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'flex ' + (isUser ? 'justify-end' : '');
        
        const innerDiv = document.createElement('div');
        if (isUser) {
            innerDiv.className = 'bg-brand-primary text-brand-dark p-3 rounded-2xl rounded-tr-none max-w-[85%] shadow-md font-medium';
        } else {
            innerDiv.className = 'bg-brand-darker border border-brand-primary/30 text-white p-3 rounded-2xl rounded-tl-none max-w-[85%] shadow-md';
        }
        innerDiv.innerText = text;
        
        msgDiv.appendChild(innerDiv);
        chatMessages.appendChild(msgDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    // Handle sending
    const handleSend = () => {
        const text = chatInput.value.trim().toLowerCase();
        if (!text) return;

        // Add user msg
        appendMessage(chatInput.value.trim(), true);
        chatInput.value = '';

        // Bot typing effect simulation
        setTimeout(() => {
            let reply = responses["default"];
            for (let key in responses) {
                if (text.includes(key)) {
                    reply = responses[key];
                    break;
                }
            }
            appendMessage(reply);
        }, 500);
    };

    sendChat.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });
});
