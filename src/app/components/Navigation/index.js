'use client'
 
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import styles from './Navigation.module.scss'
import IconHamburger from '../Icons/IconHamburger'
import IconClose from '../Icons/IconClose'

const navigationMenu = [
    { label: 'Home', href: '/', accent: 'var(--colour-green-01)' },
    { label: 'Our Apps', href: '/our-apps', accent: 'var(--colour-yellow)' },
    { label: 'Our Services', href: '/our-services', accent: 'var(--colour-blue)' },
]

const Navigation = ({ bookDemoUrl, isMobileMenuOpen, setIsMobileMenuOpen }) => {
    const pathname = usePathname();

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    }

    return (
        <>
            <div className={`${styles.navigationMenu} ${isMobileMenuOpen ? 'd-flex' : 'd-none d-lg-flex'}`}>
                <ul className="list-unstyled m-0 p-0 d-flex">
                    {navigationMenu.map((link, i) => {
                        const isActive = pathname === link.href;
                        return (
                            <li key={link.label} style={{ '--i': i }}>
                                <Link
                                    href={link.href}
                                    className={`cta__btn ${isActive ? 'active' : ''}`}
                                    style={isActive ? { backgroundColor: link.accent, borderColor: link.accent } : undefined}
                                    aria-current={isActive ? 'page' : undefined}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
                {bookDemoUrl && 
                    <div className={styles.bookDemoButton}>
                        <a href={bookDemoUrl} target="_blank" className="cta__btn cta__btn--transparent d-lg-none">Book a call</a>
                    </div>
                }
            </div>
            <div className={`cta__btn ${styles.mobileMenu} d-lg-none order-last`} onClick={toggleMobileMenu}>
                {!isMobileMenuOpen ? <IconHamburger /> : <IconClose />}
            </div>
        </>
    )
};

export default Navigation;
