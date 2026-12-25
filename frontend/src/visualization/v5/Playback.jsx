import React, { useEffect, useRef, useState } from 'react';
import { tr } from './math.js';

export default function Playback({ vi, count = 0, children, duration = 4500, title }) {
    const [t, setT] = useState(0),
        [playing, setPlaying] = useState(false);
    const [speed, setSpeed] = useState(1),
        [compare, setCompare] = useState(true),
        [labels, setLabels] = useState(true);
    const current = useRef(0);
    const seek = (value) => {
        setPlaying(false);
        current.current = Math.max(0, Math.min(1, value));
        setT(current.current);
    };
    useEffect(() => {
        if (!playing) return;
        let frame, last;
        const tick = (now) => {
            if (last !== undefined)
                current.current = Math.min(
                    1,
                    current.current + (Math.min(100, now - last) * speed) / duration
                );
            last = now;
            setT(current.current);
            if (current.current >= 1) setPlaying(false);
            else frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [playing, speed, duration]);
    const toggle = () => {
        if (playing) {
            setPlaying(false);
            return;
        }
        if (current.current >= 1) {
            current.current = 0;
            setT(0);
        }
        setPlaying(true);
    };
    const steps = Math.max(1, count),
        index = Math.min(steps, Math.floor(t * steps + 1e-8));
    return (
        <div className="v5-playback">
            {title && <h3>{title}</h3>}
            <div className="v5-controls">
                <div className="v5-buttons">
                    <button className="primary" onClick={toggle}>
                        {playing ? tr(vi, 'Pause', 'Tạm dừng') : tr(vi, 'Play', 'Phát')}
                    </button>
                    <button
                        className="secondary"
                        onClick={() => seek(Math.max(0, Math.ceil(t * steps - 1e-8) - 1) / steps)}
                        disabled={t === 0}
                    >
                        ← {tr(vi, 'Back', 'Lùi')}
                    </button>
                    <button
                        className="secondary"
                        onClick={() => seek((index + 1) / steps)}
                        disabled={t === 1}
                    >
                        {tr(vi, 'Next', 'Tiếp')} →
                    </button>
                    <button className="secondary" onClick={() => seek(0)}>
                        {tr(vi, 'Before', 'Trước')}
                    </button>
                    <button className="secondary" onClick={() => seek(1)}>
                        {tr(vi, 'After', 'Sau')}
                    </button>
                    <label>
                        {tr(vi, 'Speed', 'Tốc độ')}{' '}
                        <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
                            <option value="0.25">0.25×</option>
                            <option value="0.5">0.5×</option>
                            <option value="1">1×</option>
                            <option value="2">2×</option>
                        </select>
                    </label>
                </div>
                <label className="v5-slider">
                    {count
                        ? `${tr(vi, 'Step', 'Bước')} ${index}/${count}`
                        : `${Math.round(t * 100)}%`}
                    <input
                        aria-label={tr(vi, 'Animation progress', 'Tiến trình')}
                        type="range"
                        min="0"
                        max={count || 1000}
                        step="1"
                        value={count ? index : Math.round(t * 1000)}
                        onChange={(e) => seek(Number(e.target.value) / (count || 1000))}
                    />
                </label>
                <div className="v5-buttons">
                    <label>
                        <input
                            type="checkbox"
                            checked={compare}
                            onChange={(e) => setCompare(e.target.checked)}
                        />{' '}
                        {tr(vi, 'Compare before/after', 'So sánh trước/sau')}
                    </label>
                    <label>
                        <input
                            type="checkbox"
                            checked={labels}
                            onChange={(e) => setLabels(e.target.checked)}
                        />{' '}
                        {tr(vi, 'Labels', 'Nhãn')}
                    </label>
                </div>
            </div>
            {children({ t, index, compare, labels })}
        </div>
    );
}
