/**
 * MOISES HUAMAN - WHATSAPP CRM
 * Main JavaScript Functionality
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-active');
      const isExpanded = navLinks.classList.contains('mobile-active');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
      mobileToggle.innerHTML = isExpanded 
        ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
        : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    });

    // Close menu when clicking on a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-active');
        if (mobileToggle) {
          mobileToggle.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
        }
      });
    });
  }

  // 2. Dynamic Year Update
  const currentYearElements = document.querySelectorAll('.current-year');
  const currentYear = new Date().getFullYear();
  currentYearElements.forEach(el => {
    el.textContent = currentYear;
  });

  // 3. Header shadow on scroll
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.4)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  // 4. Interactive Simulation in CRM Demo
  const chatMessagesContainer = document.getElementById('demoChatMessages');
  if (chatMessagesContainer) {
    const automatedReplies = [
      { sender: 'received', text: '¿Tienen integración con WhatsApp Cloud API de Meta?' },
      { sender: 'sent', text: '¡Sí! Nuestro CRM se conecta de forma directa y oficial a WhatsApp Business Cloud API.' },
      { sender: 'received', text: 'Excelente, ¿cómo asigno chats a mi equipo de ventas?' },
      { sender: 'sent', text: 'Puedes asignar agentes automáticamente según horarios o departamentos en un solo clic.' }
    ];

    let messageIndex = 0;
    
    // Cycle subtle activity in the demo window if user remains on page
    const interval = setInterval(() => {
      if (messageIndex < automatedReplies.length) {
        const item = automatedReplies[messageIndex];
        const bubble = document.createElement('div');
        bubble.className = `msg-bubble msg-${item.sender}`;
        const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        bubble.innerHTML = `${item.text} <span class="msg-stamp">${timeNow}</span>`;
        
        chatMessagesContainer.appendChild(bubble);
        chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
        messageIndex++;
      } else {
        clearInterval(interval);
      }
    }, 4500);
  }
});
