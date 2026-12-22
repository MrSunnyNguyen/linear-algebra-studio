
/// Code for Event Countdown
import React, { useEffect, useState } from 'react';
import { DEADLINE, END } from './winterTime.js';

const pad = (value) => String(value).padStart(2, '0');

function formatEventTime(timeZone, lang) {
    return new Intl.DateTimeFormat(
        lang === 'vi' ? 'vi-VN' : 'en-US',
        {
            timeZone,
            hour: 'numeric',
            minute: '2-digit',
            hour12: lang !== 'vi'
        }
    ).format(new Date(DEADLINE));
}

export default function SecretCountdown({ lang = 'en' }) {
    const vi = lang === 'vi';

    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const timer = setInterval(() => {
            setNow(Date.now());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const remaining = Math.max(
        0,
        Math.ceil((DEADLINE - now) / 1000)
    );

    const hours = Math.floor(remaining / 3600);
    const minutes = Math.floor((remaining % 3600) / 60);
    const seconds = remaining % 60;

    const finished = remaining === 0;

    if (now >= END) return null;

    const units = [
        [hours, vi ? 'Giờ' : 'Hours'],
        [minutes, vi ? 'Phút' : 'Minutes'],
        [seconds, vi ? 'Giây' : 'Seconds']
    ];

    const waTime = formatEventTime(
        'America/Los_Angeles',
        lang
    );

    const utcTime = formatEventTime('UTC', lang);

    const vnTime = formatEventTime(
        'Asia/Ho_Chi_Minh',
        lang
    );

    return (
        <section className="secret-countdown">
            <span className="secret-countdown-kicker">
                LINEAR ALGEBRA STUDIO · v0.5.1
            </span>

            <h2>
                {finished
                    ? vi
                        ? 'Thời gian chờ đã kết thúc!'
                        : 'The wait is over!'
                    : vi
                      ? 'Shhhhh... Secret đang chào đón các bạn đó ;) ...'
                      : 'Shhhhh... Something surprising is coming ;) ...'}
            </h2>

            <p>
                {finished
                    ? vi
                        ? 'Hãy theo dõi mục Có gì mới để biết thêm.'
                        : 'Check What’s New for the latest updates.'
                    : vi
                      ? 'Ding dong! 🔔 Sẽ có một món quà nho nhỏ được dành tặng cho các bạn ủng hộ sản phẩm "LAS" của mình đó! ✨🎁🎄'
                      : 'Ding dong! 🔔 A little gift awaits everyone who has supported my LAS project! ✨🎁🎄'}
            </p>

            {!finished && (
                <>
                    <div
                        className="secret-countdown-timer"
                        role="timer"
                        aria-live="off"
                    >
                        {units.map(([value, label]) => (
                            <div
                                className="secret-countdown-unit"
                                key={label}
                            >
                                <strong>{pad(value)}</strong>
                                <span>{label}</span>
                            </div>
                        ))}
                    </div>

                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '6px',
                            margin: '16px 0 20px',
                            color: '#c5d5ed',
                            fontSize: '13px',
                            lineHeight: '1.6'
                        }}
                    >
                        <span>
                            {vi
                                ? `Trước khi tới ${waTime} theo giờ Washington, USA (UTC−8) 🇺🇸`
                                : `Until ${waTime} Washington (USA) time (UTC−8) 🇺🇸`}
                        </span>

                        <span>
                            {vi
                                ? `Trước khi tới ${utcTime} theo giờ chuẩn UTC (UTC+0) 🌐`
                                : `Until ${utcTime} UTC (UTC+0) 🌐`}
                        </span>

                        <span>
                            {vi
                                ? `Trước khi tới ${vnTime} theo giờ Việt Nam (UTC+7) 🇻🇳`
                                : `Until ${vnTime} Vietnam time (UTC+7) 🇻🇳`}
                        </span>
                    </div>

                    <p className="secret-countdown-hint">
                        {vi
                            ? 'Bí mật thì sẽ được bật mí sớm thôi... ;)'
                            : 'The secret will be revealed soon... ;)'}
                    </p>
                </>
            )}
        </section>
    );
}
