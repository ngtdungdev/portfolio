import {useCallback, useEffect, useRef, useState} from "react";

const navItems = [
    {id: 'home', label: 'Home'},
    {id: 'about', label: 'About'},
    {id: 'experience', label: 'Experience'},
    {id: 'education', label: 'Education'},
    {id: 'skills', label: 'Skills'},
    {id: 'projects', label: 'Projects'},
    {id: 'contact', label: 'Contact'},
];

interface NavbarProps {
    navOpen: boolean;
    onNavigate: () => void;
}

const Navbar = ({navOpen, onNavigate}: NavbarProps) => {
    const [activeId, setActiveId] = useState('home');
    const navRef = useRef<HTMLElement>(null);
    const activeBoxRef = useRef<HTMLDivElement>(null);
    const linkRefs = useRef(new Map<string, HTMLAnchorElement>());

    const setLinkRef = useCallback((id: string, element: HTMLAnchorElement | null) => {
        if (element) {
            linkRefs.current.set(id, element);
        } else {
            linkRefs.current.delete(id);
        }
    }, []);

    useEffect(() => {
        const sections = navItems
            .map(({id}) => document.getElementById(id))
            .filter((section): section is HTMLElement => section !== null);
        let frame = 0;

        const updateActiveSection = () => {
            frame = 0;
            const activationLine = Math.min(window.innerHeight * 0.35, 220);
            let currentSection = sections[0];

            for (const section of sections) {
                if (section.getBoundingClientRect().top <= activationLine) {
                    currentSection = section;
                } else {
                    break;
                }
            }

            if (currentSection) {
                setActiveId(currentSection.id);
            }
        };

        const scheduleUpdate = () => {
            if (!frame) {
                frame = window.requestAnimationFrame(updateActiveSection);
            }
        };

        window.addEventListener('scroll', scheduleUpdate, {passive: true});
        window.addEventListener('resize', scheduleUpdate);
        updateActiveSection();

        return () => {
            window.removeEventListener('scroll', scheduleUpdate);
            window.removeEventListener('resize', scheduleUpdate);
            if (frame) {
                window.cancelAnimationFrame(frame);
            }
        };
    }, []);

    useEffect(() => {
        const nav = navRef.current;
        const activeBox = activeBoxRef.current;
        const activeLink = linkRefs.current.get(activeId);

        if (!nav || !activeBox || !activeLink) {
            return;
        }

        const updateActiveBox = () => {
            activeBox.style.left = `${activeLink.offsetLeft}px`;
            activeBox.style.top = `${activeLink.offsetTop}px`;
            activeBox.style.width = `${activeLink.offsetWidth}px`;
            activeBox.style.height = `${activeLink.offsetHeight}px`;

            if (!navOpen && !window.matchMedia('(min-width: 48rem)').matches) {
                return;
            }

            const visibleLeft = nav.scrollLeft + nav.clientLeft + 8;
            const visibleRight = nav.scrollLeft + nav.clientWidth - 8;
            const linkLeft = activeLink.offsetLeft;
            const linkRight = linkLeft + activeLink.offsetWidth;

            if (linkLeft < visibleLeft) {
                nav.scrollTo({left: linkLeft - 8, behavior: 'smooth'});
            } else if (linkRight > visibleRight) {
                nav.scrollTo({left: linkRight - nav.clientWidth + 8, behavior: 'smooth'});
            }
        };

        const frame = window.requestAnimationFrame(updateActiveBox);
        window.addEventListener('resize', updateActiveBox);

        return () => {
            window.cancelAnimationFrame(frame);
            window.removeEventListener('resize', updateActiveBox);
        };
    }, [activeId, navOpen]);

    return (
        <nav
            id="primary-navigation"
            className={`navbar md:min-w-0 ${navOpen ? 'active' : ''}`}
            aria-label="Primary navigation"
            ref={navRef}
        >
            {navItems.map(({id, label}) => (
                <a
                    href={`#${id}`}
                    key={id}
                    ref={(element) => setLinkRef(id, element)}
                    className={`nav-link ${activeId === id ? 'active' : ''}`}
                    aria-current={activeId === id ? 'location' : undefined}
                    onClick={onNavigate}
                >
                    {label}
                </a>
            ))}
            <div className="active-box" ref={activeBoxRef} aria-hidden="true"></div>
        </nav>
    );
};

export default Navbar;
