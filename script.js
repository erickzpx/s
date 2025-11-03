document.addEventListener('DOMContentLoaded', () => {

    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-links a');
    const navHeight = navbar.offsetHeight;

    // --- 1. LÓGICA DEL MENÚ (Transparente o Sólido) ---
    
    if (document.body.classList.contains('homepage')) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    } else {
        navbar.classList.add('scrolled'); 
    }


    // --- 2. RESALTADO ACTIVO DEL MENÚ (SCROLL-SPY) ---
    
    const sections = document.querySelectorAll('.hero-section, .page-section'); 

    const highlightMenu = () => {
        if (document.body.classList.contains('homepage')) {
            let scrollY = window.pageYOffset;
            
            sections.forEach(currentSection => {
                const sectionHeight = currentSection.offsetHeight;
                const sectionTop = currentSection.offsetTop - navHeight - 50;
                let sectionId = currentSection.getAttribute('id');

                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    const activeLink = document.querySelector('.nav-links a[href*="' + sectionId + '"]');
                    if (activeLink) {
                        activeLink.classList.add('active');
                    }
                }
            });
        }
    };

    window.addEventListener('scroll', highlightMenu);
    window.addEventListener('load', highlightMenu);


    // --- 3. SCROLL SUAVE (Solo para anclas en index.html) ---
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetHref = link.getAttribute('href');
            
            if (targetHref.startsWith('#')) {
                e.preventDefault(); 
                const targetId = targetHref;
                const targetSection = document.querySelector(targetId);
                
                let targetPosition;
                if (targetId === '#inicio') {
                    targetPosition = 0;
                } else {
                    targetPosition = targetSection.offsetTop - navHeight;
                }

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 4. EFECTO "APARECER DE POCO EN PO" ---
    
    const carousels = document.querySelectorAll('.category-row');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    carousels.forEach(carousel => {
        if (!carousel.classList.contains('visible')) {
            observer.observe(carousel);
        }
    });


    // --- 5. LÓGICA PARA DESCRIPCIÓN DE FOTOS (NETFLIX) ---

    const allMovieCards = document.querySelectorAll('.movie-card');

    allMovieCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault(); 

            const clickedCard = e.currentTarget;
            const descriptionText = clickedCard.dataset.description;

            if (!descriptionText) {
                return;
            }

            const section = clickedCard.closest('.category-row');
            const descBox = section.querySelector('.description-box');

            if (!descBox) {
                return;
            }

            const isAlreadyOpen = descBox.classList.contains('active') && descBox.innerHTML.includes(descriptionText);

            document.querySelectorAll('.description-box').forEach(box => {
                box.classList.remove('active');
                box.innerHTML = '';
            });

            if (!isAlreadyOpen) {
                descBox.innerHTML = `<p>${descriptionText}</p>`;
                descBox.classList.add('active');
            }
        });
    });
    
    
    // --- 6. LÓGICA PARA GENERADOR DE RAZONES ---
    // (¡Aquí es donde añades tus razones!)
    
    // TÚ CAMBIAS ESTO: ¡Añade todas las razones que quieras!
    const reasons = [
        "Por tu risa, que es mi sonido favorito.",
        "Por lo increíblemente inteligente que eres.",
        "Por cómo me miras.",
        "Porque me haces sentir como en casa.",
        "Por tu pasión por como haces cualquier cosa.",
        "Por cada momento tonto que compartimos.",
        "Porque me inspiras a ser mejor persona.",
        "Por lo bien que hueles siempre.",
        "Por tu paciencia (¡especialmente conmigo!).",
        "Porque haces que todo sea más divertido.",
        "Por tu increíble sentido del estilo.",
        "Porque siempre sabes qué decir.",
        "Porque eres mi fan #1 y yo soy el tuyo.",
        "Por cómo te brillan los ojos cuando hablas de algo que te gusta.",
        "Porque sí, y porque te amo."
    ];
    
    const reasonButton = document.getElementById('reason-button');
    const reasonText = document.getElementById('reason-text');
    
    // Esta línea comprueba si el botón existe en la página actual
    if (reasonButton) {
        reasonButton.addEventListener('click', () => {
            // Elige una razón al azar
            const randomIndex = Math.floor(Math.random() * reasons.length);
            
            // Muestra la razón en el párrafo
            reasonText.textContent = `"${reasons[randomIndex]}"`;
        });
    }

}); // <-- FIN DEL DOMCONTENTLOADED