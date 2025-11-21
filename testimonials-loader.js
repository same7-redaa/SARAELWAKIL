// Testimonials Dynamic Loader - Simple Grid from Firebase
import { db, collection, getDocs } from './firebase-config.js';

let testimonials = [];

function renderTestimonials() {
    const grid = document.querySelector('.testimonials-grid');
    if (!grid || testimonials.length === 0) return;
    
    grid.innerHTML = '';
    
    // Show first 4 testimonials in 2x2 grid
    const displayCount = Math.min(4, testimonials.length);
    
    for (let i = 0; i < displayCount; i++) {
        const testimonial = testimonials[i];
        
        const item = document.createElement('div');
        item.className = 'testimonial-item fade-up';
        item.style.transitionDelay = `${i * 0.1}s`;
        
        const img = document.createElement('img');
        img.src = testimonial.url;
        img.alt = testimonial.title || 'Success Story';
        img.loading = 'lazy';
        img.onerror = function() {
            this.src = 'https://via.placeholder.com/800x450?text=Success+Story';
        };
        
        item.appendChild(img);
        grid.appendChild(item);
    }
}

async function loadTestimonials() {
    const grid = document.querySelector('.testimonials-grid');
    
    if (!grid) {
        console.warn('Testimonials grid not found');
        return;
    }
    
    // Show loading
    grid.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; color: #fff; padding: 20px; font-size: 0.9rem;">جاري التحميل...</div>';
    
    try {
        const querySnapshot = await getDocs(collection(db, 'testimonials'));
        testimonials = [];
        
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            testimonials.push({
                id: doc.id,
                url: data.imageUrl || data.url,
                title: data.title || data.name || 'قصة نجاح',
                order: data.order || 0
            });
        });
        
        // Sort by order
        testimonials.sort((a, b) => a.order - b.order);
        
        console.log(`Loaded ${testimonials.length} testimonials`);
        
        // If no testimonials, show placeholder images
        if (testimonials.length === 0) {
            console.warn('No testimonials found, using placeholders');
            testimonials = [
                { url: 'heroo.jpeg', title: 'قصة نجاح 1', order: 0 },
                { url: 'heroo.jpeg', title: 'قصة نجاح 2', order: 1 },
                { url: 'heroo.jpeg', title: 'قصة نجاح 3', order: 2 },
                { url: 'heroo.jpeg', title: 'قصة نجاح 4', order: 3 }
            ];
        }
        
        renderTestimonials();
        
    } catch (error) {
        console.error('Error loading testimonials:', error);
        // Use placeholder images on error
        testimonials = [
            { url: 'heroo.jpeg', title: 'قصة نجاح 1', order: 0 },
            { url: 'heroo.jpeg', title: 'قصة نجاح 2', order: 1 },
            { url: 'heroo.jpeg', title: 'قصة نجاح 3', order: 2 },
            { url: 'heroo.jpeg', title: 'قصة نجاح 4', order: 3 }
        ];
        renderTestimonials();
    }
}

// Load on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadTestimonials);
} else {
    loadTestimonials();
}

// Also try loading after window is fully loaded
window.addEventListener('load', loadTestimonials);

// Expose function globally for manual refresh
window.refreshTestimonials = loadTestimonials;

export { loadTestimonials };
