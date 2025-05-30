// Language translations
const translations = {
    es: {
        'nav.features': 'Funcionalidades',
        'nav.how-it-works': 'Cómo Funciona',
        'nav.future': 'Futuro',
        'hero.title': 'Registra tus gastos con <span class="highlight">Inteligencia Artificial</span>',
        'hero.description': 'Solo habla, escribe o toma una foto de tu recibo. Budgea automáticamente categoriza y registra tus gastos usando IA avanzada.',
        'hero.download': 'Descargar App',
        'hero.audio': 'Audio',
        'hero.text': 'Texto',
        'hero.photo': 'Foto',
        'features.title': 'Funcionalidades Principales',
        'features.audio.title': 'Registro por Audio',
        'features.audio.description': 'Graba tu voz y automáticamente extraemos el monto, categoría y descripción usando OpenAI Whisper.',
        'features.text.title': 'Registro por Texto',
        'features.text.description': 'Escribe naturalmente como en un chat. Nuestro GPT-4 entiende y categoriza automáticamente.',
        'features.photo.title': 'Registro por Recibo',
        'features.photo.description': 'Toma una foto de tu recibo y automáticamente extraemos todos los datos usando OpenAI Vision.',
        'how-it-works.title': '¿Cómo Funciona?',
        'how-it-works.step1.title': 'Elige tu método',
        'how-it-works.step1.description': 'Habla, escribe o toma una foto de tu gasto',
        'how-it-works.step2.title': 'IA procesa automáticamente',
        'how-it-works.step2.description': 'Nuestra IA extrae monto, categoría y detalles',
        'how-it-works.step3.title': 'Confirma y guarda',
        'how-it-works.step3.description': 'Revisa los datos y guarda tu gasto en segundos',
        'testimonials.title': 'Lo Que Dicen Nuestros Usuarios',
        'testimonials.quote1': '"Budgea ha revolucionado la forma en que manejo mis gastos. Solo hablo y todo se registra automáticamente. ¡Increíble!"',
        'testimonials.role1': 'Emprendedora',
        'future.title': 'Próximamente',
        'future.projections.title': 'Proyecciones Inteligentes',
        'future.projections.description': 'Predicciones automáticas de tus gastos futuros basadas en tu historial y patrones de consumo.',
        'future.savings.title': 'Recomendaciones de Ahorro',
        'future.savings.description': 'IA personalizada que te ayuda a optimizar tus gastos y alcanzar tus metas financieras.',
        'future.goals.title': 'Metas Personalizadas',
        'future.goals.description': 'Define objetivos financieros y recibe estrategias personalizadas para alcanzarlos.',
        'cta.title': '¿Listo para revolucionar tus finanzas?',
        'cta.description': 'Únete a miles de usuarios que ya controlan sus gastos de forma inteligente',
        'cta.download': 'Descargar Gratis',
        'footer.privacy': 'Privacidad',
        'footer.terms': 'Términos',
        'footer.contact': 'Contacto',
        'footer.copyright': '© 2024 Budgea. Todos los derechos reservados.',
        'contact.title': 'Contacto',
        'contact.description': '¿Tienes alguna pregunta o comentario? Nos encantaría escucharte.',
        'contact.name': 'Nombre completo',
        'contact.email': 'Correo electrónico',
        'contact.phone': 'Número de celular',
        'contact.message': 'Mensaje',
        'contact.placeholder': '¿En qué podemos ayudarte?',
        'contact.cancel': 'Cancelar',
        'contact.send': 'Enviar Mensaje',
        'contact.success.title': '¡Mensaje enviado!',
        'contact.success.message': 'Gracias por contactarnos. Te responderemos lo antes posible.'
    },
    en: {
        'nav.features': 'Features',
        'nav.how-it-works': 'How It Works',
        'nav.future': 'Future',
        'hero.title': 'Track your expenses with <span class="highlight">Artificial Intelligence</span>',
        'hero.description': 'Just speak, type, or take a photo of your receipt. Budgea automatically categorizes and records your expenses using advanced AI.',
        'hero.download': 'Download App',
        'hero.audio': 'Audio',
        'hero.text': 'Text',
        'hero.photo': 'Photo',
        'features.title': 'Main Features',
        'features.audio.title': 'Audio Recording',
        'features.audio.description': 'Record your voice and we automatically extract amount, category, and description using OpenAI Whisper.',
        'features.text.title': 'Text Input',
        'features.text.description': 'Type naturally like in a chat. Our GPT-4 understands and categorizes automatically.',
        'features.photo.title': 'Receipt Scanning',
        'features.photo.description': 'Take a photo of your receipt and we automatically extract all data using OpenAI Vision.',
        'how-it-works.title': 'How Does It Work?',
        'how-it-works.step1.title': 'Choose your method',
        'how-it-works.step1.description': 'Speak, type, or take a photo of your expense',
        'how-it-works.step2.title': 'AI processes automatically',
        'how-it-works.step2.description': 'Our AI extracts amount, category, and details',
        'how-it-works.step3.title': 'Confirm and save',
        'how-it-works.step3.description': 'Review the data and save your expense in seconds',
        'testimonials.title': 'What Our Users Say',
        'testimonials.quote1': '"Budgea has revolutionized the way I manage my expenses. I just speak and everything gets recorded automatically. Amazing!"',
        'testimonials.role1': 'Entrepreneur',
        'future.title': 'Coming Soon',
        'future.projections.title': 'Smart Projections',
        'future.projections.description': 'Automatic predictions of your future expenses based on your history and consumption patterns.',
        'future.savings.title': 'Savings Recommendations',
        'future.savings.description': 'Personalized AI that helps you optimize your expenses and reach your financial goals.',
        'future.goals.title': 'Personalized Goals',
        'future.goals.description': 'Define financial objectives and receive personalized strategies to achieve them.',
        'cta.title': 'Ready to revolutionize your finances?',
        'cta.description': 'Join thousands of users who already control their expenses intelligently',
        'cta.download': 'Download Free',
        'footer.privacy': 'Privacy',
        'footer.terms': 'Terms',
        'footer.contact': 'Contact',
        'footer.copyright': '© 2024 Budgea. All rights reserved.',
        'contact.title': 'Contact',
        'contact.description': 'Do you have any questions or comments? We\'d love to hear from you.',
        'contact.name': 'Full name',
        'contact.email': 'Email address',
        'contact.phone': 'Phone number',
        'contact.message': 'Message',
        'contact.placeholder': 'How can we help you?',
        'contact.cancel': 'Cancel',
        'contact.send': 'Send Message',
        'contact.success.title': 'Message sent!',
        'contact.success.message': 'Thank you for contacting us. We will get back to you as soon as possible.'
    }
};

