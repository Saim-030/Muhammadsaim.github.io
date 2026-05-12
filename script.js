/* ===========================
   HOLIDAE — JAVASCRIPT 
   =========================== */

    /* --- Navbar: scroll shadow --- */
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('navLinks');

    if (navbar) {
      window.addEventListener('scroll', function () {
        if (window.scrollY > 40) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      });
    }

    if (hamburger && navLinks) {
      hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('open');
      });

      navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          hamburger.classList.remove('open');
          navLinks.classList.remove('open');
        });
      });
    }

    /* --- Smooth scroll for anchor links --- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    /* --- Newsletter form (keep existing, no interference) --- */
    const subscribeBtn = document.getElementById('subscribeBtn');
    const emailInput   = document.getElementById('emailInput');
    const successMsg   = document.getElementById('successMsg');

    if (subscribeBtn && emailInput && successMsg) {
      subscribeBtn.addEventListener('click', function () {
        const email = emailInput.value.trim();
        if (!email) {
          showMessage('Please enter your email address.', true);
          return;
        }
        if (!isValidEmail(email)) {
          showMessage('Please enter a valid email address.', true);
          return;
        }
        showMessage("You're in. We'll send you the best deals first.", false);
        emailInput.value = '';
      });
      emailInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          subscribeBtn.click();
        }
      });
    }

    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showMessage(text, isError) {
      if (!successMsg) return;
      successMsg.textContent = text;
      successMsg.className = isError ? 'error' : '';
      clearTimeout(showMessage._timer);
      showMessage._timer = setTimeout(function () {
        successMsg.textContent = '';
        successMsg.className = '';
      }, 4000);
    }

    /* --- Package data (relevant for booking page update) --- */
    const packageData = {
      Bali: {
        title: 'Bali, Indonesia',
        subtitle: 'A tropical escape with temples, beaches, and unforgettable sunsets.',
        price: 'AED 849',
        duration: '7 nights',
        board: 'All-inclusive',
        group: 'Small groups',
        discount: '10% off early bookings',
        features: [
          '7 nights in a premium beach resort',
          'Daily breakfast and selected meals',
          'Airport transfers and local tours',
          'Sunset cruise and cultural highlights'
        ],
        highlights: [
          'Rice terraces and ocean views',
          'Temple visits and island excursions',
          'Relaxing spa experiences'
        ],
        description: 'Experience sun-soaked beaches, iconic temples, and curated island adventures with a package built for comfort and local discovery.'
      },
      Santorini: {
        title: 'Santorini, Greece',
        subtitle: 'Romantic cliffside views, iconic blue domes, and Aegean luxury.',
        price: 'AED 1,099',
        duration: '5 nights',
        board: 'Breakfast included',
        group: 'Couples and small groups',
        discount: '5% off for couples',
        features: [
          'Boutique hotel stay with caldera views',
          'Daily breakfast and sunset dinner',
          'Guided island tour and wine tasting',
          'Transfers and departure assistance'
        ],
        highlights: [
          'Sunset dining in Oia',
          'Volcanic beach day trips',
          'Local wine and cuisine tastings'
        ],
        description: 'Discover Santorini’s legendary sunsets, charming streets, and refined hospitality on a beautifully balanced itinerary.'
      },
      Dubai: {
        title: 'Dubai, UAE',
        subtitle: 'A modern city escape with luxury stays, desert adventures, and dynamic city life.',
        price: 'AED 749',
        duration: '4 nights',
        board: 'Flights & hotel',
        group: 'Families and city travellers',
        discount: 'Luxury package savings',
        features: [
          '4 nights in a vibrant city hotel',
          'Return flights included',
          'Desert safari and city tour',
          'Premium shopping and dining options'
        ],
        highlights: [
          'Burj Khalifa and designer malls',
          'Desert dune experience',
          'Cultural and modern sightseeing'
        ],
        description: 'Explore Dubai’s towering skyline, desert landscapes, and world-class hospitality with a package that blends culture and luxury.'
      },
      Maldives: {
        title: 'The Maldives',
        subtitle: 'An overwater retreat with crystal lagoons, luxury, and total relaxation.',
        price: 'AED 1,499',
        duration: '6 nights',
        board: 'Full-board',
        group: 'Couples and honeymooners',
        discount: '12% honeymoon savings',
        features: [
          '6 nights in an overwater villa',
          'Full-board dining included',
          'Snorkelling and water activities',
          'Transfers and seaplane service'
        ],
        highlights: [
          'Private beachfront relaxation',
          'Coral reef snorkel tours',
          'All-day dining and sunset cruises'
        ],
        description: 'Unwind in an island paradise with luxurious villas, gourmet meals, and calm turquoise waters designed for escape.'
      }
    };

    const bookingPackageTitle = document.getElementById('bookingPackageTitle');
    const bookingPackagePrice = document.getElementById('bookingPackagePrice');
    const destinationSelect = document.getElementById('destination');
    const bookingFormElement = document.getElementById('bookingForm');
    const bookingMessageSpan = document.getElementById('bookingMessage');

    // popup elements
    const modalOverlay = document.getElementById('confirmationModal');
    const closeModalBtn = document.getElementById('closeModalBtn');

    function updateBookingSummary(packageKey) {
      const safeKey = packageKey ? packageKey.charAt(0).toUpperCase() + packageKey.slice(1).toLowerCase() : 'Bali';
      const detail = packageData[safeKey] || packageData.Bali;
      if (bookingPackageTitle) bookingPackageTitle.textContent = detail.title;
      if (bookingPackagePrice) bookingPackagePrice.textContent = detail.price;
    }

    function showBookingMessage(text, isError) {
      if (!bookingMessageSpan) return;
      bookingMessageSpan.textContent = text;
      bookingMessageSpan.style.color = isError ? '#b94040' : '#2f7b4c';
      clearTimeout(showBookingMessage._timer);
      showBookingMessage._timer = setTimeout(function () {
        bookingMessageSpan.textContent = '';
      }, 5000);
    }

    // --- Custom elegant popup function (new feature but keep formatting consistent)
    function openSuccessPopup() {
      if (modalOverlay) {
        modalOverlay.classList.add('active');
        // optional: prevent background scrolling
        document.body.style.overflow = 'hidden';
      }
    }

    function closeSuccessPopup() {
      if (modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    }

    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', closeSuccessPopup);
    }
    // Close modal when clicking outside the modal content
    if (modalOverlay) {
      modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay) {
          closeSuccessPopup();
        }
      });
    }

    // --- Booking page form handling with popup integration
    if (bookingFormElement) {
      const urlParams = new URLSearchParams(window.location.search);
      const packageParam = urlParams.get('package');

      if (packageParam && destinationSelect) {
        const option = Array.from(destinationSelect.options).find(function (item) {
          return item.value.toLowerCase() === packageParam.toLowerCase();
        });
        if (option) option.selected = true;
      }

      updateBookingSummary(packageParam || 'Bali');

      if (destinationSelect) {
        destinationSelect.addEventListener('change', function () {
          updateBookingSummary(this.value);
        });
      }

      bookingFormElement.addEventListener('submit', function (e) {
        e.preventDefault();

        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;

        // Validate required fields
        if (!fullName || !email || !startDate || !endDate) {
          showBookingMessage('Please complete all required fields to continue.', true);
          return;
        }

        if (!isValidEmail(email)) {
          showBookingMessage('Please enter a valid email address.', true);
          return;
        }

        // Additional validation: ensure end date is after start date
        if (startDate && endDate) {
          const start = new Date(startDate);
          const end = new Date(endDate);
          if (end <= start) {
            showBookingMessage('End date must be after start date.', true);
            return;
          }
        }

        // All checks passed: show custom POPUP confirmation instead of inline message
        // We still respect the original code style but replace inline success with modal.
        // For clarity, we do not reset the form automatically unless you like, but most users expect popup then optional reset.
        // According to feature request: popup after "Confirm booking request". We'll also preserve bookingMessage for errors only.
        // Clear any previous error message
        if (bookingMessageSpan) bookingMessageSpan.textContent = '';
        
        // OPEN THE SUCCESS POPUP (new requested feature)
        openSuccessPopup();
        
        // Optionally reset the form after popup? Typical UX: leave as is or reset on closing.
        // To improve experience we reset the form when popup closed. But we keep user data until they close.
        // We'll attach a one-time reset after close? Not mandatory but feels polished.
        // Also we can store flag to reset on close only if booking succeeded.
        let formResetOnClose = function () {
          bookingFormElement.reset();
          // Re-set default destination summary after reset
          if (destinationSelect) {
            updateBookingSummary(destinationSelect.value);
          } else {
            updateBookingSummary('Bali');
          }
          modalOverlay.removeEventListener('click', formResetOnClose);
          if (closeModalBtn) closeModalBtn.removeEventListener('click', formResetOnClose);
        };
        
        modalOverlay.addEventListener('click', function onOverlayClick(e) {
          if (e.target === modalOverlay) {
            formResetOnClose();
            modalOverlay.removeEventListener('click', onOverlayClick);
            if (closeModalBtn) closeModalBtn.removeEventListener('click', onOverlayClick);
          }
        });
        if (closeModalBtn) {
          closeModalBtn.addEventListener('click', function onClose() {
            formResetOnClose();
            closeModalBtn.removeEventListener('click', onClose);
            if (modalOverlay) modalOverlay.removeEventListener('click', onOverlayClick);
          }, { once: true });
        }
      });
    }

    /* --- Package detail page rendering (kept for cross-page compatibility) --- */
    const packageTitle = document.getElementById('packageTitle');
    const packageSubtitle = document.getElementById('packageSubtitle');
    const packagePrice = document.getElementById('packagePrice');
    const packageDuration = document.getElementById('packageDuration');
    const packageDiscount = document.getElementById('packageDiscount');
    const packageIncludes = document.getElementById('packageIncludes');
    const packageFeatures = document.getElementById('packageFeatures');
    const packageDescription = document.getElementById('packageDescription');
    const packageHighlights = document.getElementById('packageHighlights');
    const bookNowButton = document.getElementById('bookNowButton');
    const detailDestination = document.getElementById('detailDestination');
    const detailPrice = document.getElementById('detailPrice');
    const detailDuration = document.getElementById('detailDuration');
    const detailBoard = document.getElementById('detailBoard');
    const detailGroup = document.getElementById('detailGroup');

    if (packageTitle) {
      const params = new URLSearchParams(window.location.search);
      const selected = params.get('package') || 'Bali';
      const detail = packageData[selected] || packageData.Bali;

      packageTitle.textContent = detail.title;
      packageSubtitle.textContent = detail.subtitle;
      packagePrice.textContent = detail.price;
      packageDuration.textContent = `Duration: ${detail.duration}`;
      if (packageIncludes) packageIncludes.textContent = `Includes hotel, transfers and local experiences for a smooth stay in ${detail.title}.`;
      if (detailDestination) detailDestination.textContent = detail.title;
      if (detailPrice) detailPrice.textContent = detail.price;
      if (detailDuration) detailDuration.textContent = detail.duration;
      if (detailBoard) detailBoard.textContent = detail.board;
      if (detailGroup) detailGroup.textContent = detail.group;
      if (packageDescription) packageDescription.textContent = detail.description;
      if (packageDiscount) {
        packageDiscount.textContent = detail.discount || '';
        packageDiscount.style.display = detail.discount ? 'block' : 'none';
      }

      if (packageFeatures) {
        packageFeatures.innerHTML = detail.features.map(function (item) {
          return `<li>${item}</li>`;
        }).join('');
      }

      if (packageHighlights) {
        packageHighlights.innerHTML = detail.highlights.map(function (item) {
          return `<li>${item}</li>`;
        }).join('');
      }

      if (bookNowButton) {
        bookNowButton.href = `booking.html?package=${encodeURIComponent(selected)}`;
      }
    }

    /* --- Card hover: subtle image zoom via JS class (preserve) --- */
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('mouseenter', function () {
        const img = card.querySelector('.card-img');
        if (img) img.style.transform = 'scale(1.04)';
      });
      card.addEventListener('mouseleave', function () {
        const img = card.querySelector('.card-img');
        if (img) img.style.transform = 'scale(1)';
      });
    });

    document.querySelectorAll('.card-img').forEach(function (img) {
      img.style.transition = 'transform 0.4s ease';
    });

    /* --- Scroll-reveal: fade elements in as they enter view --- */
    function revealOnScroll() {
      const elements = document.querySelectorAll('.card, .why-card, .review, .booking-card, .package-card, .package-cta-card');
      elements.forEach(function (el) {
        const rect = el.getBoundingClientRect();
        const inView = rect.top < window.innerHeight - 60;
        if (inView && !el.classList.contains('revealed')) {
          el.classList.add('revealed');
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }
      });
    }

    const revealTargets = document.querySelectorAll('.card, .why-card, .review, .booking-card, .package-card, .package-cta-card');
    if (revealTargets.length) {
      revealTargets.forEach(function (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      });
    }

    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('load', revealOnScroll);