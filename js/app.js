document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '27847304448';

  // 1. Mobile Navigation Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      siteNav.classList.toggle('open');
    });
  }

  // 2. Services Catalog Filtering & Search
  const filterBtns = document.querySelectorAll('.filter-btn');
  const categoryBlocks = document.querySelectorAll('.category-block');
  const searchInput = document.getElementById('catalogSearch');
  const productCards = document.querySelectorAll('.product-card');

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        categoryBlocks.forEach(block => {
          if (filter === 'all' || block.dataset.category === filter) {
            block.style.display = 'block';
          } else {
            block.style.display = 'none';
          }
        });
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase().trim();
      productCards.forEach(card => {
        const text = card.innerText.toLowerCase();
        card.style.display = text.includes(term) ? 'flex' : 'none';
      });
    });
  }

  // 3. Interactive Quote Cart (services.html)
  const quoteListEl = document.getElementById('quoteList');
  const quoteCountEl = document.getElementById('quoteCount');
  const sendQuoteBtn = document.getElementById('sendWhatsappQuote');
  const clearQuoteBtn = document.getElementById('clearQuote');
  const quoteNotesEl = document.getElementById('quoteNotes');
  let selectedItems = [];

  function renderQuoteCart() {
    if (!quoteListEl) return;
    quoteListEl.innerHTML = '';
    selectedItems.forEach((item, index) => {
      const li = document.createElement('li');
      li.innerHTML = `<span>${item}</span> <button type="button" data-index="${index}" aria-label="Remove item">&times;</button>`;
      quoteListEl.appendChild(li);
    });
    quoteCountEl.textContent = selectedItems.length;
    sendQuoteBtn.disabled = selectedItems.length === 0;
  }

  document.querySelectorAll('.btn-add-quote').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.dataset.item;
      if (!selectedItems.includes(item)) {
        selectedItems.push(item);
        renderQuoteCart();
      }
    });
  });

  if (quoteListEl) {
    quoteListEl.addEventListener('click', (e) => {
      if (e.target.tagName === 'BUTTON') {
        const idx = Number(e.target.dataset.index);
        selectedItems.splice(idx, 1);
        renderQuoteCart();
      }
    });
  }

  if (clearQuoteBtn) {
    clearQuoteBtn.addEventListener('click', () => {
      selectedItems = [];
      renderQuoteCart();
    });
  }

  if (sendQuoteBtn) {
    sendQuoteBtn.addEventListener('click', () => {
      if (selectedItems.length === 0) return;
      const notes = quoteNotesEl ? quoteNotesEl.value.trim() : '';
      let msg = `Hi TKM Print & Brand, I would like a quote for the following items:\n\n`;
      selectedItems.forEach(item => {
        msg += `• ${item}\n`;
      });
      if (notes) msg += `\n*Quantities / Notes:* ${notes}`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    });
  }

  // 4. Contact Page Quote Form Handler (contact.html)
  const contactForm = document.getElementById('contactQuoteForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName').value.trim();
      const phone = document.getElementById('clientPhone').value.trim();
      const category = document.getElementById('serviceCategory').value;
      const artwork = document.getElementById('artworkStatus').value;
      const details = document.getElementById('projectDetails').value.trim();

      const msg =
        `Hi TKM Print & Brand, I'd like to request a quote:\n\n` +
        `*Name/Org:* ${name}\n` +
        `*Phone:* ${phone}\n` +
        `*Category:* ${category}\n` +
        `*Artwork:* ${artwork}\n` +
        `*Details:* ${details}`;

      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    });
  }
});