// Current language
let currentLang = 'es';

// DOM elements
let langButtons;
let elementsWithLangKeys;

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeLanguageSwitch();
    initializeAnimations();
    initializeSmoothScrolling();
    initializeNavbarScroll();
    initializePhoneSlider();
    initializeContactModal();
});

// Language switching functionality
function initializeLanguageSwitch() {
    langButtons = document.querySelectorAll('.lang-btn');
    elementsWithLangKeys = document.querySelectorAll('[data-lang-key]');
    
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            switchLanguage(lang);
        });
    });
}

function switchLanguage(lang) {
    currentLang = lang;
    
    // Update active button
    langButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
    
    // Update all text elements
    elementsWithLangKeys.forEach(element => {
        const key = element.getAttribute('data-lang-key');
        if (translations[lang] && translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });
    
    // Update document title and meta description
    if (lang === 'en') {
        document.title = 'Budgea - Your Smart Expense Assistant';
        document.querySelector('meta[name="description"]').setAttribute('content', 
            'Record your expenses automatically with AI. Audio, text or photos - Budgea makes it easy and fast.');
        document.documentElement.lang = 'en';
    } else {
        document.title = 'Budgea - Tu Asistente Inteligente de Gastos';
        document.querySelector('meta[name="description"]').setAttribute('content', 
            'Registra tus gastos automáticamente con IA. Audio, texto o fotos - Budgea lo hace fácil y rápido.');
        document.documentElement.lang = 'es';
    }
}

// Smooth scrolling for navigation links
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navbar scroll effect
function initializeNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });
}

// Initialize animations on scroll
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    const animatedElements = document.querySelectorAll('.feature-card, .step, .future-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// Phone mockup interaction
document.addEventListener('DOMContentLoaded', function() {
    const appButtons = document.querySelectorAll('.app-btn');
    
    appButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('click', function() {
            // Add a click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1.05)';
            }, 150);
        });
    });
});

