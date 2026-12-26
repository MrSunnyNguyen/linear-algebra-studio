// All entries remain strings, including exact fractions.
export const copy = (m) => m && m.map((row) => [...row]);
export const secondSlot = (op) => Boolean(op?.second && !op.id.startsWith('row-'));
const fits = (matrix, vector) => !!matrix && (!vector || matrix.length === 1);
export function transferChoices(source, target, vi = false) {
    const a = source.matrix,
        b = secondSlot(source) ? source.second : null;
    const two = secondSlot(target);
    const label = (e, v) => (vi ? v : e);
    const choices = [];
    const add = (id, en, vn, A, B) => {
        if ((A && !fits(A, target.vector)) || (B && !fits(B, target.secondVector))) return;
        choices.push({
            id,
            label: label(en, vn),
            matrix: copy(A || target.matrix),
            second: copy(B || target.second)
        });
    };
    if (two) {
        if (b) add('both', 'Keep A and B', 'Giữ A và B', a, b);
        add('A', 'Keep A in A', 'Giữ A ở ô A', a, null);
        if (b) add('B', 'Keep B in B', 'Giữ B ở ô B', null, b);
        else add('toB', 'Use current matrix as B', 'Đưa ma trận hiện tại vào B', null, a);
    } else {
        add(
            'A',
            b ? 'Keep A' : 'Keep current matrix',
            b ? 'Giữ ma trận A' : 'Giữ ma trận hiện tại',
            a,
            null
        );
        if (b) add('B', 'Keep B', 'Giữ ma trận B', b, null);
    }
    choices.push({
        id: 'default',
        label: label('Use defaults', 'Dùng dữ liệu mẫu'),
        matrix: copy(target.matrix),
        second: copy(target.second)
    });
    return choices;
}
