/**
 * Cosmic Portfolio - Interactive Galactic Experience
 * Advanced 3D animations, particle systems, and immersive effects
 */

// Global variables
let scene, camera, renderer, stars, particles;
let skillsScene, skillsCamera, skillsRenderer;
let mouseX = 0, mouseY = 0;
let windowHalfX = window.innerWidth / 2;
let windowHalfY = window.innerHeight / 2;

// Initialize the cosmic experience
document.addEventListener('DOMContentLoaded', function() {
    initializeCosmicExperience();
    hideLoadingScreen();
    setupEventListeners();
    initializeAnimations();
});

/**
 * Initialize the complete cosmic experience
 */
function initializeCosmicExperience() {
    initStarfield();
    initParticleSystem();
    initSkillsConstellation();
    initScrollAnimations();
    initNavigationEffects();
    initContactForm();
}

/**
 * Hide loading screen with animation
 */
function hideLoadingScreen() {
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            gsap.to(loadingScreen, {
                opacity: 0,
                duration: 1,
                ease: "power2.out",
                onComplete: () => {
                    loadingScreen.style.display = 'none';
                }
            });
        }
    }, 2000);
}

/**
 * Initialize 3D starfield background
 */
function initStarfield() {
    const container = document.getElementById('starfield');
    if (!container) return;

    // Scene setup
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Create enhanced starfield with multiple layers
    createStarLayers();
    
    // Create nebula clouds
    createNebulaBackground();
    
    // Create moving comets
    createMovingComets();

    camera.position.z = 1000;

    // Enhanced animation loop
    function animateStarfield() {
        requestAnimationFrame(animateStarfield);
        
        // Animate star layers
        scene.children.forEach((child, index) => {
            if (child.userData.isStarLayer) {
                child.rotation.x += 0.0002 * (index + 1);
                child.rotation.y += 0.0003 * (index + 1);
            }
            if (child.userData.isComet) {
                child.position.x += child.userData.velocity.x;
                child.position.y += child.userData.velocity.y;
                child.position.z += child.userData.velocity.z;
                
                // Reset comet position when it goes off screen
                if (child.position.x > 2000 || child.position.y > 2000 || child.position.z > 1000) {
                    child.position.set(
                        (Math.random() - 0.5) * 4000,
                        (Math.random() - 0.5) * 4000,
                        -1000
                    );
                }
            }
        });

        // Enhanced mouse parallax effect
        const targetX = mouseX * 0.001;
        const targetY = mouseY * 0.001;
        
        camera.position.x += (targetX - camera.position.x) * 0.02;
        camera.position.y += (targetY - camera.position.y) * 0.02;
        
        // Slight camera rotation for immersion
        camera.rotation.z = targetX * 0.0001;

        renderer.render(scene, camera);
    }
    animateStarfield();
}

/**
 * Create multiple star layers for depth
 */
function createStarLayers() {
    const nebulaColors = [
        { r: 0.54, g: 0.17, b: 0.89 }, // Purple
        { r: 0.25, g: 0.41, b: 0.88 }, // Blue
        { r: 0.09, g: 0.63, b: 0.52 }, // Cyan
        { r: 0.91, g: 0.12, b: 0.39 }, // Pink
        { r: 0.95, g: 0.61, b: 0.07 }, // Gold
    ];

    // Create 3 layers of stars at different depths
    for (let layer = 0; layer < 3; layer++) {
        const starGeometry = new THREE.BufferGeometry();
        const starCount = 1000 - layer * 200; // Fewer stars in distant layers
        const positions = new Float32Array(starCount * 3);
        const colors = new Float32Array(starCount * 3);
        const sizes = new Float32Array(starCount);

        for (let i = 0; i < starCount; i++) {
            const i3 = i * 3;
            
            // Position - wider spread for background layers
            const spread = 2000 + layer * 1000;
            positions[i3] = (Math.random() - 0.5) * spread;
            positions[i3 + 1] = (Math.random() - 0.5) * spread;
            positions[i3 + 2] = (Math.random() - 0.5) * spread - layer * 300;

            // Color
            const colorIndex = Math.floor(Math.random() * nebulaColors.length);
            const color = nebulaColors[colorIndex];
            colors[i3] = color.r;
            colors[i3 + 1] = color.g;
            colors[i3 + 2] = color.b;
            
            // Size - smaller for distant layers
            sizes[i] = (3 - layer) + Math.random() * 2;
        }

        starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        starGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

        const starMaterial = new THREE.PointsMaterial({
            size: 2,
            sizeAttenuation: true,
            vertexColors: true,
            transparent: true,
            opacity: 0.8 - layer * 0.2,
            blending: THREE.AdditiveBlending
        });

        const stars = new THREE.Points(starGeometry, starMaterial);
        stars.userData.isStarLayer = true;
        scene.add(stars);
    }
}

