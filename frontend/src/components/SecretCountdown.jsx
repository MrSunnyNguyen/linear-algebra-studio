/// Code for Event Countdown
import React, { useEffect, useState } from 'react';

<<<<<<< Updated upstream
const REVEAL_AT = '2026-12-22T00:00:00-13:30';
const DEADLINE = new Date(REVEAL_AT).getTime();

=======
import { DEADLINE, END } from './winterTime.js';
>>>>>>> Stashed changes
const pad = (value) => String(value).padStart(2, '0');

export default function SecretCountdown({ lang = 'en' }) {
    const vi = lang === 'vi';

    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const timer = setInterval(() => {
            setNow(Date.now());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const remaining = Math.max(0, Math.ceil((DEADLINE - now) / 1000));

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

    return (
        <section className="secret-countdown">
            <span className="secret-countdown-kicker">LINEAR ALGEBRA STUDIO {'\u00B7'} v0.5.1</span>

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
                      ? 'Ding dong! 🔔 Sẽ có một món quà nho nhỏ được dành tặng cho các bạn ủng hộ sản phẩm "LAS" của mình đó!✨🎁🎄'
                      : 'Ding dong! 🔔 There will be a little gift for you all to appreciate who is supporting my "LAS" project.✨🎁🎄'}
            </p>

            {!finished && (
                <>
                    <div className="secret-countdown-timer" role="timer" aria-live="off">
                        {units.map(([value, label]) => (
                            <div className="secret-countdown-unit" key={label}>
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
<<<<<<< Updated upstream
                                ? 'Trước khi tới 5:30 a.m. theo giờ Washington, USA (UTC−8) 🇺🇸'
                                : 'Until 5:30 a.m. Washington (USA) time (UTC−8) 🇺🇸'}
=======
                                ? 'Trước khi tới 2:00 a.m. theo giờ Washington, USA (UTC−8) 🇺🇸'
                                : 'Until 2:00 a.m. Washington (USA) time (UTC−8) 🇺🇸'}
>>>>>>> Stashed changes
                        </span>
                    
                        <span>
                            {vi
<<<<<<< Updated upstream
                                ? 'Trước khi tới 1:30 p.m. theo giờ chuẩn UTC (UTC+0) 🌐'
                                : 'Until 1:30 p.m. UTC (UTC+0) 🌐'}
=======
                                ? 'Trước khi tới 10:00 a.m. theo giờ chuẩn UTC (UTC+0) 🌐'
                                : 'Until 10:00 a.m. UTC (UTC+0) 🌐'}
>>>>>>> Stashed changes
                        </span>
                    
                        <span>
                            {vi
<<<<<<< Updated upstream
                                ? 'Trước khi tới 20h30p theo giờ Việt Nam (UTC+7) 🇻🇳'
                                : 'Until 8:30 p.m. Vietnam time (UTC+7) 🇻🇳'}
=======
                                ? 'Trước khi tới 17:00 theo giờ Việt Nam (UTC+7) 🇻🇳'
                                : 'Until 5:00 p.m. Vietnam time (UTC+7) 🇻🇳'}
>>>>>>> Stashed changes
                        </span>
                    </div>

                    <p className="secret-countdown-hint">
                        {vi
                            ? 'Bí mật thì sẽ được bật mí sớm thôi... ;)'
                            : 'The secret will be figured out soon... ;)'}
                    </p>
                </>
            )}
        </section>
    );
}

