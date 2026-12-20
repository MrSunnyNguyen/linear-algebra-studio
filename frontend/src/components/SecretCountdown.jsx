/// Code for Event Countdown
import React, { useEffect, useState } from 'react';

const REVEAL_AT = '2026-12-22T00:00:00-00:00';
const DEADLINE = new Date(REVEAL_AT).getTime();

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
