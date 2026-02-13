document.addEventListener('DOMContentLoaded', function () {
    // Header fixo com mudança ao rolar
    const header = document.querySelector('header');
    const scrollWatcher = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', scrollWatcher);
    scrollWatcher(); // Verificar posição inicial

    // Menu Mobile
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function () {
            mainNav.classList.toggle('active');
            // Alternar ícone entre hambúrguer e X
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Fechar menu quando clicar em um link
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }

    // Rolagem suave para links âncora
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Toggle das perguntas frequentes
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Fechar outros itens
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle do item atual
            item.classList.toggle('active');
        });
    });

    // Efeitos de scroll para a seção "Como funciona"
    const journeySteps = document.querySelectorAll('.journey-step');
    const journeyConnectors = document.querySelectorAll('.journey-connector');

    const animateOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.8;

        journeySteps.forEach((step, index) => {
            const stepTop = step.getBoundingClientRect().top;

            if (stepTop < triggerBottom) {
                step.classList.add('visible');

                // Animar o conector correspondente, se houver
                if (journeyConnectors[index]) {
                    setTimeout(() => {
                        journeyConnectors[index].classList.add('visible');
                    }, 300);
                }
            } else {
                step.classList.remove('visible');

                if (journeyConnectors[index]) {
                    journeyConnectors[index].classList.remove('visible');
                }
            }
        });
    };

    // Adicionar classe CSS para os efeitos de entrada
    journeySteps.forEach(step => {
        step.classList.add('journey-animate');
    });

    journeyConnectors.forEach(connector => {
        connector.classList.add('connector-animate');
    });

    window.addEventListener('scroll', animateOnScroll);
    // Executar uma vez para animar elementos que já estão visíveis
    animateOnScroll();

    // Slider de depoimentos com navegação automática
    let testimonialIndex = 0;
    const testimonials = document.querySelectorAll('.testimonial');
    const testimonialSlider = document.querySelector('.testimonials-slider');

    if (testimonials.length > 0 && testimonialSlider) {
        // Função para avançar para o próximo depoimento
        const nextTestimonial = () => {
            testimonialIndex = (testimonialIndex + 1) % testimonials.length;
            const scrollAmount = testimonials[testimonialIndex].offsetLeft - testimonialSlider.offsetLeft;

            testimonialSlider.scrollTo({
                left: scrollAmount,
                behavior: 'smooth'
            });
        };

        // Alternar depoimentos a cada 5 segundos
        setInterval(nextTestimonial, 5000);

        // Parar a rotação automática quando o usuário interage
        testimonialSlider.addEventListener('mouseenter', () => {
            clearInterval(nextTestimonial);
        });
    }

    // Adicionar classe de animação para elementos quando ficarem visíveis
    const animateElements = document.querySelectorAll('.benefit-card, .pricing-card, .section-title');

    const checkVisibility = () => {
        const triggerBottom = window.innerHeight * 0.8;

        animateElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < triggerBottom) {
                element.classList.add('animate-in');
            }
        });
    };

    window.addEventListener('scroll', checkVisibility);
    checkVisibility(); // Verificar elementos visíveis ao carregar a página

    // Adicionar regras CSS dinamicamente para animações
    const styleSheet = document.createElement('style');
    styleSheet.type = 'text/css';
    styleSheet.innerHTML = `
        .journey-animate {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s ease, transform 0.8s ease;
        }
        
        .journey-animate.visible {
            opacity: 1;
            transform: translateY(0);
        }
        
        .connector-animate {
            height: 0 !important;
            transition: height 1s ease;
        }
        
        .connector-animate.visible {
            height: 80px !important;
        }
        
        .animate-in {
            animation: fadeIn 0.8s ease forwards;
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        header.scrolled {
            background-color: rgba(10, 10, 10, 0.98) !important;
            box-shadow: 0 4px 15px -1px rgba(0, 0, 0, 0.3) !important;
            padding: 1rem 0;
            backdrop-filter: blur(5px);
        }
    `;
    document.head.appendChild(styleSheet);

    // Contador regressivo para criar urgência (opcional)
    const setupCountdown = () => {
        // Definir a data final da oferta (24 horas a partir de agora)
        const endDate = new Date();
        endDate.setDate(endDate.getDate() + 1);

        // Atualizar o contador a cada segundo
        const countdownInterval = setInterval(() => {
            const now = new Date().getTime();
            const distance = endDate - now;

            // Cálculos de tempo
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Exibir o resultado em um elemento com id "countdown" (se existir)
            const countdownElement = document.getElementById('countdown');
            if (countdownElement) {
                countdownElement.innerHTML = `${hours}h ${minutes}m ${seconds}s`;
            }

            // Se o contador chegar a zero, parar o intervalo
            if (distance < 0) {
                clearInterval(countdownInterval);
                if (countdownElement) {
                    countdownElement.innerHTML = "Oferta encerrada";
                }
            }
        }, 1000);
    };

    // Iniciar o contador regressivo (opcional)
    // setupCountdown();

    // Animação de elementos quando entram na viewport
    const addAnimationClasses = () => {
        // Seções principais
        document.querySelector('.hero-content h1').classList.add('animate-fadeInUp');
        document.querySelector('.hero-content p').classList.add('animate-fadeInUp', 'delay-200');
        document.querySelector('.hero .cta-buttons').classList.add('animate-fadeInUp', 'delay-300');

        // Mentor
        const mentorElements = document.querySelectorAll('.mentor-content > div');
        if (mentorElements.length >= 2) {
            mentorElements[0].classList.add('animate-fadeInLeft');
            mentorElements[1].classList.add('animate-fadeInRight');
        }

        // Marcar todos os elementos que devem animar no scroll
        document.querySelectorAll('.section-title, .benefit-card, .persona-card, .journey-step, .testimonial, .pricing-card, .faq-item').forEach(item => {
            item.classList.add('animate-on-scroll');
        });
    };

    // Executar animações iniciais
    addAnimationClasses();

    // Função para verificar se um elemento está visível na viewport
    const isElementInViewport = (el) => {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.85 &&
            rect.bottom >= 0
        );
    };

    // Função para animar elementos quando entrarem na viewport
    const animateElementsOnScroll = () => {
        document.querySelectorAll('.animate-on-scroll').forEach(item => {
            if (isElementInViewport(item)) {
                if (item.classList.contains('section-title')) {
                    item.classList.add('animate-fadeInUp');
                } else if (item.classList.contains('benefit-card') || item.classList.contains('persona-card')) {
                    item.classList.add('animate-zoomIn');
                    item.classList.add(`delay-${(Math.floor(Math.random() * 5) + 1) * 100}`);
                } else if (item.classList.contains('journey-step')) {
                    // Alternar entre animações para criar efeito de fluxo
                    const index = Array.from(item.parentNode.children).indexOf(item);
                    if (index % 2 === 0) {
                        item.classList.add('animate-fadeInLeft');
                    } else {
                        item.classList.add('animate-fadeInRight');
                    }
                } else if (item.classList.contains('testimonial') || item.classList.contains('pricing-card')) {
                    item.classList.add('animate-fadeInUp');
                    // Adicionar pequeno atraso progressivo para cada cartão
                    const index = Array.from(item.parentNode.children).indexOf(item);
                    item.classList.add(`delay-${(index % 5 + 1) * 100}`);
                } else if (item.classList.contains('faq-item')) {
                    item.classList.add('animate-fadeInUp');
                    const index = Array.from(item.parentNode.children).indexOf(item);
                    item.classList.add(`delay-${(index % 5 + 1) * 100}`);
                } else {
                    item.classList.add('animate-fadeInUp');
                }

                // Remover a classe para não continuar verificando este elemento
                item.classList.remove('animate-on-scroll');
            }
        });
    };

    // Executar ao carregar a página
    animateElementsOnScroll();

    // Adicionar listener para o scroll
    window.addEventListener('scroll', animateElementsOnScroll);

    // Adicionar comportamento hover avançado aos cartões de benefícios
    const benefitCards = document.querySelectorAll('.benefit-card');

    benefitCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            benefitCards.forEach(c => {
                if (c !== card) {
                    c.style.transform = 'scale(0.95)';
                    c.style.filter = 'blur(1px)';
                    c.style.opacity = '0.8';
                }
            });
        });

        card.addEventListener('mouseleave', function () {
            benefitCards.forEach(c => {
                c.style.transform = '';
                c.style.filter = '';
                c.style.opacity = '';
            });
        });
    });

    // Contador para números de estatísticas
    const startCounters = () => {
        const counters = document.querySelectorAll('.achievement h3');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count') || "0");
            if (!target) return;

            let count = 0;
            const updateCount = () => {
                const increment = target / 50;
                if (count < target) {
                    count += increment;
                    counter.textContent = Math.ceil(count).toLocaleString();
                    setTimeout(updateCount, 20);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            };
            updateCount();
        });
    };

    // Se houver elementos com contadores, ative-os quando estiverem visíveis
    const achievements = document.querySelector('.achievements');
    if (achievements) {
        window.addEventListener('scroll', function () {
            if (isElementInViewport(achievements) && !achievements.classList.contains('counted')) {
                achievements.classList.add('counted');
                startCounters();
            }
        });
    }

    // Remover efeito de paralaxe nas imagens do "Como funciona" e substituir por efeito simples
    const featureImages = document.querySelectorAll('.feature-image');
    const journeyStepElements = document.querySelectorAll('.journey-step');

    // Efeito simples ao passar o mouse sobre as imagens (sem paralaxe)
    if (window.innerWidth > 768) { // Apenas em dispositivos não-touch
        journeyStepElements.forEach(step => {
            const image = step.querySelector('.feature-image');
            if (!image) return;

            step.addEventListener('mouseenter', () => {
                image.style.transform = 'translateY(-10px)';
                image.style.boxShadow = '0 20px 30px -10px rgba(255, 107, 0, 0.3)';
                image.style.filter = 'saturate(1.1) brightness(1.05) contrast(1.05)';
            });

            step.addEventListener('mouseleave', () => {
                image.style.transform = '';
                image.style.boxShadow = '';
                image.style.filter = '';
            });
        });
    }

    // Destacar a imagem quando a seção entrar na viewport
    const highlightFeaturedImages = () => {
        featureImages.forEach(img => {
            const rect = img.getBoundingClientRect();
            const isInView = rect.top <= window.innerHeight * 0.8 && rect.bottom >= 0;

            if (isInView) {
                img.classList.add('active');
                const parent = img.closest('.journey-step');
                if (parent) {
                    parent.classList.add('active-step');
                }
            }
        });
    };

    window.addEventListener('scroll', highlightFeaturedImages);
    highlightFeaturedImages(); // Verificar imagens visíveis no carregamento inicial

    // Elementos da linha do tempo
    const roadmapContainer = document.querySelector('.roadmap-container');
    const roadmapItems = document.querySelectorAll('.roadmap-item');
    const progressFill = document.querySelector('.progress-fill');

    // Atualizar o progresso da trilha baseado no scroll
    function updateRoadmapProgress() {
        if (!roadmapContainer || !progressFill || !roadmapItems.length) return;

        const containerRect = roadmapContainer.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Verificar se a seção está visível na tela
        if (containerRect.bottom > 0 && containerRect.top < windowHeight) {
            // Calcular a visibilidade da seção dentro da viewport
            const visibleHeight = Math.min(containerRect.bottom, windowHeight) - Math.max(0, containerRect.top);
            const containerVisibleRatio = visibleHeight / containerRect.height;

            // Ajustar o progresso com base na visibilidade e posição vertical
            let scrollProgress = 0;

            // Iniciar o preenchimento quando o topo da seção estiver no meio da tela
            const startThreshold = 0.3; // Reduzido para começar mais cedo

            if (containerRect.top < windowHeight * startThreshold) {
                // Calcular progresso baseado em quão longe a seção rolou para cima
                const totalScrollDistance = containerRect.height + windowHeight * startThreshold;
                const scrolled = windowHeight * startThreshold - containerRect.top;

                // Ajustar para uma progressão mais suave
                scrollProgress = (scrolled / totalScrollDistance) * 110; // Ajustado para preenchimento mais rápido
            }

            // Limitar entre 0 e 100%
            const progressPercentage = Math.min(100, Math.max(0, scrollProgress));

            // Atualizar a altura da barra de progresso
            progressFill.style.height = `${progressPercentage}%`;

            // Ativar os itens da linha do tempo baseado no progresso
            const itemCount = roadmapItems.length;

            roadmapItems.forEach((item, index) => {
                // Distribuir os thresholds uniformemente ao longo do progresso
                const threshold = (index) / (itemCount - 0.5) * 100;

                if (progressPercentage >= threshold) {
                    if (!item.classList.contains('active')) {
                        // Reduzir o atraso entre os itens
                        setTimeout(() => {
                            item.classList.add('active');
                        }, index * 50); // Reduzido de 150 para 50
                    }
                } else {
                    item.classList.remove('active');
                }
            });
        }
    }

    // Inicialização da linha do tempo
    function initRoadmap() {
        if (!roadmapContainer) return;

        // Definir a altura do progresso inicialmente como 0
        if (progressFill) {
            progressFill.style.height = '0%';
        }

        // Acompanhar o progresso do scroll
        window.addEventListener('scroll', updateRoadmapProgress);

        // Verificar inicialmente
        updateRoadmapProgress();

        // Também verificar quando a janela for redimensionada
        window.addEventListener('resize', updateRoadmapProgress);

        // Verificar novamente após um curto atraso
        setTimeout(updateRoadmapProgress, 100); // Reduzido de 500 para 100

        // Ativar o primeiro item automaticamente
        setTimeout(() => {
            if (roadmapItems.length > 0) {
                roadmapItems[0].classList.add('active');
                updateRoadmapProgress();
            }
        }, 300); // Reduzido de 800 para 300
    }

    // Inicializar a linha do tempo
    initRoadmap();
}); 