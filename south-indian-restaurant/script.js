/* ============================================
   NAMMA UNAVAGAM — JavaScript
   ============================================ */

// ====== Menu Data ======
const menuData = {
    breakfast: [
        { name: "Masala Dosa", desc: "Crispy golden crepe with spiced potato filling", price: "₹120", tags: ["veg", "popular"] },
        { name: "Idli & Vada Combo", desc: "Soft steamed rice cakes with crispy medu vada", price: "₹90", tags: ["veg"] },
        { name: "Pongal", desc: "Creamy rice & lentil dish tempered with pepper & cumin", price: "₹100", tags: ["veg"] },
        { name: "Ghee Roast Dosa", desc: "Extra crispy dosa drenched in aromatic ghee", price: "₹150", tags: ["veg", "popular"] },
        { name: "Rava Uttapam", desc: "Semolina pancake loaded with onions, tomatoes & chilies", price: "₹110", tags: ["veg"] },
        { name: "Medu Vada", desc: "Crispy lentil fritters with sambar & chutney", price: "₹80", tags: ["veg"] },
        { name: "Appam & Stew", desc: "Lace-edged rice pancake with coconut vegetable stew", price: "₹160", tags: ["veg"] },
        { name: "Poori Masala", desc: "Fluffy fried bread with aromatic potato curry", price: "₹100", tags: ["veg"] },
    ],
    mains: [
        { name: "Chettinad Chicken Curry", desc: "Fiery curry with hand-ground Chettinad masala", price: "₹280", tags: ["spicy", "popular"] },
        { name: "Kerala Fish Curry", desc: "Malabar fish curry in coconut & kokum gravy", price: "₹320", tags: ["spicy"] },
        { name: "Sambar Rice", desc: "Classic lentil stew over steamed rice, tempered to perfection", price: "₹140", tags: ["veg"] },
        { name: "Banana Leaf Thali", desc: "Grand vegetarian feast with 12 accompaniments", price: "₹350", tags: ["veg", "popular"] },
        { name: "Nellore Fish Fry", desc: "Crispy spice-crusted fish fillet, Andhra style", price: "₹290", tags: ["spicy"] },
        { name: "Mysore Masala Dosa", desc: "Dosa slathered with spicy red chutney inside", price: "₹160", tags: ["veg", "spicy"] },
        { name: "Avial", desc: "Mixed vegetables in coconut-yogurt gravy, Kerala style", price: "₹180", tags: ["veg"] },
        { name: "Egg Kothu Parotta", desc: "Shredded parotta tossed with eggs and spicy gravy", price: "₹200", tags: ["spicy"] },
    ],
    biryanis: [
        { name: "Chettinad Chicken Biryani", desc: "Dum-cooked with whole spices & saffron threads", price: "₹320", tags: ["popular"] },
        { name: "Ambur Mutton Biryani", desc: "Legendary Ambur-style biryani with tender mutton", price: "₹380", tags: ["popular"] },
        { name: "Dindigul Biryani", desc: "Spicy, tangy biryani with small-grain seeraga samba rice", price: "₹300", tags: ["spicy"] },
        { name: "Vegetable Biryani", desc: "Fragrant mixed vegetable biryani with mint raita", price: "₹220", tags: ["veg"] },
        { name: "Prawn Biryani", desc: "Coastal biryani with succulent jumbo prawns", price: "₹420", tags: ["popular"] },
        { name: "Hyderabadi Dum Biryani", desc: "Slow-cooked in sealed pot with layers of meat & rice", price: "₹360", tags: ["popular"] },
    ],
    beverages: [
        { name: "Madras Filter Coffee", desc: "Traditional degree coffee in brass tumbler & davara", price: "₹60", tags: ["popular"] },
        { name: "Masala Chai", desc: "Spice-infused tea with ginger, cardamom & clove", price: "₹50", tags: [] },
        { name: "Rose Milk", desc: "Chilled milk with house-made rose syrup & basil seeds", price: "₹80", tags: [] },
        { name: "Buttermilk (Neer Mor)", desc: "Spiced yogurt drink with curry leaves & ginger", price: "₹50", tags: ["veg", "popular"] },
        { name: "Jigarthanda", desc: "Madurai's legendary chilled milk drink with almond gum & ice cream", price: "₹120", tags: ["popular"] },
        { name: "Fresh Sugarcane Juice", desc: "Pressed-to-order sugarcane with ginger & lime", price: "₹70", tags: ["veg"] },
    ]
};