/**
 * Create nebula background effect
 */
function createNebulaBackground() {
    const nebulaGeometry = new THREE.PlaneGeometry(3000, 3000);
    const nebulaMaterial = new THREE.MeshBasicMaterial({
        color: 0x2d1b69,
        transparent: true,
        opacity: 0.1,
        blending: THREE.AdditiveBlending
    });
    
    for (let i = 0; i < 3; i++) {
        const nebula = new THREE.Mesh(nebulaGeometry, nebulaMaterial.clone());
        nebula.position.set(
            (Math.random() - 0.5) * 2000,
            (Math.random() - 0.5) * 2000,
            -800 - i * 200
        );
        nebula.rotation.z = Math.random() * Math.PI * 2;
        scene.add(nebula);
    }
}

/**
 * Create moving comets/shooting stars
 */
function createMovingComets() {
    for (let i = 0; i < 5; i++) {
        const cometGeometry = new THREE.SphereGeometry(2, 8, 8);
        const cometMaterial = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.8
        });
        
        const comet = new THREE.Mesh(cometGeometry, cometMaterial);
        comet.position.set(
            (Math.random() - 0.5) * 4000,
            (Math.random() - 0.5) * 4000,
            (Math.random() - 0.5) * 1000
        );
        
        comet.userData.isComet = true;
        comet.userData.velocity = {
            x: (Math.random() - 0.5) * 4,
            y: (Math.random() - 0.5) * 4,
            z: (Math.random() - 0.5) * 2
        };
        
        scene.add(comet);
    }
}

/**
 * Initialize floating particle system
 */
function initParticleSystem() {
    const container = document.getElementById('particles');
    if (!container) return;

    // Create floating particles
    for (let i = 0; i < 50; i++) {
        createFloatingParticle(container);
    }
}

/**
 * Create individual floating particle
 */
function createFloatingParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'absolute w-1 h-1 bg-nebula-cyan rounded-full opacity-30';
    
    // Random starting position
    particle.style.left = Math.random() * window.innerWidth + 'px';
    particle.style.top = Math.random() * window.innerHeight + 'px';
    
    container.appendChild(particle);

    // Animate particle
    gsap.set(particle, {
        scale: Math.random() * 0.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.3
    });

    gsap.to(particle, {
        x: (Math.random() - 0.5) * 200,
        y: (Math.random() - 0.5) * 200,
        duration: Math.random() * 20 + 10,
        repeat: -1,
        yoyo: true,
        ease: "none"
    });

    gsap.to(particle, {
        opacity: Math.random() * 0.8 + 0.2,
        duration: Math.random() * 3 + 2,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
    });
}

/**
 * Initialize interactive skills constellation
 */
