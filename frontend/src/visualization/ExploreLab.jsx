import React from 'react';
import {
    number,
    exact,
    clamp,
    interpolate,
    coordinates,
    multiply,
    identity,
    matrixAt,
    matrixPath,
    reductionFrame,
    resultReveal,
    project3
} from './animation.js';

import VectorSymbol, { VectorText } from '../components/VectorSymbol.jsx';

import { MathMatrix } from '../Learning.jsx';
const L = (vi, en, vn) => (vi ? vn : en);
const B = '#2563eb',
    C = '#d97706',
    A = '#0d9488';
const vector = (v) => v.map(number);
const matrix = (m) => m.map(vector);
const finite = (v) => v.every(Number.isFinite);
const origin = (n) => Array(n).fill(0);
const colors = [B, C, A, '#a855f7', '#e11d48', '#0891b2'];
const geomLimit = 1e60;
const safe = (v) => finite(v) && v.every((x) => Math.abs(x) <= geomLimit);

function makeScene(op, state) {
    const id = op.id,
        a = state.matrix,
        b = state.second,
        sections = state.result.sections;
    const result = sections.find((s) => s.label === 'result');
    const pairs = [];
    let map = null,
        note = 'reveal';
    const add = (before, after, name) => {
        if (
            before?.length === after?.length &&
            [2, 3].includes(before.length) &&
            safe(vector(before)) &&
            safe(vector(after))
        )
            pairs.push({ before, after, name });
    };
    if (['transform', 'transform-batch', 'determinant', 'inverse', 'compose'].includes(id)) {
        const raw = ['compose', 'inverse'].includes(id) ? result?.value : a;
        if (
            raw?.length >= 2 &&
            raw.length <= 3 &&
            raw.every((r) => r.length === raw.length) &&
            matrix(raw).every(safe)
        ) {
            map = matrix(raw);
            note = matrixPath(map);
            if (id === 'transform' && result?.kind === 'vector') add(b[0], result.value, 'v');
            else if (id === 'transform-batch' && result?.kind === 'matrix')
                b[0].forEach((_, j) =>
                    add(
                        b.map((r) => r[j]),
                        result.value.map((r) => r[j]),
                        `v${j + 1}`
                    )
                );
            else
                raw.forEach((_, j) =>
                    add(
                        identity(raw.length).map((r) => String(r[j])),
                        raw.map((r) => r[j]),
                        `e${j + 1}`
                    )
                );
        }
    } else if (
        ['vector-add', 'vector-subtract', 'vector-scale'].includes(id) &&
        result?.kind === 'vector'
    ) {
        add(a[0], result.value, 'u');
        note = 'vector';
    } else if (id === 'least-squares') {
        const projected = sections.find((s) => s.label === 'fitted' && s.kind === 'vector');
        if (projected && b) add(b[0], projected.value, 'b');
        note = 'projection';
    }
    if (!pairs.length) {
        sections
            .filter((s) => s.kind === 'basis')
            .forEach((s) =>
                s.value.forEach((v, i) =>
                    add(
                        v.map(() => '0'),
                        v,
                        `${s.label} ${i + 1}`
                    )
                )
            );
        sections
            .filter((s) => s.kind === 'vector')
            .forEach((s) =>
                add(
                    s.value.map(() => '0'),
                    s.value,
                    s.label
                )
            );
        if (id === 'cross' && a && b) {
            add(
                a[0].map(() => '0'),
                a[0],
                'u'
            );
            add(
                b[0].map(() => '0'),
                b[0],
                'v'
            );
        }
    }
    return { pairs, map, note, dim: map?.length || pairs[0]?.before.length || 2 };
}