// ====== DOM Elements ======
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const menuGrid = document.getElementById('menuGrid');
const backToTop = document.getElementById('backToTop');
const preloader = document.getElementById('preloader');

// ====== Preloader ======
window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.classList.add('loaded');
        document.body.style.overflow = '';
        initAnimations();
        animateCounters();
    }, 1500);
});

document.body.style.overflow = 'hidden';

// ====== Custom Cursor ======
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function updateCursor() {
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    followerX += (mouseX - followerX) * 0.08;
    followerY += (mouseY - followerY) * 0.08;

    if (cursor) {
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
    }
    if (cursorFollower) {
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';
    }
    requestAnimationFrame(updateCursor);
}
updateCursor();

// Hover effect on interactive elements
document.addEventListener('DOMContentLoaded', () => {
    const hoverTargets = document.querySelectorAll('a, button, .menu-item, .gallery-item, .specialty-card, .testimonial-card, .feature');
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor?.classList.add('hovering');
            cursorFollower?.classList.add('hovering');
        });
        el.addEventListener('mouseleave', () => {
            cursor?.classList.remove('hovering');
            cursorFollower?.classList.remove('hovering');
        });
    });
});

// ====== Navigation ======
// Scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Navbar background
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Back to top button
    if (scrollY > 600) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }

    // Active nav link based on section
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const top = section.offsetTop - 150;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        if (scrollY >= top && scrollY < top + height) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === id) {
                    link.classList.add('active');
                }
            });
        }
    });

    lastScroll = scrollY;
});

// Mobile nav toggle
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close mobile nav on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// Back to top
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ====== Hero Particles ======
function createParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('hero-particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (4 + Math.random() * 4) + 's';
        particle.style.width = (2 + Math.random() * 3) + 'px';
        particle.style.height = particle.style.width;
        particle.style.opacity = 0.3 + Math.random() * 0.5;
        container.appendChild(particle);
    }
}
createParticles();

// ====== Counter Animation ======
function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out quad
            const eased = 1 - (1 - progress) * (1 - progress);
            const value = Math.floor(eased * target);
            
            if (target >= 10000) {
                counter.textContent = (value / 1000).toFixed(0) + 'K';
            } else {
                counter.textContent = value;
            }

            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    });
}

// ====== Menu ======
function renderMenu(category) {
    const items = menuData[category] || [];
    menuGrid.innerHTML = '';

    items.forEach((item, i) => {
        const el = document.createElement('div');
        el.classList.add('menu-item');
        el.style.animationDelay = (i * 50) + 'ms';
        
        const tagsHTML = item.tags.map(tag => 
            `<span class="menu-tag ${tag}">${tag === 'veg' ? '🟢 Veg' : tag === 'spicy' ? '🌶️ Spicy' : '⭐ Popular'}</span>`
        ).join('');

        el.innerHTML = `
            <div class="menu-item-info">
                <div class="menu-item-name">${item.name}</div>
                <div class="menu-item-desc">${item.desc}</div>
                <div class="menu-item-tags">${tagsHTML}</div>
            </div>
            <div class="menu-item-price">${item.price}</div>
        `;
        menuGrid.appendChild(el);
    });

    // Re-attach hover for cursor
    const newItems = document.querySelectorAll('.menu-item');
    newItems.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor?.classList.add('hovering');
            cursorFollower?.classList.add('hovering');
        });
        el.addEventListener('mouseleave', () => {
            cursor?.classList.remove('hovering');
            cursorFollower?.classList.remove('hovering');
        });
    });
}

