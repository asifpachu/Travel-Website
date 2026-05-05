/*==================== SHOW MENU ====================*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))


/*==================== CHANGE BACKGROUND HEADER ====================*/
function scrollHeader(){
    const header = document.getElementById('header')
    // When the scroll is greater than 100 viewport height, add the scroll-header class to the header tag
    if(this.scrollY >= 100) header.classList.add('scroll-header'); else header.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)

/*==================== SWIPER DISCOVER ====================*/
let swiper = new Swiper(".discover__container", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    loop: true,
    spaceBetween: 32,
    coverflowEffect: {
        rotate: 0,
    },
})

/*==================== VIDEO ====================*/
const videoFile = document.getElementById('video-file'),
      videoButton = document.getElementById('video-button'),
      videoIcon = document.getElementById('video-icon')

function playPause(){ 
    if (videoFile.paused){
        // Play video
        videoFile.play()
        // We change the icon
        videoIcon.classList.add('ri-pause-line')
        videoIcon.classList.remove('ri-play-line')
    }
    else {
        // Pause video
        videoFile.pause(); 
        // We change the icon
        videoIcon.classList.remove('ri-pause-line')
        videoIcon.classList.add('ri-play-line')

    }
}
videoButton.addEventListener('click', playPause)

function finalVideo(){
    // Video ends, icon change
    videoIcon.classList.remove('ri-pause-line')
    videoIcon.classList.add('ri-play-line')
}
// ended, when the video ends
videoFile.addEventListener('ended', finalVideo)


/*==================== SHOW SCROLL UP ====================*/ 
function scrollUp(){
    const scrollUp = document.getElementById('scroll-up');
    // When the scroll is higher than 200 viewport height, add the show-scroll class to the a tag with the scroll-top class
    if(this.scrollY >= 200) scrollUp.classList.add('show-scroll'); else scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

function scrollActive(){
    const scrollY = window.pageYOffset

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight
        const sectionTop = current.offsetTop - 50;
        sectionId = current.getAttribute('id')

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active-link')
        }else{
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)

/*==================== SCROLL REVEAL ANIMATION ====================*/
const sr = ScrollReveal({
    distance: '60px',
    duration: 2800,
    // reset: true,
})


sr.reveal(`.home__data, .home__social-link, .home__info,
           .discover__container,
           .experience__data, .experience__overlay,
           .place__card,
           .sponsor__content,
           .footer__data, .footer__rights`,{
    origin: 'top',
    interval: 100,
})

sr.reveal(`.about__data, 
           .video__description,
           .subscribe__description`,{
    origin: 'left',
})

sr.reveal(`.about__img-overlay, 
           .video__content,
           .subscribe__form`,{
    origin: 'right',
    interval: 100,
})

/*==================== DARK LIGHT THEME ====================*/ 
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'ri-sun-line'

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line'

// We validate if the user previously chose a topic
if (selectedTheme) {
  // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the dark
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  themeButton.classList[selectedIcon === 'ri-moon-line' ? 'add' : 'remove'](iconTheme)
}

// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', () => {
    // Add or remove the dark / icon theme
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)
    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})

/*==================== BOOKING FUNCTIONALITY ====================*/
const bookingModal = document.getElementById('bookingModal');
const closeModal = document.getElementById('closeModal');
const bookingForm = document.getElementById('bookingForm');
const bookBtns = document.querySelectorAll('.book-btn');
let currentDestination = '';
let currentPrice = 0;

// Open modal
bookBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        currentDestination = btn.dataset.destination;
        currentPrice = parseInt(btn.dataset.price);
        
        document.getElementById('bookingDestination').textContent = currentDestination;
        document.getElementById('bookingPrice').textContent = `$${currentPrice}`;
        document.getElementById('summaryDestination').textContent = currentDestination;
        document.getElementById('summaryPrice').textContent = `$${currentPrice}`;
        
        bookingModal.classList.add('modal-active');
        document.body.style.overflow = 'hidden';
    });
});

// Close modal
closeModal.addEventListener('click', () => {
    bookingModal.classList.remove('modal-active');
    document.body.style.overflow = 'auto';
    bookingForm.reset();
});

// Close modal when clicking outside
bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) {
        bookingModal.classList.remove('modal-active');
        document.body.style.overflow = 'auto';
        bookingForm.reset();
    }
});

// Update booking summary
const guestsSelect = document.getElementById('guests');
if(guestsSelect) {
    guestsSelect.addEventListener('change', () => {
        document.getElementById('summaryGuests').textContent = guestsSelect.value + ' Guest' + (guestsSelect.value > 1 ? 's' : '');
    });
}

// Handle booking form submission
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const booking = {
        id: Date.now(),
        destination: currentDestination,
        price: currentPrice,
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        checkIn: document.getElementById('checkIn').value,
        checkOut: document.getElementById('checkOut').value,
        guests: document.getElementById('guests').value,
        roomType: document.getElementById('roomType').value,
        specialRequest: document.getElementById('specialRequest').value,
        paymentMethod: document.querySelector('input[name="payment"]:checked').value,
        bookingDate: new Date().toLocaleString(),
        status: 'Confirmed'
    };
    
    // Save to localStorage
    let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    // Show success message
    alert(`✓ Booking Confirmed!\n\nDestination: ${booking.destination}\nName: ${booking.fullName}\nEmail: ${booking.email}\n\nCheck your email for confirmation details.`);
    
    // Log booking
    console.log('New Booking:', booking);
    console.log('All Bookings:', JSON.parse(localStorage.getItem('bookings')));
    
    // Close modal
    bookingModal.classList.remove('modal-active');
    document.body.style.overflow = 'auto';
    bookingForm.reset();
});

// Contact form handling
const contactForms = document.querySelectorAll('.contact__form');
contactForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const message = {
            id: Date.now(),
            name: form.querySelector('input[type="text"]').value,
            email: form.querySelector('input[type="email"]').value,
            message: form.querySelector('textarea').value,
            date: new Date().toLocaleString()
        };
        
        // Save to localStorage
        let messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
        messages.push(message);
        localStorage.setItem('contactMessages', JSON.stringify(messages));
        
        alert('✓ Message Sent!\n\nThank you for contacting us. We will respond to your email soon.');
        console.log('New Contact Message:', message);
        
        form.reset();
    });
});

/*==================== NEWSLETTER SUBSCRIPTION ====================*/
const subscribeForm = document.querySelector('.subscribe__form');
if(subscribeForm) {
    subscribeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = subscribeForm.querySelector('input[type="text"]').value;
        const subscriber = {
            id: Date.now(),
            email: email,
            subscriptionDate: new Date().toLocaleString()
        };
        
        // Save to localStorage
        let subscribers = JSON.parse(localStorage.getItem('subscribers')) || [];
        subscribers.push(subscriber);
        localStorage.setItem('subscribers', JSON.stringify(subscribers));
        
        alert('✓ Successfully subscribed!\n\nYou will receive a 30% discount on your first booking.\nCheck your email for the discount code.');
        console.log('New Subscriber:', subscriber);
        
        subscribeForm.reset();
    });
}