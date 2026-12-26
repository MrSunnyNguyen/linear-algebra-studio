// Container queries make the final decision on whether both editors fit.
// Heights are estimated in text rows. Preserve the API's original answer order.
export function planAnswers(s, sections, trace) {
    // Count content, not just fields. Large bases and supplementary matrices
    // need the full workspace. Keep short scalar summaries by the input.
    const pair =
        s.second &&
        s.matrix[0].length <= 3 &&
        s.second[0].length <= 3 &&
        s.matrix.length <= 2 &&
        s.second.length <= 2 &&
        s.id !== 'transform';
    const sideBySide = pair && !trace && !['solve', 'least-squares'].includes(s.id);
    const capacity =
        (s.id === 'transform-batch' ? 8 : sideBySide ? 5 : s.second ? 9 : 6) +
        Math.max(0, s.matrix.length - 3);
    let used = 0,
        primary = 0;
    for (const section of sections) {
        const count = Array.isArray(section.value) ? section.value.length : 0;
        const cost =
            section.kind === 'basis'
                ? 2 + 2 * count
                : ['matrix', 'vector'].includes(section.kind)
                  ? 2 + count
                  : 2;
        if (primary && (used + cost > capacity || primary === 3)) break;
        used += cost;
        primary++;
    }
    return { sideBySide: Boolean(sideBySide), primary };
}
