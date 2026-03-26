        // Language translations
        const translations = {
            en: {
                // Navigation
                navFeatures: "Features",
                navSafety: "Safety",
                navReviews: "Reviews",
                navFAQ: "FAQ",
                navDownload: "Download",
                
                // Trust bar
                trustBar: '🚀 Now in Early Access &nbsp;•&nbsp; 💜 Built for Teens &nbsp;•&nbsp; 🔒 100% Private & Secure',
                
                // Hero
                heroTitle: 'Your Safe Space for<br>Wellness & Self-Love',
                heroSubtitle: 'A judgment-free app where you can learn, grow, and feel supported on your journey to a healthier relationship with yourself.',
                
                // How It Works
                howItWorksTitle: 'How Sage Works',
                howItWorksSubtitle: 'Get started in three simple steps and begin your wellness journey today.',
                step1Title: 'Download & Sign Up',
                step1Desc: 'Create your private account in under a minute. No credit card required, completely free to start.',
                step2Title: 'Explore & Learn',
                step2Desc: 'Browse wellness content, chat with Sage, and discover tools that resonate with you.',
                step3Title: 'Grow at Your Pace',
                step3Desc: 'Build healthy habits, track your progress, and celebrate small wins along the way.',
                
                // Chat widget
                chatTitle: 'Chat with us',
                chatStatus: 'We typically reply in a few minutes',
                chatPlaceholder: 'Type your message...',
                chatWelcome: 'Hi there! 👋 How can we help you today?',
            },
            fr: {
                // Navigation
                navFeatures: "Fonctionnalités",
                navSafety: "Sécurité",
                navReviews: "Avis",
                navFAQ: "FAQ",
                navDownload: "Télécharger",
                
                // Trust bar
                trustBar: '🚀 Maintenant en accès anticipé &nbsp;•&nbsp; 💜 Conçu pour les ados &nbsp;•&nbsp; 🔒 100% privé et sécurisé',
                
                // Hero
                heroTitle: 'Votre espace sûr pour<br>le bien-être et l\'estime de soi',
                heroSubtitle: 'Une application sans jugement où vous pouvez apprendre, grandir et vous sentir soutenu dans votre parcours vers une relation plus saine avec vous-même.',
                
                // How It Works
                howItWorksTitle: 'Comment fonctionne Sage',
                howItWorksSubtitle: 'Commencez en trois étapes simples et débutez votre parcours de bien-être dès aujourd\'hui.',
                step1Title: 'Télécharger et s\'inscrire',
                step1Desc: 'Créez votre compte privé en moins d\'une minute. Aucune carte de crédit requise, totalement gratuit pour commencer.',
                step2Title: 'Explorer et apprendre',
                step2Desc: 'Parcourez le contenu bien-être, discutez avec Sage et découvrez des outils qui vous correspondent.',
                step3Title: 'Grandir à votre rythme',
                step3Desc: 'Développez des habitudes saines, suivez vos progrès et célébrez les petites victoires en cours de route.',
                
                // Chat widget
                chatTitle: 'Discutez avec nous',
                chatStatus: 'Nous répondons généralement en quelques minutes',
                chatPlaceholder: 'Tapez votre message...',
                chatWelcome: 'Bonjour! 👋 Comment pouvons-nous vous aider aujourd\'hui?',
            }
        };

        let currentLanguage = 'en';

        function setLanguage(lang) {
            currentLanguage = lang;
            localStorage.setItem('language', lang);
            
            const langLabel = document.getElementById('currentLang');
            if (langLabel) {
                langLabel.textContent = lang.toUpperCase();
            }
            
            // Update all translatable elements
            try {
                updateTranslations();
            } catch (e) {
                console.warn('Translation update skipped:', e);
            }
            
            // Update language option selected state
            try {
                document.querySelectorAll('.language-option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                const selectedOption = document.querySelector(`.language-option[onclick*="${lang}"]`);
                if (selectedOption) {
                    selectedOption.classList.add('selected');
                }
            } catch (e) {
                console.warn('Language option update skipped:', e);
            }
            
            // Close modal
            closeLanguageModal();
        }

        function updateTranslations() {
            const t = translations[currentLanguage];
            if (!t) return;
            
            // Update navigation - use array to match order
            const navLinks = document.querySelectorAll('.nav-link:not(.nav-cta)');
            const navKeys = ['navFeatures', 'navSafety', 'navReviews', 'navFAQ'];
            navLinks.forEach((link, i) => {
                if (navKeys[i] && t[navKeys[i]]) {
                    link.textContent = t[navKeys[i]];
                }
            });
            const navCta = document.querySelector('.nav-cta');
            if (navCta && t.navDownload) {
                navCta.textContent = t.navDownload;
            }
            
            // Trust bar
            const trustContent = document.querySelector('.trust-content');
            if (trustContent) trustContent.innerHTML = t.trustBar;
            
            // Hero
            const heroTitle = document.querySelector('h1');
            if (heroTitle) heroTitle.innerHTML = t.heroTitle;
            const heroSubtitle = document.querySelector('.subtitle');
            if (heroSubtitle) heroSubtitle.textContent = t.heroSubtitle;
            
            // How It Works section
            const howItWorksTitles = document.querySelectorAll('.how-container .section-title, .how-container .section-subtitle');
            if (howItWorksTitles[0]) howItWorksTitles[0].textContent = t.howItWorksTitle;
            if (howItWorksTitles[1]) howItWorksTitles[1].textContent = t.howItWorksSubtitle;
            
            const stepTitles = document.querySelectorAll('.step-card h3');
            const stepDescs = document.querySelectorAll('.step-card p');
            if (stepTitles[0]) stepTitles[0].textContent = t.step1Title;
            if (stepDescs[0]) stepDescs[0].textContent = t.step1Desc;
            if (stepTitles[1]) stepTitles[1].textContent = t.step2Title;
            if (stepDescs[1]) stepDescs[1].textContent = t.step2Desc;
            if (stepTitles[2]) stepTitles[2].textContent = t.step3Title;
            if (stepDescs[2]) stepDescs[2].textContent = t.step3Desc;
            
            // Chat widget
            const chatTitle = document.querySelector('.chat-title');
            if (chatTitle) chatTitle.textContent = t.chatTitle;
            const chatStatus = document.querySelector('.chat-status');
            if (chatStatus) chatStatus.textContent = t.chatStatus;
            const chatInput = document.getElementById('chatInput');
            if (chatInput) chatInput.placeholder = t.chatPlaceholder;
            
            // Update modal text
            document.querySelectorAll('[data-en]').forEach(el => {
                el.textContent = el.getAttribute(`data-${currentLanguage}`);
            });
        }

        function closeLanguageModal() {
            document.getElementById('languageModal').classList.remove('active');
        }

        function showLanguageModal() {
            document.getElementById('languageModal').classList.add('active');
        }

        // Chat Widget Functions
        function toggleChat() {
            const chatWidget = document.getElementById('chatWidget');
            const chatToggle = document.getElementById('chatToggle');
            const isActive = chatWidget.classList.toggle('active');
            chatToggle.classList.toggle('hidden', isActive);
            
            if (isActive) {
                document.getElementById('chatInput').focus();
                // Remove notification badge when opened
                const badge = document.querySelector('.chat-badge');
                if (badge) badge.style.display = 'none';
            }
        }

        function sendMessage() {
            const input = document.getElementById('chatInput');
            const message = input.value.trim();
            
            if (!message) return;
            
            // Add user message
            addMessage(message, 'user');
            input.value = '';
            
            // Simulate bot response after delay
            setTimeout(() => {
                const responses = [
                    "Thanks for your message! Our team will get back to you shortly.",
                    "Great question! Let me connect you with our support team.",
                    "I'd be happy to help! What specific information are you looking for?",
                    "For immediate assistance, you can also check our FAQ section or email us at support@bloomwellness.com"
                ];
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                addMessage(randomResponse, 'bot');
            }, 1000);
        }

        function addMessage(text, type) {
            const messagesContainer = document.getElementById('chatMessages');
            const messageDiv = document.createElement('div');
            messageDiv.className = `chat-message ${type}-message`;
            
            const avatar = document.createElement('div');
            avatar.className = 'message-avatar';
            avatar.innerHTML = type === 'bot' ? '🤖' : '👤';
            
            const content = document.createElement('div');
            content.className = 'message-content';
            content.innerHTML = `<p>${text}</p>`;
            
            messageDiv.appendChild(avatar);
            messageDiv.appendChild(content);
            messagesContainer.appendChild(messageDiv);
            
            // Scroll to bottom
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
            
            }

        function handleChatEnter(event) {
            if (event.key === 'Enter') {
                sendMessage();
            }
        }

        document.addEventListener('DOMContentLoaded', () => {
            document.body.classList.add('light-mode');
            localStorage.setItem('theme', 'light');
            
            // Load saved language or show language modal
            const savedLanguage = localStorage.getItem('language');
            if (savedLanguage) {
                setLanguage(savedLanguage);
            } else {
                // First visit - show language selection modal
                setTimeout(() => {
                    showLanguageModal();
                }, 500);
            }

            if (typeof lucide !== 'undefined') {
                // Re-run after a short delay to catch any late-loading elements
                setTimeout(() => lucide.createIcons(), 100);
                setTimeout(() => lucide.createIcons(), 500);
            }
        });

        // Also initialize icons when page is fully loaded
        window.addEventListener('load', () => {
        });

        // Mobile Menu Toggle
        function toggleMenu() {
            const navMenu = document.getElementById('navMenu');
            const hamburger = document.querySelector('.hamburger');
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        }

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                const navMenu = document.getElementById('navMenu');
                const hamburger = document.querySelector('.hamburger');
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });

        // FAQ Accordion
        function toggleFAQ(element) {
            const faqItem = element.parentElement;
            const wasActive = faqItem.classList.contains('active');
            
            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Open clicked item if it wasn't already active
            if (!wasActive) {
                faqItem.classList.add('active');
            }
        }

        // Smooth scroll for CTA buttons
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = target.offsetTop - navbarHeight - 20;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Add subtle fade-in animation on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.feature-card, .benefit-item, .testimonial-card, .step-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });

        // Navbar scroll effect
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                navbar.style.padding = '0.5rem 0';
            } else {
                navbar.style.padding = '1rem 0';
            }
            
            lastScroll = currentScroll;
        });
