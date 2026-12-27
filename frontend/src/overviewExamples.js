// The overview uses the same numbers in its illustrations and calculator presets.
// Keep explanations short: the calculation and worked solution live in the tool.
const example = (id, page, operation, en, vi, formula, matrix, second = null, scalar = null) => ({
    id,
    page,
    operation,
    en,
    vi,
    formula,
    note:
        id === 'regression'
            ? {
                  en: 'The idea: make the sum of the squared errors as small as possible.',
                  vi: 'Ý tưởng: làm cho tổng các bình phương sai số nhỏ nhất có thể.'
              }
            : null,

    seed: {
        matrix: matrix.map((row) => row.map(String)),
        second: second?.map((row) => row.map(String)) ?? null,
        scalar: scalar == null ? null : String(scalar)
    }
});

export const regressionPoints = [
    [0, 0],
    [1, 5],
    [2, 1],
    [3, 7],
    [4, 4]
];
export const rectangle = [
    [0, 0],
    [2, 0],
    [2, 1],
    [0, 1]
];
export const rowSystem = [
    [1, 2, -1, 1, 4],
    [2, 5, 1, 3, 9],
    [1, -1, 2, -1, 1]
];
export const reducedSecond = rowSystem[1].map((value, i) => value - 2 * rowSystem[0][i]);

export const overviewExamples = [
    example(
        'product',
        'matrices',
        'multiply',
        [
            'How does a matrix reshape an object?',
            'A game stores a rectangle as four points. How can one matrix reshape the entire object at once?',
            "Let's reshape this rectangle!"
        ],
        [
            'Ma trận làm thay đổi hình dạng đồ vật như thế nào?',
            'Trong đồ họa game, hình chữ nhật được lưu bằng bốn đỉnh. Làm sao một ma trận có thể biến đổi cả hình cùng lúc?',
            'Hãy thử biến đổi hình chữ nhật này nào!'
        ],
        'B = [ @v(p)₁,  @v(p)₂,  @v(p)₃,  @v(p)₄ ]  →  AB',
        [
            [1, 1],
            [0, 2]
        ],
        [
            [0, 2, 2, 0],
            [0, 0, 1, 1]
        ]
    ),
    example(
        'reduction',
        'reduction',
        'rref',
        [
            'How can this mess be sorted out?',
            'Three equations, four unknowns. Can eliminating one variable at a time reveal what is still free?',
            "Let's untangle this system!"
        ],
        [
            'Làm sao để giải đống lộn xộn này?',
            'Ba phương trình, bốn ẩn. Nếu khử lần lượt từng ẩn, ta sẽ tìm được những ẩn nào còn tự do?',
            'Hãy thử gỡ rối hệ PT này nhé!'
        ],
        '−2R₁ + R₂ → R₂',
        rowSystem
    ),
    example(
        'systems',
        'systems',
        'solve',
        [
            'Where do the lines meet?',
            'Each line describes a different condition. Which point can satisfy both at once?',
            "Let's find their meeting point!"
        ],
        [
            'Hai đường này gặp nhau ở đâu?',
            'Mỗi đường thẳng biểu diễn một điều kiện. Điểm nào thỏa mãn cả hai điều kiện cùng lúc?',
            'Hãy thử tìm giao điểm của chúng nha!'
        ],
        'x + y = 3   ·   x − y = 1',
        [
            [1, 1],
            [1, -1]
        ],
        [[3, 1]]
    ),
    example(
        'regression',
        'systems',
        'least-squares',
        [
            'How can one line make sense of scattered data?',
            'We observe that the points are scattered, and no straight line can pass through them all. So which line comes closest?',
            "Let's find the best-fit line!"
        ],
        [
            'Làm sao tìm được đường xu hướng khi dữ liệu phân tán?',
            'Ta thấy các điểm dữ liệu nằm rải rác và chẳng có đường thẳng nào đi qua được hết. Vậy đường nào "gần" tất cả các điểm nhất?',
            'Hãy thử tìm đường thẳng khớp nhất nào!'
        ],

        'min Σᵢ(yᵢ − (mxᵢ + b))²',
        regressionPoints.map(([x]) => [1, x]),
        [regressionPoints.map(([, y]) => y)]
    ),
    example(
        'rotation',
        'transforms',
        'transform',
        [
            'How can a matrix turn a vector 90°?',
            'Imagine rotating a point on a screen without changing its distance from the origin.',
            "Let's rotate this vector!"
        ],
        [
            'Ma trận xoay vector 90° bằng cách nào?',
            'Hãy thử xoay một điểm trên màn hình mà vẫn giữ nguyên khoảng cách đến gốc tọa độ.',
            'Hãy thử xoay vector nào!'
        ],
        '(2, 0) → (0, 2)',
        [
            [0, -1],
            [1, 0]
        ],
        [[2, 0]]
    ),
    example(
        'eigen',
        'eigen',
        'eigen',
        [
            'Which vectors keep their direction?',
            'Most vectors change direction under a transformation, but some stay on the same line. They are only stretched, shrunk, or flipped.',
            "Let's explore the unchanged direction!"
        ],
        [
            'Hướng nào được giữ nguyên?',
            'Một số vector đổi hướng sau phép biến đổi. Một số khác dù bị kéo dài vẫn nằm trên đường thẳng ban đầu.',
            'Hãy khám phá hướng không đổi nào!'
        ],
        'A@v(v) = λ@v(v) = 2@v(v)',
        [
            [1, 1],
            [0, 2]
        ]
    ),
    example(
        'polynomial',
        'abstract',
        'polynomial',
        [
            'How polynomial equations are applied in Linear Algebra?',
            'Even curves can be vectors: combine the coefficients of two polynomials in the basis 1, x, x².',
            "Let's add two curves yourself!"
        ],
        [
            'Làm sao phương trình đa thức được sử dụng trong đại số tuyến tính vậy?',
            'Ngay cả đường cong cũng có thể biểu diễn bằng vector. Hãy thử cộng hệ số hai đa thức theo cơ sở 1, x, x².',
            'Hãy thử cộng hai đa thức nhé!'
        ],
        '(1, 1, 0) + (0, 1, 1) = (1, 2, 1)',
        [[1, 1, 0]],
        [[0, 1, 1]],
        2
    ),
    example(
        'dot',
        'vectors',
        'dot',
        [
            'How do we know this is a right angle?',
            'You do not need a protractor. Can the coordinates alone tell you whether two vectors are perpendicular?',
            "Let's test the angle without a ruler!"
        ],
        [
            'Làm sao để biết góc này vuông?',
            'Không cần thước đo góc, liệu tọa độ của hai vector có đủ để biết chúng vuông góc hay không?',
            'Hãy thử kiểm tra góc vuông mà không dùng thước nha!'
        ],
        '(3, 1) · (−1, 3) = ?',
        [[3, 1]],
        [[-1, 3]]
    ),
    example(
        'area',
        'matrices',
        'determinant',
        [
            'How to calculate the area of this shape?',
            'A unit square becomes a parallelogram. How much does its area grow, and can a matrix tell us?',
            "Let's find the new area!"
        ],
        [
            'Làm sao để tính diện tích nhỉ?',
            'Hình vuông đơn vị biến thành hình bình hành. Diện tích thay đổi bao nhiêu và ma trận cho ta biết điều gì?',
            'Thử tìm diện tích mới nào!'
        ],
        'Area = |det(A)|',
        [
            [3, 1],
            [0, 2]
        ]
    )
];

export const vectorExampleSeed = { matrix: [['3', '1']], second: [['-1', '2']], scalar: null };
