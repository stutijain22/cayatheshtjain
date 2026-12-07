import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { googleLogout } from '@react-oauth/google';
import './Project.css';
import Button from '../components/Button';
import { useToast } from '../components/ToastContext';

const sections = ['home', 'know-your-ra', 'why-us', 'pricing', 'courses', 'faqs', 'contact'];

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();
    const { showToast } = useToast();

    useEffect(() => {
        // Check if user is logged in
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else {
            setUser(null);
        }
    }, [location.pathname]); // Update when navigating back from Login

    const handleLogout = () => {
        const userName = user?.name ? user.name.split(' ')[0] : 'User';
        googleLogout(); // Clears Google session
        localStorage.removeItem('user');
        localStorage.removeItem('isAuthenticated');
        setUser(null);
        setIsMenuOpen(false); // Close mobile drawer
        showToast(`Goodbye, ${userName}! Logged out successfully.`);
        navigate('/');
    };

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    useEffect(() => {
        const handleScroll = () => {
            // Only update active section if we are on the home page
            if (location.pathname !== '/') {
                if (activeSection !== '') setActiveSection('');
                return;
            }

            const scrollPosition = window.scrollY + 100; // Offset for header height
            const windowHeight = window.innerHeight;
            const scrollHeight = document.documentElement.scrollHeight;

            // Check if we are at the very bottom (footer area)
            if (window.scrollY + windowHeight >= scrollHeight - 50) {
                setActiveSection('');
                return;
            }

            let currentSection = '';
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const offsetTop = element.offsetTop;
                    const height = element.offsetHeight;

                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
                        currentSection = section;
                    }
                }
            }
            setActiveSection(currentSection);
        };

        window.addEventListener('scroll', handleScroll);
        // Call it initially
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, [location.pathname, activeSection]);

    const scrollToSection = (sectionId) => {
        if (location.pathname !== '/') {
            navigate('/', { state: { scrollTo: sectionId } });
        } else {
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                setActiveSection(sectionId); // Set active immediately on click
            }
        }
        setIsMenuOpen(false);
    };

    // Handle scrolling when navigating from other pages
    useEffect(() => {
        if (location.pathname === '/' && location.state?.scrollTo) {
            const sectionId = location.state.scrollTo;
            const element = document.getElementById(sectionId);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    setActiveSection(sectionId);
                }, 100);
            }
            // Clear state so it doesn't scroll again on refresh
            navigate(location.pathname, { replace: true, state: {} });
        }
    }, [location.pathname, location.state, navigate]);

    return (
        <header className="header">
            <div className="header-container">
                <div className="logo-container" onClick={() => scrollToSection('home')} style={{ cursor: 'pointer' }}>
                    <div className="header-logo-badge">
                        <video
                            className="header-logo-badge-video"
                            src="/headerLogoVideo.mp4"
                            autoPlay
                            muted
                            loop
                            playsInline
                            aria-hidden="true"
                        />
                        <img src="/signature-light.svg" alt="CA Yathesht Jain — Research Analyst" className="header-logo-badge-signature" />
                    </div>
                </div>

                <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
                    <ul className="nav-list">
                        {/* Main Navigation Items */}
                        {[
                            { id: 'know-your-ra', label: 'Know Your RA', to: '/know-your-ra' },
                            { id: 'pricing', label: 'Plans' },
                            { id: 'courses', label: 'Courses', to: '/courses' },
                            { id: 'blog', label: 'Blog', to: '/blog' },
                            { id: 'tools', label: 'Free Tools', to: '/tools' }
                        ].map((item) => {
                            const isActive = item.to
                                ? location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)
                                : location.pathname === '/' && activeSection === item.id;
                            const cls = `nav-link ${isActive ? 'active' : ''}`;
                            return (
                                <li className="nav-item" key={item.id}>
                                    {item.to ? (
                                        // A real link (search engines follow these; plain clickable text they don't)
                                        <Link
                                            to={item.to}
                                            className={cls}
                                            onClick={() => {
                                                window.scrollTo({ top: 0 });
                                                setIsMenuOpen(false);
                                            }}
                                        >
                                            {item.label}
                                        </Link>
                                    ) : (
                                        <span className={cls} onClick={() => scrollToSection(item.id)}>
                                            {item.label}
                                        </span>
                                    )}
                                </li>
                            );
                        })}

                        {user ? (
                            <li className="nav-item nav-account">
                                <Button variant="primary" className="logout-btn" onClick={handleLogout}>
                                    Logout ({user.name.split(' ')[0]})
                                </Button>
                            </li>
                        ) : (
                            <Link to="/auth" className="login-btn-link nav-account" onClick={() => setIsMenuOpen(false)}>
                                <Button variant="primary" className="login-btn">
                                    Login
                                </Button>
                            </Link>
                        )}
                    </ul>
                </nav>

                <button className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu} aria-label="Toggle Menu">
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </button>
            </div>
        </header>
    );
};

export default Header;
