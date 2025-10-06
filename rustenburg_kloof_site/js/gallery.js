// Gallery Lightbox functionality
document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    document.body.appendChild(lightbox);

    // Create lightbox elements
    const lightboxContent = document.createElement('div');
    lightboxContent.className = 'lightbox-content';
    
    const lightboxImage = document.createElement('img');
    const lightboxCaption = document.createElement('p');
    const prevButton = document.createElement('button');
    const nextButton = document.createElement('button');
    const closeButton = document.createElement('button');

    prevButton.className = 'lightbox-nav prev';
    nextButton.className = 'lightbox-nav next';
    closeButton.className = 'lightbox-close';

    prevButton.innerHTML = '&#10094;';
    nextButton.innerHTML = '&#10095;';
    closeButton.innerHTML = '×';

    lightboxContent.appendChild(prevButton);
    lightboxContent.appendChild(lightboxImage);
    lightboxContent.appendChild(nextButton);
    lightboxContent.appendChild(closeButton);
    lightboxContent.appendChild(lightboxCaption);
    lightbox.appendChild(lightboxContent);

    let currentImageIndex = 0;

    // Open lightbox
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            currentImageIndex = index;
            updateLightboxImage();
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close lightbox
    closeButton.addEventListener('click', () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Navigate through images
    prevButton.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
        updateLightboxImage();
    });

    nextButton.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
        updateLightboxImage();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
        if (e.key === 'ArrowLeft') {
            currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
            updateLightboxImage();
        }
        if (e.key === 'ArrowRight') {
            currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
            updateLightboxImage();
        }
    });

    function updateLightboxImage() {
        const currentItem = galleryItems[currentImageIndex];
        const img = currentItem.querySelector('img');
        const caption = currentItem.querySelector('figcaption');
        
        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;
        lightboxCaption.textContent = caption.textContent;

        // Preload next image
        if (currentImageIndex < galleryItems.length - 1) {
            const nextImg = new Image();
            nextImg.src = galleryItems[currentImageIndex + 1].querySelector('img').src;
        }
    }

    // Add lazy loading to gallery images
    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.loading = 'lazy';
    });
});
