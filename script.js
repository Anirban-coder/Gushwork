document.addEventListener('DOMContentLoaded', () => {
    
    // --- Sticky Header Logic ---
    const stickyHeader = document.getElementById('sticky-header');
    const heroSection = document.getElementById('hero');
    
    if (stickyHeader && heroSection) {
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;

            // Show sticky header if scrolled past hero section and scrolling down
            // Hide if scrolling up
            if (currentScrollY > heroBottom) {
                if (currentScrollY > lastScrollY) {
                    // Scrolling down - show
                    stickyHeader.classList.add('visible');
                } else {
                    // Scrolling up - hide
                    stickyHeader.classList.remove('visible');
                }
            } else {
                // Above hero bottom - hide
                stickyHeader.classList.remove('visible');
            }
            
            lastScrollY = currentScrollY;
        }, { passive: true });
    }

    // --- FAQ Accordion Logic ---
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = header.nextElementSibling;
            const isActive = item.classList.contains('active');

            // Close all other accordions
            document.querySelectorAll('.accordion-item').forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.accordion-content').style.maxHeight = null;
            });

            // Toggle current accordion
            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // --- Image Carousel Logic ---
    const mainImage = document.getElementById('main-carousel-image');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (mainImage && thumbnails.length > 0) {
        let currentIndex = 0;
        
        const updateMainImage = (index) => {
            // Update active class on thumbnails
            thumbnails.forEach(t => t.classList.remove('active'));
            thumbnails[index].classList.add('active');
            
            // Update main image src
            mainImage.src = thumbnails[index].src;
            
            // Update zoom preview background image
            if (zoomPreview) {
                zoomPreview.style.backgroundImage = `url(${mainImage.src})`;
            }
        };

        // Thumbnail click
        thumbnails.forEach((thumbnail, index) => {
            thumbnail.addEventListener('click', () => {
                currentIndex = index;
                updateMainImage(currentIndex);
            });
        });

        // Arrow click
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex === 0) ? thumbnails.length - 1 : currentIndex - 1;
                updateMainImage(currentIndex);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex === thumbnails.length - 1) ? 0 : currentIndex + 1;
                updateMainImage(currentIndex);
            });
        }
    }

    // --- Image Zoom Logic ---
    const zoomContainer = document.getElementById('zoom-container');
    const zoomLens = document.getElementById('zoom-lens');
    const zoomPreview = document.getElementById('zoom-preview');
    
    // Only enable zoom functionality on desktop (checking width)
    if (zoomContainer && zoomLens && zoomPreview && window.innerWidth > 1024) {
        
        // Initial setup for zoom background
        zoomPreview.style.backgroundImage = `url(${mainImage.src})`;
        // The background size needs to be larger than the preview box to create a zoom effect.
        // Assuming a 2x or 3x zoom relative to the main image dimensions.
        const zoomRatio = 2.5; 
        
        zoomContainer.addEventListener('mouseenter', () => {
            zoomPreview.style.backgroundImage = `url(${mainImage.src})`;
            
            // Calculate and set background size based on image dimensions and ratio
            const imgWidth = mainImage.width;
            const imgHeight = mainImage.height;
            zoomPreview.style.backgroundSize = `${imgWidth * zoomRatio}px ${imgHeight * zoomRatio}px`;
        });

        zoomContainer.addEventListener('mousemove', (e) => {
            // Get position of the container
            const rect = zoomContainer.getBoundingClientRect();
            
            // Get cursor coordinates relative to the image container
            let x = e.clientX - rect.left;
            let y = e.clientY - rect.top;
            
            // Prevent lens from going outside the image
            const lensWidth = zoomLens.offsetWidth;
            const lensHeight = zoomLens.offsetHeight;
            
            // Adjust x and y so they represent the center of the lens
            x = x - (lensWidth / 2);
            y = y - (lensHeight / 2);
            
            // Constrain x and y
            if (x > mainImage.width - lensWidth) x = mainImage.width - lensWidth;
            if (x < 0) x = 0;
            if (y > mainImage.height - lensHeight) y = mainImage.height - lensHeight;
            if (y < 0) y = 0;
            
            // Set position of the lens
            zoomLens.style.left = `${x}px`;
            zoomLens.style.top = `${y}px`;
            
            // Move the background in the preview to match the lens position
            // We multiply by zoom ratio to translate the small lens movement to large background movement
            const bgPosX = x * zoomRatio;
            const bgPosY = y * zoomRatio;
            
            zoomPreview.style.backgroundPosition = `-${bgPosX}px -${bgPosY}px`;
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