function initSkillsConstellation() {
    const container = document.getElementById('skills-canvas');
    if (!container) return;

    // Get skills data from Django context (passed via HTML data attributes)
    const skillsData = window.skillsData || {
        'Frontend Development': {
            skills: [
                {name: 'HTML5', level: 95, color: '#ff6b35'},
                {name: 'CSS3', level: 90, color: '#1572b6'},
                {name: 'JavaScript', level: 92, color: '#f7df1e'},
                {name: 'React', level: 88, color: '#61dafb'},
                {name: 'Vue.js', level: 85, color: '#4fc08d'},
                {name: 'Tailwind', level: 90, color: '#06b6d4'}
            ],
            position: { x: -200, y: -100, z: 0 }
        },
        'Backend Development': {
            skills: [
                {name: 'Python', level: 93, color: '#3776ab'},
                {name: 'Django', level: 90, color: '#092e20'},
                {name: 'Node.js', level: 85, color: '#339933'},
                {name: 'Express', level: 83, color: '#000000'},
                {name: 'REST APIs', level: 88, color: '#ff6b35'},
                {name: 'GraphQL', level: 75, color: '#e10098'}
            ],
            position: { x: 200, y: -100, z: 0 }
        },
        'Database & Storage': {
            skills: [
                {name: 'PostgreSQL', level: 87, color: '#336791'},
                {name: 'MongoDB', level: 85, color: '#47a248'},
                {name: 'MySQL', level: 83, color: '#4479a1'},
                {name: 'Redis', level: 78, color: '#dc382d'},
                {name: 'SQLite', level: 85, color: '#003b57'}
            ],
            position: { x: 0, y: 100, z: 0 }
        },
        'DevOps & Tools': {
            skills: [
                {name: 'Git', level: 92, color: '#f05032'},
                {name: 'Docker', level: 80, color: '#2496ed'},
                {name: 'AWS', level: 75, color: '#ff9900'},
                {name: 'Linux', level: 85, color: '#fcc624'},
                {name: 'CI/CD', level: 78, color: '#326ce5'}
            ],
            position: { x: -150, y: 50, z: -50 }
        },
        'Design & 3D': {
            skills: [
                {name: 'Three.js', level: 82, color: '#000000'},
                {name: 'GSAP', level: 85, color: '#88ce02'},
                {name: 'Figma', level: 80, color: '#f24e1e'},
                {name: 'Photoshop', level: 75, color: '#31a8ff'},
                {name: 'Blender', level: 70, color: '#f5792a'}
            ],
            position: { x: 150, y: 50, z: -50 }
        }
    };

    // Scene setup
    skillsScene = new THREE.Scene();
    skillsCamera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    skillsRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    skillsRenderer.setSize(container.clientWidth, container.clientHeight);
    skillsRenderer.setClearColor(0x000000, 0);
    container.appendChild(skillsRenderer.domElement);

    // Create skill constellations
    const constellations = [];
    
    Object.entries(skillsData).forEach(([category, data], groupIndex) => {
        const constellation = new THREE.Group();
        const basePosition = data.position;
        
        // Create constellation points for each skill
        data.skills.forEach((skill, index) => {
            // Create skill sphere
            const geometry = new THREE.SphereGeometry(skill.level / 50, 16, 16);
            const material = new THREE.MeshBasicMaterial({
                color: skill.color || '#00ffff',
                transparent: true,
                opacity: 0.8
            });
            
            const sphere = new THREE.Mesh(geometry, material);
            
            // Position skills in a circular pattern
            const angle = (index / data.skills.length) * Math.PI * 2;
            const radius = 80;
            sphere.position.set(
                basePosition.x + Math.cos(angle) * radius,
                basePosition.y + Math.sin(angle) * radius,
                basePosition.z + (Math.random() - 0.5) * 50
            );
            
            // Add skill name as userData
            sphere.userData = {
                skillName: skill.name,
                level: skill.level,
                category: category
            };
            
            constellation.add(sphere);
            
            // Create connecting lines between skills in same category
            if (index > 0) {
                const points = [];
                const prevSphere = constellation.children[index - 1];
                points.push(prevSphere.position);
                points.push(sphere.position);
                
                const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
                const lineMaterial = new THREE.LineBasicMaterial({
                    color: skill.color || '#8a2be2',
                    transparent: true,
                    opacity: 0.3
                });
                const line = new THREE.Line(lineGeometry, lineMaterial);
                constellation.add(line);
            }
        });
        
        skillsScene.add(constellation);
        constellations.push(constellation);
    });

    // Add ambient lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    skillsScene.add(ambientLight);
    
    // Add point light
    const pointLight = new THREE.PointLight(0x8a2be2, 1, 1000);
    pointLight.position.set(0, 0, 100);
    skillsScene.add(pointLight);

    skillsCamera.position.z = 300;

    // Animation loop
    function animateSkills() {
        requestAnimationFrame(animateSkills);
        
        // Rotate constellations
        constellations.forEach((constellation, index) => {
            constellation.rotation.y += 0.002 + index * 0.001;
            constellation.rotation.x += 0.001;
        });
        
        // Mouse interaction
        skillsCamera.position.x += (mouseX * 0.1 - skillsCamera.position.x) * 0.05;
        skillsCamera.position.y += (-mouseY * 0.1 - skillsCamera.position.y) * 0.05;
        
        skillsRenderer.render(skillsScene, skillsCamera);
    }
    animateSkills();

    // Handle mouse interaction with skills
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    
    function onSkillHover(event) {
        const rect = container.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        
        raycaster.setFromCamera(mouse, skillsCamera);
        const intersects = raycaster.intersectObjects(skillsScene.children, true);
        
        if (intersects.length > 0) {
            const skill = intersects[0].object;
            if (skill.userData.skillName) {
                // Show skill tooltip
                showSkillTooltip(skill.userData, event.clientX, event.clientY);
                
                // Highlight skill
                gsap.to(skill.scale, {
                    x: 1.5, y: 1.5, z: 1.5,
                    duration: 0.3,
                    ease: "power2.out"
                });
            }
        } else {
            hideSkillTooltip();
            // Reset all scales
            skillsScene.traverse((child) => {
                if (child.userData.skillName) {
                    gsap.to(child.scale, {
                        x: 1, y: 1, z: 1,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                }
            });
        }
    }
    
    container.addEventListener('mousemove', onSkillHover);
    container.addEventListener('mouseleave', () => {
        hideSkillTooltip();
        // Reset all scales
        skillsScene.traverse((child) => {
            if (child.userData.skillName) {
                gsap.to(child.scale, {
                    x: 1, y: 1, z: 1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            }
        });
    });

    // Handle resize
    function handleSkillsResize() {
        skillsCamera.aspect = container.clientWidth / container.clientHeight;
        skillsCamera.updateProjectionMatrix();
        skillsRenderer.setSize(container.clientWidth, container.clientHeight);
    }
    
    window.addEventListener('resize', handleSkillsResize);
}

/**
 * Show skill tooltip
 */
function showSkillTooltip(skillData, x, y) {
    let tooltip = document.getElementById('skill-tooltip');
    if (!tooltip) {
        tooltip = document.createElement('div');
        tooltip.id = 'skill-tooltip';
        tooltip.className = 'fixed z-50 glass-dark rounded-lg p-3 pointer-events-none';
        document.body.appendChild(tooltip);
    }
    
    tooltip.innerHTML = `
        <div class="font-cosmic text-nebula-cyan text-sm">${skillData.skillName}</div>
        <div class="text-xs text-gray-400">${skillData.category}</div>
        <div class="text-xs text-nebula-gold">Level: ${skillData.level}%</div>
    `;
    
    tooltip.style.left = x + 10 + 'px';
    tooltip.style.top = y - 10 + 'px';
    tooltip.style.display = 'block';
}

/**
 * Hide skill tooltip
 */
function hideSkillTooltip() {
    const tooltip = document.getElementById('skill-tooltip');
    if (tooltip) {
        tooltip.style.display = 'none';
    }
}

/**
 * Create constellation for each skill group
 */
function createSkillConstellation(groupName, groupData) {
    const group = new THREE.Group();
    const skills = groupData.skills;
    const color = new THREE.Color(groupData.color);

    // Create central star (group name)
    const centralGeometry = new THREE.SphereGeometry(8, 16, 16);
    const centralMaterial = new THREE.MeshBasicMaterial({ 
        color: color,
        transparent: true,
        opacity: 0.8
    });
    const centralStar = new THREE.Mesh(centralGeometry, centralMaterial);
    group.add(centralStar);

    // Create orbiting skill planets
    skills.forEach((skill, index) => {
        const angle = (index / skills.length) * Math.PI * 2;
        const radius = 50 + Math.random() * 30;
        
        const skillGeometry = new THREE.SphereGeometry(3, 8, 8);
        const skillMaterial = new THREE.MeshBasicMaterial({ 
            color: color,
            transparent: true,
            opacity: 0.6
        });
        const skillPlanet = new THREE.Mesh(skillGeometry, skillMaterial);
        
        skillPlanet.position.x = Math.cos(angle) * radius;
        skillPlanet.position.y = Math.sin(angle) * radius;
        skillPlanet.position.z = (Math.random() - 0.5) * 20;
        
        group.add(skillPlanet);

        // Create orbit trail
        const orbitGeometry = new THREE.RingGeometry(radius - 2, radius + 2, 32);
        const orbitMaterial = new THREE.MeshBasicMaterial({ 
            color: color,
            transparent: true,
            opacity: 0.1,
            side: THREE.DoubleSide
        });
        const orbit = new THREE.Mesh(orbitGeometry, orbitMaterial);
        orbit.rotation.x = Math.PI / 2;
        group.add(orbit);
    });

    // Position the group
    group.position.set(
        groupData.position.x,
        groupData.position.y,
        groupData.position.z
    );

    skillsScene.add(group);
}

/**
 * Initialize scroll-triggered animations
 */
function initScrollAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Hero section animations
    gsap.from("#hero h1", {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        delay: 2.5
    });

    gsap.from("#hero p", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        delay: 3
    });

    gsap.from("#hero .cosmic-btn", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
        delay: 3.5
    });

    // Section reveal animations
    gsap.utils.toArray('section:not(#hero)').forEach((section, index) => {
        gsap.from(section, {
            y: 100,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            }
        });
    });

    // Project cards stagger animation
    gsap.from(".project-card", {
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
            trigger: "#projects",
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse"
        }
    });

    // Parallax effects
    gsap.utils.toArray('.animate-float').forEach((element) => {
        gsap.to(element, {
            y: -30,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut",
            scrollTrigger: {
                trigger: element,
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        });
    });
}

