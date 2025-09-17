from django.shortcuts import render

def index(request):
    """
    Portfolio homepage view with comprehensive galactic content
    """
    # Comprehensive skills organized by category with proficiency levels
    skills_data = {
        'Frontend Development': [
            {'name': 'HTML5', 'level': 95, 'experience': '5+ years', 'color': '#ff6b35'},
            {'name': 'CSS3', 'level': 90, 'experience': '5+ years', 'color': '#1572b6'},
            {'name': 'JavaScript', 'level': 92, 'experience': '4+ years', 'color': '#f7df1e'},
            {'name': 'React', 'level': 88, 'experience': '3+ years', 'color': '#61dafb'},
            {'name': 'Vue.js', 'level': 85, 'experience': '2+ years', 'color': '#4fc08d'},
            {'name': 'Tailwind CSS', 'level': 90, 'experience': '2+ years', 'color': '#06b6d4'},
            {'name': 'Bootstrap', 'level': 87, 'experience': '3+ years', 'color': '#7952b3'},
            {'name': 'SASS/SCSS', 'level': 85, 'experience': '3+ years', 'color': '#cc6699'},
        ],
        'Backend Development': [
            {'name': 'Python', 'level': 93, 'experience': '4+ years', 'color': '#3776ab'},
            {'name': 'Django', 'level': 90, 'experience': '3+ years', 'color': '#092e20'},
            {'name': 'Node.js', 'level': 85, 'experience': '2+ years', 'color': '#339933'},
            {'name': 'Express.js', 'level': 83, 'experience': '2+ years', 'color': '#000000'},
            {'name': 'REST APIs', 'level': 88, 'experience': '3+ years', 'color': '#ff6b35'},
            {'name': 'GraphQL', 'level': 75, 'experience': '1+ years', 'color': '#e10098'},
            {'name': 'PHP', 'level': 80, 'experience': '2+ years', 'color': '#777bb4'},
        ],
        'Database & Storage': [
            {'name': 'PostgreSQL', 'level': 87, 'experience': '3+ years', 'color': '#336791'},
            {'name': 'MongoDB', 'level': 85, 'experience': '2+ years', 'color': '#47a248'},
            {'name': 'MySQL', 'level': 83, 'experience': '3+ years', 'color': '#4479a1'},
            {'name': 'Redis', 'level': 78, 'experience': '1+ years', 'color': '#dc382d'},
            {'name': 'SQLite', 'level': 85, 'experience': '2+ years', 'color': '#003b57'},
        ],
        'DevOps & Tools': [
            {'name': 'Git & GitHub', 'level': 92, 'experience': '4+ years', 'color': '#f05032'},
            {'name': 'Docker', 'level': 80, 'experience': '2+ years', 'color': '#2496ed'},
            {'name': 'AWS', 'level': 75, 'experience': '1+ years', 'color': '#ff9900'},
            {'name': 'Linux', 'level': 85, 'experience': '3+ years', 'color': '#fcc624'},
            {'name': 'CI/CD', 'level': 78, 'experience': '1+ years', 'color': '#326ce5'},
            {'name': 'Nginx', 'level': 75, 'experience': '1+ years', 'color': '#009639'},
        ],
        'Design & 3D': [
            {'name': 'Three.js', 'level': 82, 'experience': '2+ years', 'color': '#000000'},
            {'name': 'GSAP', 'level': 85, 'experience': '2+ years', 'color': '#88ce02'},
            {'name': 'Figma', 'level': 80, 'experience': '2+ years', 'color': '#f24e1e'},
            {'name': 'Photoshop', 'level': 75, 'experience': '3+ years', 'color': '#31a8ff'},
            {'name': 'Blender', 'level': 70, 'experience': '1+ years', 'color': '#f5792a'},
        ]
    }
    
    # Comprehensive project portfolio
    projects_data = [
        {
            'title': 'E-Commerce Galactic Store',
            'description': 'A full-featured e-commerce platform with advanced shopping cart, payment integration, inventory management, and admin dashboard. Features include real-time notifications, advanced search, and mobile optimization.',
            'tech_stack': ['Django', 'React', 'PostgreSQL', 'Stripe', 'Redis', 'Docker'],
            'features': [
                'Real-time inventory tracking',
                'Advanced search and filtering',
                'Secure payment processing',
                'Admin dashboard with analytics',
                'Mobile-responsive design',
                'Email notifications'
            ],
            'status': 'Completed',
            'duration': '3 months',
            'github_url': 'https://github.com/anasinaam/galactic-store',
            'live_url': 'https://galactic-store.herokuapp.com',
            'image_emoji': '🛒'
        },
        {
            'title': 'Nebula Chat Application',
            'description': 'Real-time chat application with WebSocket connections, user authentication, private messaging, group chats, file sharing, and emoji reactions. Built with modern technologies for seamless communication.',
            'tech_stack': ['Node.js', 'Socket.io', 'React', 'MongoDB', 'JWT', 'Cloudinary'],
            'features': [
                'Real-time messaging',
                'Private and group chats',
                'File and image sharing',
                'Emoji reactions',
                'User authentication',
                'Message encryption'
            ],
            'status': 'Completed',
            'duration': '2 months',
            'github_url': 'https://github.com/anasinaam/nebula-chat',
            'live_url': 'https://nebula-chat.netlify.app',
            'image_emoji': '💬'
        },
        {
            'title': 'Stellar Analytics Dashboard',
            'description': 'Comprehensive data visualization dashboard for business analytics with interactive charts, real-time data updates, custom reports, and export functionality. Designed for enterprise-level data analysis.',
            'tech_stack': ['Python', 'Django', 'D3.js', 'Chart.js', 'PostgreSQL', 'Celery'],
            'features': [
                'Interactive data visualizations',
                'Real-time dashboard updates',
                'Custom report generation',
                'Data export (PDF, Excel)',
                'Role-based access control',
                'API integration'
            ],
            'status': 'Completed',
            'duration': '4 months',
            'github_url': 'https://github.com/anasinaam/stellar-analytics',
            'live_url': 'https://stellar-analytics.herokuapp.com',
            'image_emoji': '📊'
        },
        {
            'title': 'Cosmic Task Manager',
            'description': 'Advanced project management tool with team collaboration, task tracking, deadline management, file attachments, and progress visualization. Features Kanban boards and Gantt charts.',
            'tech_stack': ['Vue.js', 'Django REST', 'PostgreSQL', 'WebSocket', 'AWS S3'],
            'features': [
                'Kanban board interface',
                'Gantt chart visualization',
                'Team collaboration tools',
                'File attachment system',
                'Progress tracking',
                'Notification system'
            ],
            'status': 'In Development',
            'duration': '2 months (ongoing)',
            'github_url': 'https://github.com/anasinaam/cosmic-tasks',
            'live_url': 'https://cosmic-tasks.vercel.app',
            'image_emoji': '📋'
        },
        {
            'title': 'Portfolio 3D Galaxy',
            'description': 'This very portfolio website you\'re viewing! An immersive 3D galactic experience built with Three.js, featuring interactive starfields, skill constellations, and cosmic animations.',
            'tech_stack': ['Django', 'Three.js', 'GSAP', 'Tailwind CSS', 'WebGL'],
            'features': [
                '3D starfield background',
                'Interactive skill constellations',
                'Smooth scroll animations',
                'Responsive cosmic design',
                'Easter egg mini-games',
                'Accessibility optimized'
            ],
            'status': 'Completed',
            'duration': '1 month',
            'github_url': 'https://github.com/anasinaam/3d-portfolio',
            'live_url': '#',
            'image_emoji': '🌌'
        },
        {
            'title': 'AI Code Assistant',
            'description': 'Machine learning-powered code completion and suggestion tool with support for multiple programming languages, intelligent error detection, and code optimization recommendations.',
            'tech_stack': ['Python', 'TensorFlow', 'FastAPI', 'React', 'Docker', 'AWS'],
            'features': [
                'AI-powered code completion',
                'Multi-language support',
                'Error detection and fixes',
                'Code optimization hints',
                'Learning from user patterns',
                'VS Code extension'
            ],
            'status': 'In Development',
            'duration': '3 months (ongoing)',
            'github_url': 'https://github.com/anasinaam/ai-code-assistant',
            'live_url': 'https://ai-code-assistant.com',
            'image_emoji': '🤖'
        }
    ]
    
    # Personal information and bio
    personal_info = {
        'name': 'Anas Inaam',
        'title': 'Full-Stack Developer & 3D Enthusiast',
        'location': 'Earth, Milky Way Galaxy',
        'email': 'anas.inaam@cosmic.dev',
        'bio': '''Welcome to my digital cosmos! I'm a passionate full-stack developer with over 4 years of experience creating stellar digital experiences. My journey through the vast universe of code has led me to master multiple programming languages, frameworks, and cutting-edge technologies.

I specialize in creating immersive web applications that combine functionality with visual appeal. From interactive 3D experiences to robust backend systems, I believe that great software should feel like magic to users while maintaining elegant architecture under the hood.

When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, experimenting with 3D graphics and animations, or gazing at the real stars for inspiration. I'm always excited to take on new challenges and collaborate on projects that push the boundaries of what's possible on the web.''',
        'highlights': [
            '4+ years of full-stack development experience',
            '20+ successful projects completed',
            'Expertise in modern web technologies',
            'Passion for 3D graphics and interactive design',
            'Open-source contributor',
            'Always learning and evolving'
        ],
        'social_links': {
            'github': 'https://github.com/anasinaam',
            'linkedin': 'https://linkedin.com/in/anasinaam',
            'twitter': 'https://twitter.com/anasinaam',
            'email': 'mailto:anas.inaam@cosmic.dev'
        }
    }
    
    context = {
        'skills': skills_data,
        'projects': projects_data,
        'personal_info': personal_info,
        'current_year': 2025,
        # Legacy context for backward compatibility
        'name': personal_info['name'],
        'title': personal_info['title'],
        'bio': 'Exploring the cosmos of code, creating stellar digital experiences'
    }
    
    return render(request, 'portfolio/index.html', context)
