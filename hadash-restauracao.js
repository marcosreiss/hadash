// ==============================================
// HADASH RESTAURAÇÃO - JAVASCRIPT INTERATIVO
// ==============================================

// ==============================================
// 1. FAQ ACCORDION
// ==============================================
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq__item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq__question');

        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Fecha todos os outros itens
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });

                // Toggle o item atual
                if (isActive) {
                    item.classList.remove('active');
                } else {
                    item.classList.add('active');
                }
            });
        }
    });
});

// ==============================================
// 2. ANIMAÇÕES AO SCROLL (FADE-IN)
// ==============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Elementos para animar
const animateOnScroll = [
    '.problem__card',
    '.solution__pillar',
    '.value-stack__item',
    '.social-proof__card',
    '.how-it-works__step',
    '.floor-types__card',
    '.faq__item'
];

document.addEventListener('DOMContentLoaded', () => {
    animateOnScroll.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            el.classList.add('fade-in');
            observer.observe(el);
        });
    });
});

// ==============================================
// 3. SMOOTH SCROLL PARA LINKS ÂNCORA
// ==============================================
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href === '#' || href === '') {
                return;
            }

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ==============================================
// 4. CONTADOR ANIMADO (NÚMEROS)
// ==============================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

const badgeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const numberElement = entry.target.querySelector('.badge-circle__number');

            if (numberElement && !numberElement.classList.contains('counted')) {
                numberElement.classList.add('counted');
                const text = numberElement.textContent.trim();
                const cleanText = text.replace('+', '');

                if (!isNaN(cleanText)) {
                    const target = parseInt(cleanText);
                    numberElement.textContent = '0';
                    animateCounter(numberElement, target, 2000);

                    if (text.includes('+')) {
                        setTimeout(() => {
                            numberElement.textContent = target + '+';
                        }, 2100);
                    }
                }

                badgeObserver.unobserve(entry.target);
            }
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const badges = document.querySelectorAll('.badge-circle');
    badges.forEach(badge => badgeObserver.observe(badge));
});

// ==============================================
// 5. SCROLL TO TOP BUTTON
// ==============================================
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'scroll-to-top';
    button.setAttribute('aria-label', 'Voltar ao topo');

    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: #D95D39;
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s, visibility 0.3s, transform 0.3s;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;

    document.body.appendChild(button);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });

    button.addEventListener('mouseenter', () => {
        button.style.transform = 'scale(1.1)';
    });

    button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1)';
    });

    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Descomente a linha abaixo para ativar o botão
// document.addEventListener('DOMContentLoaded', createScrollToTopButton);

// ==============================================
// 6. RIPPLE EFFECT EM BOTÕES
// ==============================================
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.btn').forEach(button => {
        button.style.position = 'relative';
        button.style.overflow = 'hidden';

        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
                transform: scale(0);
                animation: ripple-animation 0.6s ease-out;
            `;

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });
});

// Adicionar keyframe da animação
if (!document.querySelector('#ripple-animation-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-animation-style';
    style.textContent = `
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ==============================================
// 7. WHATSAPP ANALYTICS
// ==============================================
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', () => {
            // Google Analytics
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    'event_category': 'WhatsApp',
                    'event_label': 'CTA Click',
                    'value': 1
                });
            }

            // Facebook Pixel
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Contact');
            }

            console.log('WhatsApp CTA clicked');
        });
    });
});

// ==============================================
// 8. LAZY LOADING DE IMAGENS
// ==============================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    });
}

// ==============================================
// 9. DEBOUNCE UTILITY
// ==============================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

window.addEventListener('resize', debounce(() => {
    console.log('Window resized');
}, 250));

// ==============================================
// 10. LOG DE INICIALIZAÇÃO
// ==============================================
console.log('%c🚀 Hadash Restauração - Landing Page Carregada!', 'color: #D95D39; font-size: 16px; font-weight: bold;');
console.log('%c20 anos transformando pisos velhos em pisos novos', 'color: #1A3A52; font-size: 12px;');
console.log('%cWhatsApp: (11) 94330-8380', 'color: #C9A961; font-size: 12px;');
