document.addEventListener('DOMContentLoaded', () => {
    const galleryContainer = document.querySelector('.gallery-container');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const captionTitle = document.getElementById('caption-title');
    const captionText = document.getElementById('caption-text');
    const closeBtn = document.querySelector('.close-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const categoryButtons = document.querySelectorAll('.category-btn');

    // Data for 6 unique source images
    const sourceImages = [
        { src: 'gallery_image_1.png', category: 'Abstract', title: 'Nebula Dreams' },
        { src: 'gallery_image_2.png', category: 'Urban', title: 'Neon Tokyo' },
        { src: 'gallery_image_3.png', category: 'Nature', title: 'Morning Dew' },
        { src: 'gallery_image_4.png', category: 'Urban', title: 'Marble Void' },
        { src: 'gallery_image_5.png', category: 'Urban', title: 'Warm Moments' },
        { src: 'gallery_image_6.png', category: 'Nature', title: 'Golden Peak' }
    ];

    // Generate 100 Gallery Items
    let galleryData = [];
    for (let i = 0; i < 100; i++) {
        const randomSource = sourceImages[Math.floor(Math.random() * sourceImages.length)];
        galleryData.push({
            id: i,
            src: randomSource.src,
            category: randomSource.category,
            title: `${randomSource.title} ${i + 1}`, // Unique title
            desc: `Gallery item #${i + 1} - ${randomSource.category} Collection`
        });
    }

    // Select category description elements
    const categoryTitle = document.querySelector('#category-description h2');
    const categoryDesc = document.querySelector('#category-description p');

    // Category Info
    const categoryInfo = {
        'All': {
            title: 'All Collections',
            desc: 'Explore our complete library of 100 unique visions, spanning from deep space to the heart of the city.'
        },
        'Abstract': {
            title: 'Abstract Dimensions',
            desc: 'Dive into a world of vibrant colors, fluid shapes, and surreal digital landscapes that challenge reality.'
        },
        'Urban': {
            title: 'Urban Pulse',
            desc: 'Feel the rhythm of the city with neon-lit streets, towering skyscrapers, and intimate coffee shop moments.'
        },
        'Nature': {
            title: 'Wild Serenity',
            desc: 'Reconnect with the earth through breathtaking mountain peaks, lush forests, and delicate macro details.'
        }
    };

    let filteredData = [...galleryData];
    let currentIndex = 0;

    // Render Gallery
    function renderGallery(items) {
        galleryContainer.innerHTML = ''; // Clear existing

        if (items.length === 0) {
            galleryContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No images found.</p>';
            return;
        }

        items.forEach((item, index) => {
            const div = document.createElement('div');
            div.classList.add('gallery-item');
            div.setAttribute('data-id', item.id);
            div.style.animationDelay = `${Math.min(index * 0.03, 1)}s`;
            // Add fade in animation
            div.style.animation = `fadeInUp 0.6s ease forwards ${Math.min(index * 0.03, 1)}s`;
            div.style.opacity = '0';

            div.innerHTML = `
                <img src="${item.src}" alt="${item.title}" loading="lazy">
                <div class="overlay">
                    <h3>${item.title}</h3>
                    <p>${item.category}</p>
                </div>
            `;

            div.addEventListener('click', () => {
                const clickedIndex = filteredData.findIndex(d => d.id === item.id);
                openLightbox(clickedIndex);
            });

            galleryContainer.appendChild(div);
        });
    }

    // Initialize
    renderGallery(filteredData);

    // Category Filtering
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            // Update Description
            if (categoryInfo[category]) {
                categoryTitle.textContent = categoryInfo[category].title;
                categoryDesc.textContent = categoryInfo[category].desc;

                // Re-trigger animation
                const descSection = document.getElementById('category-description');
                descSection.style.animation = 'none';
                descSection.offsetHeight; /* trigger reflow */
                descSection.style.animation = 'fadeIn 0.5s ease';
            }

            if (category === 'All') {
                filteredData = [...galleryData];
            } else {
                filteredData = galleryData.filter(item => item.category === category);
            }

            currentIndex = 0;
            renderGallery(filteredData);
        });
    });

    // Lightbox Logic
    function openLightbox(index) {
        currentIndex = index;
        updateLightbox();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function updateLightbox() {
        if (filteredData.length === 0) return;
        const item = filteredData[currentIndex];

        // Add fade effect
        lightboxImg.style.opacity = 0;

        setTimeout(() => {
            lightboxImg.src = item.src;
            captionTitle.textContent = item.title;
            captionText.textContent = item.desc;
            lightboxImg.style.opacity = 1;
        }, 200);
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % filteredData.length;
        updateLightbox();
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + filteredData.length) % filteredData.length;
        updateLightbox();
    }

    // Event Listeners
    closeBtn.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
    });

    prevBtn.addEventListener('click', showPrev);
    nextBtn.addEventListener('click', showNext);
});