// The viewport is a rotatable orthographic projection of genuine 3D coordinates.
// Camera motion is deliberately separate from edits to the mathematical problem.
function Scene({ scene, t, camera, vi, compare, onPointer, onWheel, onEdit }) {
    const { dim, map } = scene;
    const pairs = scene.pairs.filter((p) => p.before.length === dim);
    const frame = map ? matrixAt(map, t) : null;
    const current = (p) =>
        t === 1
            ? vector(p.after)
            : frame
              ? multiply(frame, vector(p.before))
              : interpolate(vector(p.before), vector(p.after), t);
    const edges = [];
    const grid = [];
    const unit = identity(dim);
    if (map) {
        for (let mask = 0; mask < 2 ** dim; mask++)
            for (let j = 0; j < dim; j++)
                if (!(mask & (1 << j))) {
                    const v = unit.map((_, i) => +!!(mask & (1 << i)));
                    const w = v.map((x, i) => (i === j ? 1 : x));
                    edges.push([v, w]);
                }
        if (dim === 2)
            for (let k = -2; k <= 2; k++)
                grid.push(
                    [
                        [k, -2],
                        [k, 2]
                    ],
                    [
                        [-2, k],
                        [2, k]
                    ]
                );
    }
    const all = [
        ...pairs.flatMap((p) => [vector(p.before), vector(p.after), current(p)]),
        ...edges.flatMap((e) => e.flatMap((v) => [v, multiply(map, v)])),
        ...grid.flatMap((e) => e.flatMap((v) => [v, multiply(map, v)]))
    ];
    const extent = Math.max(2, ...all.map((v) => Math.hypot(...v)));
    const scale = (145 / extent) * camera.zoom;
    const project = (v) => {
        const p = dim === 3 ? project3(v, camera.yaw, camera.pitch) : v;
        return [280 + camera.x + p[0] * scale, 205 + camera.y - p[1] * scale];
    };
    const point = (v) => project(v).join(',');
    const line = (a, b, color, props = {}) => {
        const p = project(a),
            q = project(b);
        return <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={color} {...props} />;
    };
    const arrow = (v, color, label, key, draggable = false) => {
        const p = project(v),
            o = project(origin(dim)),
            angle = Math.atan2(p[1] - o[1], p[0] - o[0]);
        const s = 9;
        return (
            <g key={key}>
                {line(origin(dim), v, color, { strokeWidth: 3 })}
                {Math.hypot(p[0] - o[0], p[1] - o[1]) > 1 && (
                    <polygon
                        fill={color}
                        points={`${p.join(',')} ${p[0] - s * Math.cos(angle - 0.45)},${p[1] - s * Math.sin(angle - 0.45)} ${p[0] - s * Math.cos(angle + 0.45)},${p[1] - s * Math.sin(angle + 0.45)}`}
                    />
                )}
                <circle
                    cx={p[0]}
                    cy={p[1]}
                    r={draggable ? 7 : 4}
                    fill={color}
                    className={draggable ? 'drag-point' : ''}
                    onMouseDown={
                        draggable
                            ? (e) => {
                                  e.stopPropagation();
                                  onEdit(e, scale);
                              }
                            : undefined
                    }
                >
                    <title>
                        {label}: ({coordinates(v)})
                    </title>
                </circle>
                <text x={p[0] + 9} y={p[1] - 8} fill={color} fontSize="12" fontWeight="600">
                    {label}
                </text>
            </g>
        );
    };
    return (
        <svg
            className="explore-scene"
            viewBox="0 0 560 410"
            role="img"
            aria-label={L(vi, 'Interactive coordinate space', 'Không gian tọa độ tương tác')}
            onMouseDown={onPointer}
            onWheel={onWheel}
        >
            <defs>
                <clipPath id="explore-clip">
                    <rect width="560" height="410" rx="12" />
                </clipPath>
            </defs>
            <g clipPath="url(#explore-clip)">
                {unit.map((v, i) => (
                    <g key={i}>
                        {line(
                            v.map((x) => -extent * x),
                            v.map((x) => extent * x),
                            'currentColor',
                            { opacity: 0.4 }
                        )}
                        <text
                            x={project(v.map((x) => extent * x))[0] + 5}
                            y={project(v.map((x) => extent * x))[1] - 5}
                            fill="currentColor"
                            fontSize="12"
                        >
                            {['x', 'y', 'z'][i]}
                        </text>
                    </g>
                ))}
                {grid.map(([v, w], i) => (
                    <g key={i}>
                        {compare && line(v, w, B, { opacity: 0.18, strokeDasharray: '3 4' })}
                        {line(multiply(frame, v), multiply(frame, w), C, { opacity: 0.38 })}
                    </g>
                ))}
                {edges.map(([v, w], i) => (
                    <g key={i}>
                        {compare && line(v, w, B, { opacity: 0.4, strokeDasharray: '4 4' })}
                        {line(multiply(frame, v), multiply(frame, w), C, { strokeWidth: 2 })}
                    </g>
                ))}
                {map && dim === 2 && (
                    <polygon
                        points={[
                            [0, 0],
                            [1, 0],
                            [1, 1],
                            [0, 1]
                        ]
                            .map((v) => point(multiply(frame, v)))
                            .join(' ')}
                        fill={C}
                        fillOpacity=".13"
                    />
                )}
                {pairs.map((p, i) => (
                    <g key={i}>
                        {compare && arrow(vector(p.before), B, `${p.name}₀`, 'before')}
                        {compare && arrow(vector(p.after), A, `${p.name}₁`, 'after')}
                        {arrow(current(p), C, p.name, 'current', false)}
                        {onEdit && i === 0 && arrow(vector(p.before), B, '↔', 'edit', true)}
                    </g>
                ))}
            </g>
        </svg>
    );
}

