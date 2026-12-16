import React from 'react';
import './VectorSymbol.css';

export default function VectorSymbol({ children, symbol, hat = false, subscript, className = '' }) {
    const letter = children ?? symbol ?? '';

    const shortLetter = /^[acemnorsuvwxz]$/.test(String(letter));

    return (
        <span className={`vector-symbol ${className}`.trim()}>
            <span className="vector-symbol__letter" data-short={shortLetter}>
                {letter}

                <svg
                    className={
                        hat
                            ? 'vector-symbol__accent vector-symbol__accent--hat'
                            : 'vector-symbol__accent'
                    }
                    viewBox={hat ? '0 0 20 16' : '0 0 20 8'}
                    aria-hidden="true"
                >
                    <path
                        d={hat ? 'M2 12 H18 M14 9 L18 12 L14 15' : 'M2 4 H18 M14 1 L18 4 L14 7'}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    {hat && (
                        <path
                            d="M6 6 L10 2 L14 6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    )}
                </svg>
            </span>

            {subscript != null && <sub>{subscript}</sub>}
        </span>
    );
}

export function VectorText({ value }) {
    const parts = String(value ?? '').split(/(@v(?:h)?\([A-Za-z0](?:,[A-Za-z0-9]+)?\))/g);

    return (
        <>
            {parts.map((part, index) => {
                const match = part.match(/^@v(h?)\(([A-Za-z0])(?:,([A-Za-z0-9]+))?\)$/);

                if (!match) {
                    return <React.Fragment key={index}>{part}</React.Fragment>;
                }

                return (
                    <VectorSymbol key={index} hat={match[1] === 'h'} subscript={match[3]}>
                        {match[2]}
                    </VectorSymbol>
                );
            })}
        </>
    );
}

export function VectorEquation({ left, right, operator = '=' }) {
    return (
        <span className="vector-equation">
            {left}
            <span className="vector-equation__operator">{operator}</span>
            {right}
        </span>
    );
}
