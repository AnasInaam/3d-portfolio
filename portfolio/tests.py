from django.test import TestCase, Client
from django.urls import reverse

class PortfolioViewTests(TestCase):
    def setUp(self):
        self.client = Client()
    
    def test_portfolio_index_loads(self):
        """Test that the portfolio index page loads successfully"""
        response = self.client.get(reverse('portfolio_index'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Venture Beyond')
        self.assertContains(response, 'Code')
        self.assertContains(response, 'Anas Inaam')
    
    def test_portfolio_contains_sections(self):
        """Test that all main sections are present"""
        response = self.client.get(reverse('portfolio_index'))
        
        # Check for main sections
        self.assertContains(response, 'id="hero"')
        self.assertContains(response, 'id="skills"')
        self.assertContains(response, 'id="projects"')
        self.assertContains(response, 'id="about"')
        self.assertContains(response, 'id="contact"')
    
    def test_portfolio_includes_scripts(self):
        """Test that necessary scripts are included"""
        response = self.client.get(reverse('portfolio_index'))
        
        # Check for Three.js
        self.assertContains(response, 'three.min.js')
        # Check for GSAP
        self.assertContains(response, 'gsap.min.js')
        # Check for custom scripts
        self.assertContains(response, 'cosmic-portfolio.js')
        self.assertContains(response, 'easter-eggs.js')
        self.assertContains(response, 'accessibility.js')
    
    def test_portfolio_accessibility_features(self):
        """Test that accessibility features are present"""
        response = self.client.get(reverse('portfolio_index'))
        
        # Check for semantic HTML
        self.assertContains(response, '<nav')
        self.assertContains(response, '<section')
        self.assertContains(response, '<h1')
        self.assertContains(response, '<h2')
        
        # Check for accessibility features
        self.assertContains(response, 'title=')  # iframe has title attribute
        self.assertContains(response, 'focus:border-nebula-cyan')  # focus states present
    
    def test_portfolio_responsive_design(self):
        """Test responsive design elements"""
        response = self.client.get(reverse('portfolio_index'))
        
        # Check for viewport meta tag
        self.assertContains(response, 'name="viewport"')
        # Check for responsive classes
        self.assertContains(response, 'md:')
        self.assertContains(response, 'lg:')
    
    def test_portfolio_seo_elements(self):
        """Test SEO optimization elements"""
        response = self.client.get(reverse('portfolio_index'))
        
        # Check meta tags
        self.assertContains(response, 'meta name="description"')
        self.assertContains(response, 'meta name="keywords"')
        self.assertContains(response, 'meta property="og:')
        self.assertContains(response, 'meta property="twitter:')