// Menu tab switching
document.querySelectorAll('.menu-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Fade out, switch, fade in
        menuGrid.style.opacity = '0';
        menuGrid.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            renderMenu(tab.getAttribute('data-category'));
            requestAnimationFrame(() => {
                menuGrid.style.transition = 'all 0.5s cubic-bezier(0.19, 1, 0.22, 1)';
                menuGrid.style.opacity = '1';
                menuGrid.style.transform = 'translateY(0)';
            });
        }, 300);
    });
});

// Initial render
renderMenu('breakfast');

// ====== Scroll Animations ======
function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, parseInt(delay));
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });
}

// ====== Smooth Scroll for anchors ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const position = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top: position, behavior: 'smooth' });
        }
    });
});

// ====== Form Handling ======
const form = document.getElementById('reservationForm');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('submitBtn');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<span>Reserving...</span>';
        btn.style.pointerEvents = 'none';
        
        setTimeout(() => {
            btn.innerHTML = '<span>✓ Reserved Successfully!</span>';
            btn.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.style.pointerEvents = '';
                form.reset();
            }, 3000);
        }, 1500);
    });
}

// ====== Parallax on Scroll ======
window.addEventListener('scroll', () => {
    const parallaxBg = document.querySelector('.parallax-bg');
    if (parallaxBg) {
        const section = parallaxBg.closest('.parallax-quote');
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const speed = 0.3;
            const yPos = (rect.top * speed);
            parallaxBg.style.transform = `translateY(${yPos}px)`;
        }
    }
});

// ====== Tilt effect on specialty cards ======
const tiltCards = document.querySelectorAll('.specialty-card');
tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
});

// ====== Gallery lightbox (simple) ======
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (!img) return;
        
        const lightbox = document.createElement('div');
        lightbox.style.cssText = `
            position: fixed; inset: 0; z-index: 10000; 
            background: rgba(0,0,0,0.95); 
            display: flex; align-items: center; justify-content: center;
            cursor: pointer; animation: fadeIn 0.3s ease;
            backdrop-filter: blur(10px);
        `;
        
        const lbImg = document.createElement('img');
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lbImg.style.cssText = `
            max-width: 90vw; max-height: 90vh; object-fit: contain;
            border-radius: 8px; box-shadow: 0 20px 60px rgba(0,0,0,0.5);
            animation: scaleIn 0.4s cubic-bezier(0.19, 1, 0.22, 1);
        `;
        
        // Close button
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '✕';
        closeBtn.style.cssText = `
            position: absolute; top: 20px; right: 20px;
            width: 40px; height: 40px; border-radius: 50%;
            background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2);
            color: white; font-size: 18px; cursor: pointer;
            display: flex; align-items: center; justify-content: center;
            transition: background 0.3s;
        `;
        closeBtn.addEventListener('mouseenter', () => closeBtn.style.background = 'rgba(255,255,255,0.2)');
        closeBtn.addEventListener('mouseleave', () => closeBtn.style.background = 'rgba(255,255,255,0.1)');
        
        lightbox.appendChild(lbImg);
        lightbox.appendChild(closeBtn);
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        const closeLightbox = () => {
            lightbox.style.opacity = '0';
            setTimeout(() => {
                lightbox.remove();
                document.body.style.overflow = '';
            }, 300);
        };
        
        lightbox.addEventListener('click', (e) => {
            if (e.target !== lbImg) closeLightbox();
        });
        closeBtn.addEventListener('click', closeLightbox);
        document.addEventListener('keydown', function handler(e) {
            if (e.key === 'Escape') {
                closeLightbox();
                document.removeEventListener('keydown', handler);
            }
        });
    });
});

// Inject keyframe animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes scaleIn { from { transform: scale(0.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
`;
document.head.appendChild(style);
