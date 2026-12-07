import React from 'react';

import { CURRENT_VERSION, releases, upcomingRelease } from './releases.js';

export default function Changelog({ lang }) {
    const vi = lang === 'vi';

    return (
        <section className="changelog">
            {/* Page heading */}
            <div className="page-heading">
                <span className="section-kicker">
                    {vi ? 'LỊCH SỬ PHÁT TRIỂN' : 'DEVELOPMENT HISTORY'}
                </span>

                <h1>{vi ? 'Hành trình phát triển' : 'The journey so far'}</h1>
            </div>

            {/* Historical releases */}
            <div className="release-list">
                {releases.map((release) => (
                    <article
                        key={release.version}
                        className={
                            release.version === CURRENT_VERSION
                                ? 'panel release-card release-current'
                                : 'panel release-card'
                        }
                    >
                        <div className="release-header">
                            <span className="release-version">v{release.version}</span>

                            {release.version === CURRENT_VERSION && (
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

            {/* Upcoming release */}
            <article className="panel upcoming-release">
                <span className="section-kicker">{vi ? 'SẮP RA MẮT' : "WHAT'S NEXT"}</span>

                <h2>
                    v{upcomingRelease.version} — {upcomingRelease.title[lang]}
                </h2>

                <span className="planned-badge">{vi ? 'Đang lên kế hoạch' : 'Planned'}</span>

                <ul className="release-changes">
                    {upcomingRelease.changes[lang].map((change, index) => (
                        <li key={index}>{change}</li>
                    ))}
                </ul>
            </article>
        </section>
    );
}
