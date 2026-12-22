import React, { useEffect, useRef, useState } from 'react';
import { DEADLINE, END } from './winterTime.js';
import { mountWinter, prepareWinterAudio } from './winter.js';
import './winter.css';

function active() {
    const now = Date.now();
    return now >= DEADLINE && now < END;
}

export function useWinter() {
    const [winter, setWinter] = useState(active);
    useEffect(() => {
        let timer;
        function check() {
            clearTimeout(timer);
            setWinter(active());
            const now = Date.now();
            if (now < END) timer = setTimeout(check, Math.min(60000, (now < DEADLINE ? DEADLINE : END) - now + 5));
        }
        check();
        // Arm audio before the countdown reaches zero, on a real interaction.
        function armAudio(){
            if(Date.now()<DEADLINE)prepareWinterAudio();
        }
        document.addEventListener('pointerdown', armAudio, {passive:true});
        document.addEventListener('keydown', armAudio);
        document.addEventListener('visibilitychange', check);
        return () => {
            clearTimeout(timer);
            document.removeEventListener('pointerdown', armAudio);
            document.removeEventListener('keydown', armAudio);
            document.removeEventListener('visibilitychange', check);
        };
    }, []);
    return winter;
}

export function WinterScene({ lang }) {
    const host = useRef(null);
    useEffect(() => mountWinter(host.current, lang), [lang]);
    return <div ref={host} className="las-winter" />;
}
