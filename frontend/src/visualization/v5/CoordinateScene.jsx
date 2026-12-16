import React, { useEffect, useId, useRef, useState } from 'react';
import { add, scale, sub, norm, unit, safe, label, tr, zero } from './math.js';
import { project3 } from '../animation.js';

import SvgVectorLabel, { vectorLabelNotation } from '../../components/SvgVectorLabel.jsx';

import { VectorText } from '../../components/VectorSymbol.jsx';

export const palette = ['#2563eb', '#0d9488', '#d97706', '#a855f7', '#e11d48', '#0891b2'];
const W = 540,
    H = 380;
const initialCamera = { x: 0, y: 0, zoom: 1, yaw: 0.65, pitch: 0.45 };
function tickSize(extent) {
    const raw = extent / 4,
        p = 10 ** Math.floor(Math.log10(raw));
    return [1, 2, 5, 10].map((n) => n * p).find((n) => n >= raw) || 10 * p;
}

// Vectors use real coordinates; the camera only changes their screen projection.
export default function CoordinateScene({
    vi,
    dim = 2,
    vectors = [],
    segments = [],
    planes = [],
    extentPoints = [],
    labels = true,
    title,
    children
}) {
    const uid = useId(),
        drag = useRef(null),
        sceneRef = useRef(null),
        [camera, setCamera] = useState(initialCamera);
    const points = [
        ...vectors.flatMap((v) => [v.from || zero(dim), v.to]),
        ...segments.flatMap((s) => [s.a, s.b]),
        ...planes.flatMap((p) => p.points),
        ...extentPoints
    ];

    const sceneAvailable = [2, 3].includes(dim) && points.every((p) => p.length === dim && safe(p));

    useEffect(() => {
        const svg = sceneRef.current;

        if (!svg) {
            return;
        }

        function handleWheel(event) {
            event.preventDefault();
            event.stopPropagation();

            const zoomFactor = event.deltaY < 0 ? 1.12 : 1 / 1.12;

            setCamera((current) => ({
                ...current,
                zoom: Math.max(0.25, Math.min(5, current.zoom * zoomFactor))
            }));
        }

        svg.addEventListener('wheel', handleWheel, {
            passive: false
        });

        return () => {
            svg.removeEventListener('wheel', handleWheel);
        };
    }, [sceneAvailable]);

    if (!sceneAvailable)
        return (
            <p className="notice">
                {tr(
                    vi,
                    'Geometry unavailable at this dimension or scale. Use the exact result.',
                    'Không thể vẽ ở số chiều hoặc độ lớn này. Xem kết quả chính xác.'
                )}
            </p>
        );
    const extent = Math.max(1, ...points.map(norm)) * 1.2,
        tick = tickSize(extent),
        edge = Math.ceil(extent / tick) * tick;
    const factor = (144 / edge) * camera.zoom;
    const project = (v) => {
        const p = dim === 3 ? project3(v, camera.yaw, camera.pitch) : v;
        return [W / 2 + camera.x + p[0] * factor, H / 2 + camera.y - p[1] * factor];
    };
    const line = (a, b, props) => {
        const p = project(a),
            q = project(b);
        return <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} {...props} />;
    };
    const ticks = Array.from(
        { length: 2 * Math.round(edge / tick) + 1 },
        (_, i) => (i - Math.round(edge / tick)) * tick
    );
    const occupied = [];
    function place(p, text) {
        const width = Math.max(15, text.length * 6.8);
        const offsets = [
            [8, -10],
            [8, 15],
            [-width - 8, -10],
            [-width - 8, 15],
            [8, -27],
            [-width - 8, 32]
        ];
        for (const [dx, dy] of offsets) {
            const x = p[0] + dx,
                y = p[1] + dy;
            const box = [x - 2, y - 12, x + width + 2, y + 3];
            if (
                box[0] < 2 ||
                box[1] < 2 ||
                box[2] > W - 2 ||
                box[3] > H - 2 ||
                occupied.some(
                    (b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]
                )
            )
                continue;
            occupied.push(box);
            return [x, y];
        }
        return null;
    }
    const down = (e) => {
        if (e.button !== 0) return;

        e.preventDefault();
        const rect = e.currentTarget.getBoundingClientRect();
        drag.current = { x: e.clientX, y: e.clientY, c: camera, ratio: W / rect.width };
        e.currentTarget.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
        if (!drag.current) return;
        const d = drag.current,
            dx = (e.clientX - d.x) * d.ratio,
            dy = (e.clientY - d.y) * d.ratio;
        setCamera(
            dim === 3 && !e.shiftKey
                ? {
                      ...d.c,
                      yaw: d.c.yaw + dx * 0.009,
                      pitch: Math.max(-1.45, Math.min(1.45, d.c.pitch + dy * 0.009))
                  }
                : { ...d.c, x: d.c.x + dx, y: d.c.y + dy }
        );
    };
    return (
        <figure className="v5-scene">
            <figcaption>{title}</figcaption>
            <div className="v5-camera">
                <button
                    className="secondary"
                    onClick={() => setCamera((c) => ({ ...c, zoom: Math.min(5, c.zoom * 1.25) }))}
                >
                    +
                </button>
                <button
                    className="secondary"
                    onClick={() =>
                        setCamera((c) => ({ ...c, zoom: Math.max(0.25, c.zoom / 1.25) }))
                    }
                >
                    −
                </button>
                <button className="secondary" onClick={() => setCamera(initialCamera)}>
                    {tr(vi, 'Reset view', 'Đặt lại góc nhìn')}
                </button>
            </div>

            <svg
                ref={sceneRef}
                viewBox={`0 0 ${W} ${H}`}
                style={{
                    userSelect: 'none',
                    WebkitUserSelect: 'none',
                    touchAction: 'none'
                }}

                role="img"
                aria-label={title || tr(vi, 'Coordinate scene', 'Hệ tọa độ')}
                onPointerDown={down}
                onPointerMove={move}
                onPointerUp={() => (drag.current = null)}
                onPointerCancel={() => (drag.current = null)}
                onLostPointerCapture={() => (drag.current = null)}
            >
                <defs>
                    <clipPath id={`${uid}-clip`}>
                        <rect width={W} height={H} />
                    </clipPath>
                </defs>
                <g clipPath={`url(#${uid}-clip)`}>
                    {ticks.map((k, i) => (
                        <g key={i}>
                            {line(
                                dim === 2 ? [k, -edge] : [k, -edge, 0],
                                dim === 2 ? [k, edge] : [k, edge, 0],
                                { className: 'v5-gridline' }
                            )}
                            {line(
                                dim === 2 ? [-edge, k] : [-edge, k, 0],
                                dim === 2 ? [edge, k] : [edge, k, 0],
                                { className: 'v5-gridline' }
                            )}
                        </g>
                    ))}
                    {planes.map((p, i) => (
                        <polygon
                            key={i}
                            points={p.points.map((v) => project(v).join(',')).join(' ')}
                            fill={p.color}
                            fillOpacity=".12"
                            stroke={p.color}
                            strokeOpacity=".7"
                        />
                    ))}
                    {Array.from({ length: dim }, (_, i) => (
                        <g key={i}>
                            {line(scale(unit(dim, i), -edge), scale(unit(dim, i), edge), {
                                className: 'v5-axis'
                            })}
                            {ticks
                                .filter((k) => k !== 0)
                                .map((k) => {
                                    const p = project(scale(unit(dim, i), k));
                                    return (
                                        <text
                                            key={k}
                                            x={p[0] + (i === 0 ? 0 : 5)}
                                            y={p[1] + (i === 0 ? 15 : -4)}
                                            className="v5-tick"
                                            textAnchor={i === 0 ? 'middle' : 'start'}
                                        >
                                            {Number(k.toPrecision(3))}
                                        </text>
                                    );
                                })}
                            <text
                                x={project(scale(unit(dim, i), edge))[0] + 8}
                                y={project(scale(unit(dim, i), edge))[1] - 8}
                                className="v5-axis-label"
                            >
                                {'xyz'[i]}
                            </text>
                        </g>
                    ))}
                    <text
                        x={project(zero(dim))[0] + 5}
                        y={project(zero(dim))[1] + 14}
                        className="v5-tick"
                    >
                        0
                    </text>
                    {segments.map((s, i) => (
                        <g key={i}>
                            {line(s.a, s.b, {
                                stroke: s.color || 'currentColor',
                                strokeWidth: s.width || 1.5,
                                strokeDasharray: s.dashed ? '5 5' : undefined,
                                opacity: s.opacity ?? 0.8
                            })}
                        </g>
                    ))}
                    {vectors.map((v, i) => {
                        const from = v.from || zero(dim),
                            p = project(v.to),
                            o = project(from),
                            angle = Math.atan2(p[1] - o[1], p[0] - o[0]),
                            c = v.color || palette[i % palette.length],
                            text = v.name || '',
                            pos = labels && text ? place(p, text) : null;
                        return (
                            <g key={i} opacity={v.opacity ?? 1}>
                                {line(from, v.to, {
                                    stroke: c,
                                    strokeWidth: v.width || 2.6,
                                    strokeDasharray: v.dashed ? '5 5' : undefined
                                })}
                                {Math.hypot(p[0] - o[0], p[1] - o[1]) > 2 ? (
                                    <polygon
                                        fill={c}
                                        points={`${p.join(',')} ${p[0] - 9 * Math.cos(angle - 0.45)},${p[1] - 9 * Math.sin(angle - 0.45)} ${p[0] - 9 * Math.cos(angle + 0.45)},${p[1] - 9 * Math.sin(angle + 0.45)}`}
                                    />
                                ) : (
                                    <circle cx={p[0]} cy={p[1]} r="3.5" fill={c} />
                                )}
                                <title>
                                    {text}: ({label(v.to)})
                                </title>
                                {pos && (
                                    <SvgVectorLabel
                                        x={pos[0]}
                                        y={pos[1]}
                                        fill={c}
                                        className="v5-vector-label"
                                        value={text}
                                    />
                                )}
                            </g>
                        );
                    })}
                    {children && children(project)}
                </g>
            </svg>
            <div className="v5-legend">
                {vectors
                    .filter((v) => v.name && !v.dashed)
                    .map((v, i) => (
                        <span key={i}>
                            <i style={{ background: v.color || palette[i % palette.length] }} />
                            <VectorText value={vectorLabelNotation(v.name)} />
                            {': '}({label(v.to)})
                        </span>
                    ))}
            </div>
            <small>
                {tr(
                    vi,
                    dim === 3
                        ? 'Drag to orbit; Shift + drag to pan.'
                        : 'Drag to pan. Use +/− to zoom.',
                    dim === 3
                        ? 'Kéo để xoay; Shift + kéo để di chuyển.'
                        : 'Kéo để di chuyển; dùng +/− để thu phóng.'
                )}{' '}
                {tr(vi, 'Screen coordinates are approximate.', 'Tọa độ trên hình là gần đúng.')}
            </small>
        </figure>
    );
}