// Download button functionality
document.addEventListener('DOMContentLoaded', function() {
    const downloadButtons = document.querySelectorAll('.btn-primary');
    
    downloadButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Add your app store links here
            const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
            const isAndroid = /Android/.test(navigator.userAgent);
            
            if (isIOS) {
                // Redirect to App Store
                // window.open('https://apps.apple.com/app/gaste', '_blank');
                alert(currentLang === 'es' ? 
                    '¡Próximamente en App Store!' : 
                    'Coming soon to App Store!');
            } else if (isAndroid) {
                // Redirect to Google Play
                // window.open('https://play.google.com/store/apps/details?id=com.gaste', '_blank');
                alert(currentLang === 'es' ? 
                    '¡Próximamente en Google Play!' : 
                    'Coming soon to Google Play!');
            } else {
                // Desktop - show both options
                alert(currentLang === 'es' ? 
                    '¡Próximamente en App Store y Google Play!' : 
                    'Coming soon to App Store and Google Play!');
            }
        });
    });
});

// Feature demo interactions
document.addEventListener('DOMContentLoaded', function() {
    const demoTexts = document.querySelectorAll('.demo-text');
    
    demoTexts.forEach(demo => {
        demo.addEventListener('click', function() {
            // Add a pulse animation
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.2s ease';
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
});

// Loading animation for the page
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Phone slider functionality
function initializePhoneSlider() {
    const phoneMockups = document.querySelectorAll('.phone-mockup');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    
    if (phoneMockups.length === 0 || dots.length === 0) return;
    
    // Set up automatic sliding
    let slideInterval = setInterval(nextSlide, 4000);
    
    function showSlide(index) {
        // Hide all mockups
        phoneMockups.forEach(mockup => {
            mockup.classList.remove('active');
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show current mockup and activate dot
        if (phoneMockups[index]) {
            phoneMockups[index].classList.add('active');
        }
        if (dots[index]) {
            dots[index].classList.add('active');
        }
        
        currentSlide = index;
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % phoneMockups.length;
        showSlide(currentSlide);
    }
    
    // Add click events to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            clearInterval(slideInterval);
            showSlide(index);
            slideInterval = setInterval(nextSlide, 4000);
        });
    });
    
    // Pause on hover
    const phoneShowcase = document.querySelector('.phone-showcase');
    if (phoneShowcase) {
        phoneShowcase.addEventListener('mouseenter', function() {
            clearInterval(slideInterval);
        });
        
        phoneShowcase.addEventListener('mouseleave', function() {
            slideInterval = setInterval(nextSlide, 4000);
        });
    }
}

// Contact Modal functionality
function initializeContactModal() {
    const contactLinks = document.querySelectorAll('.contact-link');
    const modal = document.getElementById('contactModal');
    const closeBtn = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelBtn');
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    // Open modal
    contactLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            openContactModal();
        });
    });

    // Close modal
    closeBtn.addEventListener('click', closeContactModal);
    cancelBtn.addEventListener('click', closeContactModal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeContactModal();
        }
    });

    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeContactModal();
        }
    });

    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        submitContactForm();
    });

    function openContactModal() {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Focus on first input
        setTimeout(() => {
            document.getElementById('name').focus();
        }, 300);
    }

    function closeContactModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Reset form if success is showing
        if (formSuccess.style.display !== 'none') {
            setTimeout(() => {
                formSuccess.style.display = 'none';
                contactForm.style.display = 'block';
                contactForm.reset();
            }, 300);
        }
    }

    async function submitContactForm() {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        try {
            // Show loading state
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            // Prepare form data
            const formData = new FormData(contactForm);
            
            // Add additional info
            formData.append('_replyto', formData.get('email'));
            formData.append('_subject', 'Nuevo mensaje de contacto desde Budgea');
            
            // Submit to Formspree
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Show success message
                contactForm.style.display = 'none';
                formSuccess.style.display = 'block';
                
                // Auto close after 3 seconds
                setTimeout(() => {
                    closeContactModal();
                }, 3000);
            } else {
                throw new Error('Network response was not ok');
            }
        } catch (error) {
            console.error('Error:', error);
            alert(currentLang === 'es' ? 
                'Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.' :
                'There was an error sending the message. Please try again.');
        } finally {
            // Reset button state
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    }
} 