export default class ExploreLab extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            t: 0,
            playing: false,
            speed: 1,
            loop: false,
            compare: true,
            camera: { yaw: 0.55, pitch: 0.35, zoom: 1, x: 0, y: 0 }
        };
        this.tick = this.tick.bind(this);
    }
    componentWillUnmount() {
        cancelAnimationFrame(this.raf);
        this.cleanup?.();
    }
    componentDidUpdate(prev) {
        if (prev.result !== this.props.result || prev.state?.result !== this.props.state?.result) {
            cancelAnimationFrame(this.raf);
            this.setState({ t: 0, playing: false });
        }
    }
    seek(t) {
        cancelAnimationFrame(this.raf);
        this.setState({ t: clamp(t), playing: false });
    }
    toggle() {
        if (this.state.playing) {
            this.seek(this.state.t);
            return;
        }
        this.last = null;
        this.setState(
            (s) => ({ t: s.t >= 1 ? 0 : s.t, playing: true }),
            () => {
                this.raf = requestAnimationFrame(this.tick);
            }
        );
    }
    tick(now) {
        if (!this.state.playing) return;
        const elapsed = this.last === null ? 0 : Math.min(100, now - this.last);
        this.last = now;
        const t = this.state.t + (elapsed * this.state.speed) / 3500;
        if (t >= 1 && !this.state.loop) {
            this.setState({ t: 1, playing: false });
            return;
        }
        this.setState({ t: t >= 1 ? t % 1 : t }, () => {
            if (this.state.playing) this.raf = requestAnimationFrame(this.tick);
        });
    }
    drag(e, dim, editScale) {
        e.preventDefault();
        this.cleanup?.();
        const svg = e.currentTarget.closest('svg');
        const box = svg.getBoundingClientRect();
        const ratio = 560 / box.width;
        let x = e.clientX,
            y = e.clientY;
        const start = [x, y];
        const c = this.state.camera;
        const initial = this.props.state?.second?.[0]?.map(number);
        const edit = !!editScale && initial?.length === 2;
        const move = (event) => {
            const dx = (event.clientX - x) * ratio,
                dy = (event.clientY - y) * ratio;
            x = event.clientX;
            y = event.clientY;
            if (edit) {
                this.dragValue = [
                    initial[0] + ((x - start[0]) * ratio) / editScale,
                    initial[1] - ((y - start[1]) * ratio) / editScale
                ];
                return;
            }
            this.setState((s) => ({
                camera:
                    dim === 3 && !event.shiftKey
                        ? {
                              ...s.camera,
                              yaw: s.camera.yaw + dx * 0.008,
                              pitch: Math.max(-1.4, Math.min(1.4, s.camera.pitch + dy * 0.008))
                          }
                        : { ...s.camera, x: s.camera.x + dx, y: s.camera.y + dy }
            }));
        };
        const stop = () => {
            this.cleanup?.();
            if (edit && this.dragValue) {
                const v = this.dragValue.map((n) => String(Number(n.toFixed(3))));
                this.dragValue = null;
                this.props.onVectorEdit(v);
            }
        };
        this.cleanup = () => {
            window.removeEventListener('mousemove', move);
            window.removeEventListener('mouseup', stop);
            window.removeEventListener('blur', stop);
            this.cleanup = null;
        };
        window.addEventListener('mousemove', move);
        window.addEventListener('mouseup', stop);
        window.addEventListener('blur', stop);
    }
    render() {
        const { op, state, result, vi, onVectorEdit } = this.props;
        const { t, playing, speed, loop, compare, camera } = this.state;
        const reduction = !!result?.steps,
            data = reduction ? result : state?.result;
        if (!data) return null;
        const scene = reduction ? null : makeScene(op, state);
        const hasScene = scene && scene.pairs.length > 0;
        const frame = reduction ? reductionFrame(result.steps, t) : null;
        const count = reduction
            ? Math.max(1, result.steps.length - 1)
            : Math.max(
                  1,
                  (data.sections.find((s) => s.kind === 'matrix')?.value || []).flat().length || 10
              );
        const rows = reduction ? null : data.sections.find((s) => s.kind === 'matrix')?.value;
        const shown = rows ? resultReveal(rows, t) : 0;
        const reveal = rows?.map((r, i) =>
            r.map((v, j) => (i * r.length + j < shown ? exact(v) : '·'))
        );
        const canEdit =
            onVectorEdit && op?.id === 'transform' && scene?.dim === 2 && t === 0 && compare;
        const text = (en, vn) => L(vi, en, vn);
        return (
            <section
                className="panel explore-lab"
                aria-label={text('Animation laboratory', 'Phòng thí nghiệm animation')}
            >
                <div className="panel-heading">
                    <div>
                        <span className="section-kicker">EXPLORE / INTERACTIVE LAB</span>
                        <h2>{text('Mathematics in motion', 'Toán học chuyển động')}</h2>
                    </div>
                    <span className="dimension-label">
                        {reduction ? 'REF / RREF' : hasScene ? `${scene.dim}D` : 'DATA'}
                    </span>
                </div>
                <p className="muted">
                    {text(
                        'Replay the calculation using your actual input and Java result.',
                        'Phát lại phép toán bằng dữ liệu bạn nhập và kết quả Java.'
                    )}
                </p>
                {hasScene ? (
                    <div className="explore-viewport">
                        {op?.id === 'inverse' && (
                            <p className="muted">
                                {text(
                                    'Showing the inverse transformation A⁻¹ on the unit basis.',
                                    'Hiển thị phép biến đổi nghịch đảo A⁻¹ trên cơ sở đơn vị.'
                                )}
                            </p>
                        )}
                        {op?.id === 'compose' && (
                            <p className="muted">
                                {text(
                                    'Showing the composed transformation AB on the unit basis.',
                                    'Hiển thị ánh xạ hợp thành AB trên cơ sở đơn vị.'
                                )}
                            </p>
                        )}
                        <Scene
                            scene={scene}
                            t={t}
                            camera={camera}
                            vi={vi}
                            compare={compare}
                            onPointer={(e) => this.drag(e, scene.dim)}
                            onWheel={(e) =>
                                this.setState((s) => ({
                                    camera: {
                                        ...s.camera,
                                        zoom: Math.max(
                                            0.25,
                                            Math.min(4, s.camera.zoom * (e.deltaY > 0 ? 0.9 : 1.1))
                                        )
                                    }
                                }))
                            }
                            onEdit={canEdit ? (e, scale) => this.drag(e, scene.dim, scale) : null}
                        />
                        <p className="muted small">
                            {text(
                                scene.dim === 3
                                    ? 'Drag to orbit; Shift+drag to pan; wheel to zoom.'
                                    : 'Drag to pan; wheel to zoom.',
                                'Kéo để xoay/di chuyển; Shift+kéo để pan; cuộn để zoom.'
                            )}
                            {canEdit &&
                                text(
                                    ' Drag the blue vector endpoint to edit it (recalculates on release).',
                                    ' Kéo đầu vector xanh để chỉnh sửa (tính lại khi thả).'
                                )}
                        </p>
                        <div className="explore-legend">
                            <span style={{ color: B }}>{text('Before', 'Trước')}</span>
                            <span style={{ color: C }}>{text('Current', 'Hiện tại')}</span>
                            <span style={{ color: A }}>{text('After', 'Sau')}</span>
                        </div>
                        <div className="editor-tools">
                            <button
                                className="secondary"
                                onClick={() =>
                                    this.setState({
                                        camera: { yaw: 0.55, pitch: 0.35, zoom: 1, x: 0, y: 0 }
                                    })
                                }
                            >
                                {text('Reset camera', 'Đặt lại góc nhìn')}
                            </button>
                            <button
                                className="secondary"
                                onClick={() =>
                                    this.setState((s) => ({
                                        camera: {
                                            ...s.camera,
                                            zoom: Math.min(4, s.camera.zoom * 1.2)
                                        }
                                    }))
                                }
                            >
                                Zoom +
                            </button>
                            <button
                                className="secondary"
                                onClick={() =>
                                    this.setState((s) => ({
                                        camera: {
                                            ...s.camera,
                                            zoom: Math.max(0.25, s.camera.zoom / 1.2)
                                        }
                                    }))
                                }
                            >
                                Zoom −
                            </button>
                        </div>
                    </div>
                ) : reduction ? (
                    <div className="explore-matrix-pair">
                        <div>
                            <h3>{text('Before operation', 'Trước phép hàng')}</h3>
                            <MathMatrix rows={frame.before} />
                        </div>
                        <div
                            style={{
                                opacity: frame.index === frame.next ? 1 : 0.3 + 0.7 * frame.progress
                            }}
                        >
                            <h3>{text('Next exact state', 'Trạng thái chính xác tiếp theo')}</h3>
                            <MathMatrix rows={frame.after} step={frame.operation} />
                        </div>
                        <p>
                            {frame.operation.operation} · {frame.index + 1}/{result.steps.length}{' '}
                            {text('states', 'trạng thái')}
                        </p>
                    </div>
                ) : rows ? (
                    <div className="explore-reveal">
                        <h3>
                            {text('Reveal exact output cells', 'Hiện từng ô kết quả chính xác')}
                        </h3>
                        <MathMatrix rows={reveal} />
                        <p>
                            {shown}/{rows.flat().length}
                        </p>
                    </div>
                ) : (
                    <div className="explore-reveal">
                        {data.sections
                            .slice(0, Math.max(1, Math.ceil(t * data.sections.length)))
                            .map((s, i) => (
                                <p key={i}>
                                    {s.label}:{' '}
                                    {s.kind === 'rational'
                                        ? exact(s.value)
                                        : s.kind === 'boolean' ||
                                            s.kind === 'text' ||
                                            s.kind === 'integer'
                                          ? String(s.value)
                                          : text(
                                                'See exact result above',
                                                'Xem kết quả chính xác phía trên'
                                            )}
                                </p>
                            ))}
                    </div>
                )}
                <div className="explore-controls">
                    <div className="editor-tools">
                        <button className="secondary" onClick={() => this.seek(0)}>
                            {text('Before', 'Trước')}
                        </button>
                        <button
                            className="secondary"
                            onClick={() => this.seek((Math.ceil(t * count - 1e-8) - 1) / count)}
                        >
                            {text('Previous', 'Bước trước')}
                        </button>
                        <button className="primary" onClick={() => this.toggle()}>
                            {playing ? text('Pause', 'Tạm dừng') : text('Play', 'Phát')}
                        </button>
                        <button
                            className="secondary"
                            onClick={() => this.seek((Math.floor(t * count + 1e-8) + 1) / count)}
                        >
                            {text('Next', 'Bước sau')}
                        </button>
                        <button className="secondary" onClick={() => this.seek(1)}>
                            {text('After', 'Sau')}
                        </button>
                        <button
                            className="secondary"
                            onClick={() => {
                                this.seek(0);
                                this.setState({ playing: false }, () => this.toggle());
                            }}
                        >
                            {text('Replay', 'Phát lại')}
                        </button>
                    </div>
                    <label className="explore-timeline">
                        {text('Timeline', 'Dòng thời gian')} · {Math.round(t * 100)}%
                        <input
                            aria-label={text('Timeline', 'Dòng thời gian')}
                            type="range"
                            min="0"
                            max="1"
                            step="0.001"
                            value={t}
                            onChange={(e) => this.seek(Number(e.target.value))}
                        />
                    </label>
                    <div className="editor-tools">
                        <label>
                            {text('Speed', 'Tốc độ')}{' '}
                            <select
                                value={speed}
                                onChange={(e) => this.setState({ speed: Number(e.target.value) })}
                            >
                                {[0.25, 0.5, 1, 1.5, 2].map((n) => (
                                    <option key={n} value={n}>
                                        {n}×
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label>
                            <input
                                type="checkbox"
                                checked={loop}
                                onChange={(e) => this.setState({ loop: e.target.checked })}
                            />{' '}
                            {text('Loop', 'Lặp')}
                        </label>
                        {hasScene && (
                            <label>
                                <input
                                    type="checkbox"
                                    checked={compare}
                                    onChange={(e) => this.setState({ compare: e.target.checked })}
                                />{' '}
                                {text('Compare', 'So sánh')}
                            </label>
                        )}
                    </div>
                </div>
                {hasScene && (
                    <div className="coordinate-table">
                        <h3>{text('Coordinate inspector', 'Theo dõi tọa độ')}</h3>
                        {scene.pairs
                            .filter((p) => p.before.length === scene.dim)
                            .map((p, i) => {
                                const before = vector(p.before),
                                    after = vector(p.after),
                                    curr =
                                        t === 0
                                            ? before
                                            : t === 1
                                              ? after
                                              : scene.map
                                                ? multiply(matrixAt(scene.map, t), before)
                                                : interpolate(before, after, t);
                                return (
                                    <div key={i}>
                                        <strong>{p.name}</strong>
                                        <span>
                                            {text('Before', 'Trước')}: (
                                            {p.before.map(exact).join(', ')})
                                        </span>
                                        <span>
                                            {text('Current', 'Hiện tại')}:{' '}
                                            {t === 0
                                                ? `(${p.before.map(exact).join(', ')})`
                                                : t === 1
                                                  ? `(${p.after.map(exact).join(', ')})`
                                                  : `≈ (${coordinates(curr)})`}
                                        </span>
                                        <span>
                                            {text('After', 'Sau')}: ({p.after.map(exact).join(', ')}
                                            )
                                        </span>
                                    </div>
                                );
                            })}
                    </div>
                )}
                <p className="muted small">
                    {reduction
                        ? text(
                              'Exact snapshots from Java. The fade is a visual transition, not a new row operation.',
                              'Các trạng thái chính xác từ Java. Hiệu ứng chuyển cảnh không phải phép hàng mới.'
                          )
                        : scene.note === 'rotation'
                          ? text(
                                'Continuous rotation path; intermediate screen coordinates are approximate.',
                                'Đường quay liên tục; tọa độ trung gian là gần đúng.'
                            )
                          : scene.note === 'linear'
                            ? text(
                                  'Illustrative path A(t)=(1−t)I+tA. Intermediate matrices may be singular. Exact endpoints come from Java.',
                                  'Đường minh họa A(t)=(1−t)I+tA. Ma trận trung gian có thể suy biến. Kết quả cuối chính xác từ Java.'
                              )
                            : scene.note === 'reveal'
                              ? text(
                                    'Animated reveal of computed objects, not an algorithmic trajectory.',
                                    'Hiện dần đối tượng đã tính, không phải quỹ đạo thuật toán.'
                                )
                              : text(
                                    'Illustrative interpolation; Java provides exact endpoints.',
                                    'Nội suy minh họa; Java cung cấp kết quả chính xác.'
                                )}
                </p>
            </section>
        );
    }
}
