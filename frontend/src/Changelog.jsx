import React, { useRef } from 'react';

import AboutRelease from './components/AboutRelease.jsx';

import { CURRENT_VERSION, releases, upcomingRelease, secretRelease } from './releases.js';

export default function Changelog({ lang, releaseVersion= CURRENT_VERSION }) {
    const next=releaseVersion==="0.5"?secretRelease:upcomingRelease;
    const vi = lang === 'vi';

    const upcomingRef = useRef(null);

    function scrollToUpcoming() {
        upcomingRef.current?.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'instant'
                : 'smooth',
            block: 'start'
        });
    }

    return (
        <section className="changelog">
            <div className="page-heading changelog-heading">
                <h1>{vi ? 'Hành trình phát triển của website' : "My website's journey so far"}</h1>

                <button type="button" className="changelog-jump-button" onClick={scrollToUpcoming}>
                    <span>{vi ? 'Xem bản cập nhật sắp tới' : "Jump to What's Next"}</span>

                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M12 5v14" />
                        <path d="m5 12 7 7 7-7" />
                    </svg>
                </button>
            </div>

            {/* Historical releases */}
            <div className="release-list">
                {releases.filter(r=>releaseVersion!=="0.5"||r.version!=="0.5.1").map((release) => (
                    <article
                        key={release.version}
                        className={
                            release.version === releaseVersion
                                ? 'panel release-card release-current'
                                : 'panel release-card'
                        }
                    >
                        <div className="release-header">
                            <span className="release-version">v{release.version}</span>

                            {release.version === releaseVersion && (
                                <span className="release-badge">
                                    {vi ? 'Mới nhất' : 'Latest release'}
                                </span>
                            )}
                        </div>

                        <h2>{release.title[lang]}</h2>

                        <ul className="release-changes">
                            {release.changes[lang].map((change, index) => (
                                <li key={index}>{change}</li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>

            <article ref={upcomingRef} className="panel upcoming-release">
                <span className="section-kicker">{vi ? 'SẮP RA MẮT' : "WHAT'S NEXT"}</span>

                <h2>
                    v{next.version} — {next.title[lang]}
                </h2>

                <span className="planned-badge">{vi ? 'Đang lên kế hoạch' : 'Planned'}</span>

                <ul className="release-changes">
                    {next.changes[lang].map((change, index) => (
                        <li key={index}>{change}</li>
                    ))}
                </ul>
            </article>
        </section>
    );
}

