// NeoGaming - UI Interactivity

document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.getElementById('hamburger');
    const navList = document.querySelector('.navbar ul');
    const navLinks = document.querySelectorAll('.navbar a');
    const ctaBtn = document.querySelector('.cta-btn');
    const floatHome = document.querySelector('.float-home');
    const searchToggle = document.querySelector('.search-toggle');
    const searchOverlay = document.querySelector('.search-overlay');
    const searchClose = document.querySelector('.search-close');
    const searchInput = document.querySelector('.search-input');

    // Toggle search overlay
    if (searchToggle && searchOverlay && searchClose) {
        searchToggle.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            searchInput.focus();
        });

        searchClose.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
        });

        // Close search on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
                searchOverlay.classList.remove('active');
            }
        });

        // Close search overlay when clicking outside the search container
        searchOverlay.addEventListener('click', (e) => {
            if (e.target === searchOverlay) {
                searchOverlay.classList.remove('active');
            }
        });

        // Define available games
        const availableGames = [
            {
                id: 'gta5',
                title: 'GTA V',
                description: 'Experience the legendary open-world action of Grand Theft Auto V.',
                image: 'https://upload.wikimedia.org/wikipedia/en/a/a5/Grand_Theft_Auto_V.png',
                link: 'games/gta5.html'
            },
            {
                id: 'gta-san-andreas-remastered',
                title: 'GTA San Andreas Remastered',
                description: 'The classic returns with remastered graphics and gameplay improvements.',
                image: 'https://upload.wikimedia.org/wikipedia/en/c/c4/GTASABOX.jpg',
                link: 'games/gtasa.html'
            },
            {
                id: 'minecraft-physicx',
                title: 'Minecraft PhysicX',
                description: 'Experience Minecraft like never before with enhanced physics and graphics.',
                image: 'https://www.minecraft.net/content/dam/games/minecraft/key-art/CC-Update-Part-II_600x360.jpg',
                link: 'games/minecraft-physicx.html'
            },
            {
                id: 'cyber-runner',
                title: 'Cyber Runner',
                description: 'Dash through neon-lit cities in this fast-paced endless runner.',
                image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/964440/header.jpg',
                link: 'games/cyber-runner.html'
            },
            {
                id: 'galactic-arena',
                title: 'Galactic Arena',
                description: 'Step into the ultimate space combat arena where pilots compete for glory.',
                image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/6088310/header.jpg',
                link: 'games/galactic-arena.html'
            },
            {
                id: 'pixel-quest',
                title: 'Pixel Quest',
                description: 'Embark on a nostalgic adventure in this retro-inspired RPG.',
                image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/409160/header.jpg',
                link: 'games/pixel-quest.html'
            },
            {
                id: 'neon-drift',
                title: 'Neon Drift',
                description: 'Master high-speed racing in this futuristic racing game.',
                image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1293860/header.jpg',
                link: 'games/neon-drift.html'
            }
        ];

        // Handle search input
        const searchResults = document.querySelector('.search-results');
        let searchTimeout;

        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            
            // Clear previous timeout
            clearTimeout(searchTimeout);

            // Set new timeout to prevent searching on every keystroke
            searchTimeout = setTimeout(() => {
                if (searchTerm === '') {
                    searchResults.innerHTML = '';
                    return;
                }

                const results = availableGames.filter(game => 
                    game.title.toLowerCase().includes(searchTerm) ||
                    game.description.toLowerCase().includes(searchTerm)
                );

                if (results.length > 0) {
                    searchResults.innerHTML = results.map(game => `
                        <a href="${game.link}" class="search-result-item">
                            <img src="${game.image}" alt="${game.title}" class="search-result-img">
                            <div class="search-result-content">
                                <h3 class="search-result-title">${game.title}</h3>
                                <p class="search-result-desc">${game.description}</p>
                            </div>
                        </a>
                    `).join('');
                } else {
                    searchResults.innerHTML = `
                        <div class="search-no-results">
                            "<span>${searchTerm}</span>" not found
                        </div>
                    `;
                }
            }, 300); // 300ms delay
        });

        // Clear search results when closing search overlay
        searchClose.addEventListener('click', () => {
            searchInput.value = '';
            searchResults.innerHTML = '';
        });
    }

    // Show/hide floating home button based on scroll position
    window.addEventListener('scroll', () => {
        const heroSection = document.querySelector('.hero');
        if (heroSection) {
            const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
            if (window.scrollY > heroBottom) {
                floatHome.classList.add('visible');
            } else {
                floatHome.classList.remove('visible');
            }
        }
    });

    // Hamburger menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', function () {
            navList.classList.toggle('active');
            hamburger.classList.toggle('open');
        });
    }

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navList.classList.remove('active');
            if (hamburger) hamburger.classList.remove('open');
        });
    });

    // Button click animation
    function animateButton(btn) {
        btn.classList.add('clicked');
        setTimeout(() => btn.classList.remove('clicked'), 250);
    }

    if (ctaBtn) {
        ctaBtn.addEventListener('click', function (e) {
            animateButton(ctaBtn);
        });
    }

    // Game buttons click animation
    document.querySelectorAll('.game-btn.view-more').forEach(btn => {
        const gameCard = btn.closest('.game-card');
        if (gameCard) {
            const gameId = gameCard.dataset.game;
            if (gameId === 'gta5') {
                btn.href = 'games/gta5.html';
            } else if (gameId === 'gta-san-andreas-remastered') {
                btn.href = 'games/gtasa.html';
            } else if (gameId === 'minecraft-physicx') {
                btn.href = 'games/minecraft-physicx.html';
            } else if (gameId === 'cyber-runner') {
                btn.href = 'games/cyber-runner.html';
            } else if (gameId === 'galactic-arena') {
                btn.href = 'games/galactic-arena.html';
            } else if (gameId === 'pixel-quest') {
                btn.href = 'games/pixel-quest.html';
            } else if (gameId === 'neon-drift') {
                btn.href = 'games/neon-drift.html';
            }
        }
        
        btn.addEventListener('click', function (e) {
            animateButton(btn);
            // Let the href handle navigation naturally
        });
    });

    // Contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const successMsg = contactForm.querySelector('.form-success');
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            
            // Get form data
            const formData = {
                name: contactForm.querySelector('#name').value,
                email: contactForm.querySelector('#email').value,
                message: contactForm.querySelector('#message').value,
                to_email: 'moboy116@gmail.com'
            };

            // Disable submit button and show loading state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';

            // Send email using EmailJS
            emailjs.send('default_service', 'template_neogaming', formData)
                .then(() => {
                    // Show success message
                    if (successMsg) {
                        successMsg.style.display = 'block';
                        setTimeout(() => {
                            successMsg.style.display = 'none';
                        }, 3500);
                    }
                    // Reset form
                    contactForm.reset();
                })
                .catch((error) => {
                    alert('Failed to send message. Please try again later.');
                    console.error('EmailJS Error:', error);
                })
                .finally(() => {
                    // Re-enable submit button
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Send Message';
                });
        });
    }
    // Enable smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
