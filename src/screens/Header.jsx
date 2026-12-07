import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Project.css';
import Button from '../components/Button';
import { useToast } from '../components/ToastContext';
import { useAuth } from '../components/AuthContext';
import { logout } from '../auth';

const sections = ['home', 'know-your-ra', 'why-us', 'pricing', 'courses', 'faqs', 'contact'];

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const profileRef = useRef(null);
    const { user, displayName, hasPurchased } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const { showToast } = useToast();

    const handleLogout = async () => {
        const userName = displayName ? displayName.split(' ')[0] : 'User';
        try {
            await logout();
            setIsMenuOpen(false); // Close mobile drawer
            setIsProfileOpen(false);
            showToast(`Goodbye, ${userName}! Logged out successfully.`);
            navigate('/');
        } catch (err) {
            console.error('Logout failed:', err);
            showToast('Logout failed. Please try again.', 'error');
        }
    };

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    // Close the profile menu when clicking outside it or pressing Escape
    useEffect(() => {
        if (!isProfileOpen) return undefined;
        const onClick = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) setIsProfileOpen(false);
        };
        const onKey = (e) => e.key === 'Escape' && setIsProfileOpen(false);
        document.addEventListener('mousedown', onClick);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onClick);
            document.removeEventListener('keydown', onKey);
        };
    }, [isProfileOpen]);

    const initial = (displayName || user?.email || 'U').trim().charAt(0).toUpperCase();
    const avatar = (size) =>
        user?.photoURL ? (
            <img src={user.photoURL} alt="" className={`nav-profile-avatar ${size}`} referrerPolicy="no-referrer" />
        ) : (
            <span className={`nav-profile-avatar nav-profile-initial ${size}`}>{initial}</span>
        );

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
                            <li className="nav-item nav-account nav-profile" ref={profileRef}>
                                <button
                                    type="button"
                                    className="nav-profile-btn"
                                    onClick={() => setIsProfileOpen((o) => !o)}
                                    aria-haspopup="menu"
                                    aria-expanded={isProfileOpen}
                                    aria-label="Open profile menu"
                                >
                                    {avatar('sm')}
                                    <span className="nav-profile-name">{(displayName || 'User').split(' ')[0]}</span>
                                    <svg className="nav-profile-chevron" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M6 9l6 6 6-6" />
                                    </svg>
                                </button>

                                {isProfileOpen && (
                                    <div className="nav-profile-menu" role="menu">
                                        <div className="nav-profile-head">
                                            {avatar('lg')}
                                            <div className="nav-profile-id">
                                                <strong>{displayName || 'User'}</strong>
                                                {user.email && <span>{user.email}</span>}
                                            </div>
                                        </div>

                                        <div className={`nav-profile-plan ${hasPurchased ? 'is-active' : ''}`}>
                                            <span className="nav-profile-plan-label">Plan</span>
                                            {hasPurchased ? (
                                                <span className="nav-profile-plan-status">✓ Subscribed</span>
                                            ) : (
                                                <button type="button" role="menuitem" className="nav-profile-plan-link"
                                                    onClick={() => { setIsProfileOpen(false); scrollToSection('pricing'); }}>
                                                    View plans →
                                                </button>
                                            )}
                                        </div>

                                        <button type="button" role="menuitem" className="nav-profile-logout" onClick={handleLogout}>
                                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                                <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4" />
                                            </svg>
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </li>
                        ) : (
                            <li className="nav-item nav-account nav-auth-btns">
                                <Link to="/auth" className="login-btn-link" onClick={() => setIsMenuOpen(false)}>
                                    <Button variant="primary" className="login-btn">
                                        Login
                                    </Button>
                                </Link>
                                <Link to="/signup" className="login-btn-link" onClick={() => setIsMenuOpen(false)}>
                                    <Button variant="primary" className="signup-btn">
                                        Sign Up
                                    </Button>
                                </Link>
                            </li>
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