/**
 * Initialize navigation effects
 */
function initNavigationEffects() {
    const nav = document.getElementById('cosmic-nav');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    // Mobile menu toggle
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            
            if (!mobileMenu.classList.contains('hidden')) {
                gsap.from(mobileMenu.children[0].children, {
                    x: -50,
                    opacity: 0,
                    duration: 0.3,
                    stagger: 0.1,
                    ease: "power2.out"
                });
            }
        });
    }

    // Nav link smooth scrolling
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Close mobile menu if open
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }
        });
    });

    // Navigation background on scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        if (scrolled > 100) {
            nav.style.background = 'rgba(26, 15, 46, 0.9)';
            nav.style.backdropFilter = 'blur(20px)';
        } else {
            nav.style.background = 'transparent';
            nav.style.backdropFilter = 'none';
        }
    });
}

/**
 * Initialize contact form with cosmic effects
 */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        handleFormSubmission(form);
    });

    // Add focus effects to form inputs
    form.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('focus', () => {
            gsap.to(input, {
                scale: 1.02,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        input.addEventListener('blur', () => {
            gsap.to(input, {
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });
}

/**
 * Handle form submission with shooting star animation
 */
function handleFormSubmission(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    // Show loading state
    submitBtn.textContent = 'Transmitting... 🌟';
    submitBtn.disabled = true;

    // Create shooting star animation
    createShootingStar();

    // Simulate form submission
    setTimeout(() => {
        submitBtn.textContent = 'Transmission Sent! ✨';
        
        // Show success message
        showCosmicNotification('Your transmission has been received! 🚀', 'success');
        
        // Reset form
        setTimeout(() => {
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 3000);
    }, 2000);
}

/**
 * Create shooting star animation
 */
function createShootingStar() {
    const star = document.createElement('div');
    star.className = 'fixed w-2 h-2 bg-nebula-cyan rounded-full pointer-events-none z-50';
    star.style.left = '-100px';
    star.style.top = '100px';
    document.body.appendChild(star);

    gsap.to(star, {
        x: window.innerWidth + 100,
        y: -100,
        duration: 2,
        ease: "power2.out",
        onComplete: () => {
            star.remove();
        }
    });

    // Add trail effect
    gsap.to(star, {
        boxShadow: '0 0 20px #00ffff, -100px 0 10px rgba(0, 255, 255, 0.5)',
        duration: 2,
        ease: "power2.out"
    });
}

/**
 * Show cosmic notification
 */
function showCosmicNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 glass-dark px-6 py-4 rounded-xl z-50 font-cosmic text-sm transform translate-x-full transition-transform duration-500`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Auto hide
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 5000);
}

/**
 * Smooth scroll to section
 */
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const offsetTop = element.offsetTop - 80; // Account for fixed nav
        
        gsap.to(window, {
            duration: 1.5,
            scrollTo: offsetTop,
            ease: "power2.inOut"
        });
    }
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    // Mouse tracking for parallax effects
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX - windowHalfX) * 0.1;
        mouseY = (e.clientY - windowHalfY) * 0.1;
    });

    // Handle window resize
    window.addEventListener('resize', handleResize);

    // Project card interactions
    document.querySelectorAll('.project-card').forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                scale: 1.05,
                rotation: Math.random() * 4 - 2,
                duration: 0.5,
                ease: "power2.out"
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                scale: 1,
                rotation: 0,
                duration: 0.5,
                ease: "power2.out"
            });
        });
    });

    // Add cosmic hover effects to buttons
    document.querySelectorAll('.cosmic-btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, {
                scale: 1.05,
                boxShadow: '0 0 30px rgba(138, 43, 226, 0.6)',
                duration: 0.3,
                ease: "power2.out"
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                scale: 1,
                boxShadow: '0 0 20px rgba(138, 43, 226, 0.3)',
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });

    // Keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Close mobile menu
            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }
        }
    });
}

/**
 * Handle window resize
 */
function handleResize() {
    windowHalfX = window.innerWidth / 2;
    windowHalfY = window.innerHeight / 2;

    // Update starfield renderer
    if (renderer && camera) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }

    // Update skills renderer
    const skillsContainer = document.getElementById('skills-canvas');
    if (skillsRenderer && skillsCamera && skillsContainer) {
        skillsCamera.aspect = skillsContainer.offsetWidth / skillsContainer.offsetHeight;
        skillsCamera.updateProjectionMatrix();
        skillsRenderer.setSize(skillsContainer.offsetWidth, skillsContainer.offsetHeight);
    }
}

/**
 * Initialize additional animations
 */
function initializeAnimations() {
    // Add twinkle effect to constellation points
    document.querySelectorAll('.animate-twinkle').forEach((element, index) => {
        gsap.to(element, {
            opacity: Math.random() * 0.5 + 0.5,
            scale: Math.random() * 0.3 + 0.8,
            duration: Math.random() * 2 + 1,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut",
            delay: index * 0.2
        });
    });

    // Cosmic pulse animation for special elements
    document.querySelectorAll('.animate-pulse-glow').forEach((element) => {
        gsap.to(element, {
            boxShadow: '0 0 40px rgba(138, 43, 226, 0.8), 0 0 80px rgba(138, 43, 226, 0.3)',
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut"
        });
    });

    // Random cosmic events
    setInterval(createRandomCosmicEvent, 15000);
}

/**
 * Create random cosmic events for immersion
 */
function createRandomCosmicEvent() {
    const events = [
        () => createShootingStar(),
        () => createCosmicPulse(),
        () => createStarBurst()
    ];

    const randomEvent = events[Math.floor(Math.random() * events.length)];
    randomEvent();
}

/**
 * Create cosmic pulse effect
 */
function createCosmicPulse() {
    const pulse = document.createElement('div');
    pulse.className = 'fixed rounded-full border-2 border-nebula-cyan pointer-events-none z-30';
    pulse.style.left = Math.random() * window.innerWidth + 'px';
    pulse.style.top = Math.random() * window.innerHeight + 'px';
    pulse.style.width = '10px';
    pulse.style.height = '10px';
    document.body.appendChild(pulse);

    gsap.to(pulse, {
        width: '200px',
        height: '200px',
        opacity: 0,
        duration: 2,
        ease: "power2.out",
        onComplete: () => pulse.remove()
    });

    gsap.set(pulse, {
        x: '-50%',
        y: '-50%',
        transformOrigin: 'center'
    });
}

/**
 * Create star burst effect
 */
function createStarBurst() {
    const container = document.createElement('div');
    container.className = 'fixed pointer-events-none z-30';
    container.style.left = Math.random() * window.innerWidth + 'px';
    container.style.top = Math.random() * window.innerHeight + 'px';
    document.body.appendChild(container);

    // Create multiple stars in burst pattern
    for (let i = 0; i < 8; i++) {
        const star = document.createElement('div');
        star.className = 'absolute w-1 h-1 bg-nebula-gold rounded-full';
        container.appendChild(star);

        const angle = (i / 8) * Math.PI * 2;
        const distance = 50;

        gsap.to(star, {
            x: Math.cos(angle) * distance,
            y: Math.sin(angle) * distance,
            opacity: 0,
            duration: 1.5,
            ease: "power2.out",
            delay: i * 0.1
        });
    }

    setTimeout(() => container.remove(), 2000);
}

// Export functions for global access
window.scrollToSection = scrollToSection;
window.createShootingStar = createShootingStar;
window.showCosmicNotification = showCosmicNotification;