import React, { useEffect, useState } from 'react';

export default function BackToTop({ lang = 'en' }) {
    const [visible, setVisible] = useState(false);

    const label = lang === 'vi' ? 'Về đầu trang' : 'Back to top';

    useEffect(() => {
        function handleScroll() {
            setVisible(window.scrollY > 400);
        }

        window.addEventListener('scroll', handleScroll, {
            passive: true
        });

        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    function scrollToTop() {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? 'instant' : 'smooth'
        });
    }

    return (
        <button
            type="button"
            className={`back-to-top ${visible ? 'is-visible' : ''}`}
            onClick={scrollToTop}
            aria-label={label}
            aria-hidden={!visible}
            tabIndex={visible ? 0 : -1}
        >
            <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M12 19V5" />
                <path d="m5 12 7-7 7 7" />
            </svg>

            <span className="back-to-top-tooltip">{label}</span>
        </button>
    );
}
