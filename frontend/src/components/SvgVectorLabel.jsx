import React, { useLayoutEffect, useRef, useState } from 'react';

export function vectorLabelNotation(value) {
    const text = String(value ?? '');

    const expressions = {
        Av: 'A@v(v)',
        Ax: 'A@v(x)',
        ku: 'k@v(u)',
        kp: 'k@v(p)',
        x_row: '@v(x,row)',
        x_null: '@v(x,null)',
        '\u2212v': '\u2212@v(v)',
        'u \u00D7 v': '@v(u) \u00D7 @v(v)',
        'p + q': '@v(p) + @v(q)',
        'b\u0302': '@vh(b)',
        'x\u0302': '@vh(x)'
    };

    if (Object.hasOwn(expressions, text)) {
        return expressions[text];
    }

    const transformed = /^T\(v(\d+)\)$/.exec(text);
    if (transformed) return 'T(@v(v,' + transformed[1] + '))';
    return text.replace(
        /^([abcepqruvwxEN])([0-9\u2080-\u2089]*)(?=$| \()/,
        (_, symbol, index) => {
            const digits = index.replace(/[₀-₉]/g, char => String(char.charCodeAt(0) - 0x2080));
            return digits ? '@v(' + symbol + ',' + digits + ')' : '@v(' + symbol + ')';
        }
    );
}

export default function SvgVectorLabel({ value, x, y, fill = 'currentColor', ...props }) {
    const textRef = useRef(null);
    const [accents, setAccents] = useState([]);

    const notation = vectorLabelNotation(value);

    const parts = notation.split(/(@v(?:h)?\([A-Za-z0](?:,[A-Za-z0-9]+)?\))/g);

    useLayoutEffect(() => {
        const nodes = textRef.current?.querySelectorAll('[data-vector-accent]');

        if (!nodes) {
            return;
        }

        const positions = Array.from(nodes).map((node) => {
            const box = node.getBBox();

            const style = window.getComputedStyle(node);

            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');

            let top = box.y - 1;

            if (context) {
                context.font = [
                    style.fontStyle,
                    style.fontWeight,
                    style.fontSize,
                    style.fontFamily
                ].join(' ');

                const metrics = context.measureText(node.textContent);

                const baseline = node.getStartPositionOfChar(0).y;

                if (Number.isFinite(metrics.actualBoundingBoxAscent)) {
                    top = baseline - metrics.actualBoundingBoxAscent - 1;
                }
            }

            const width = Math.max(8, box.width);
            const center = box.x + box.width / 2;

            return {
                left: center - width / 2,
                right: center + width / 2,
                center,
                top,
                hat: node.dataset.vectorAccent === 'hat'
            };
        });

        setAccents(positions);
    }, [notation]);

    return (
        <g transform={`translate(${x}, ${y})`}>
            <text ref={textRef} x={0} y={0} fill={fill} {...props}>
                {parts.map((part, index) => {
                    const match = part.match(/^@v(h?)\(([A-Za-z0])(?:,([A-Za-z0-9]+))?\)$/);

                    if (!match) {
                        return <tspan key={index}>{part}</tspan>;
                    }

                    return (
                        <React.Fragment key={index}>
                            <tspan data-vector-accent={match[1] === 'h' ? 'hat' : 'arrow'}>
                                {match[2]}
                            </tspan>

                            {match[3] && (
                                <tspan baselineShift="sub" fontSize="75%">
                                    {match[3]}
                                </tspan>
                            )}
                        </React.Fragment>
                    );
                })}
            </text>

            {accents.map((a, index) => (
                <g
                    key={index}
                    stroke={fill}
                    fill="none"
                    strokeWidth={1.1}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pointerEvents="none"
                    aria-hidden="true"
                >
                    <path
                        d={
                            `M${a.left} ${a.top} ` +
                            `H${a.right} ` +
                            `M${a.right - 3} ${a.top - 2} ` +
                            `L${a.right} ${a.top} ` +
                            `L${a.right - 3} ${a.top + 2}`
                        }
                    />

                    {a.hat && (
                        <path
                            d={
                                `M${a.center - 3} ${a.top - 4} ` +
                                `L${a.center} ${a.top - 7} ` +
                                `L${a.center + 3} ${a.top - 4}`
                            }
                        />
                    )}
                </g>
            ))}
        </g>
    );
}
