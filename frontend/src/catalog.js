// Display metadata only. All mathematical answers come from Java.
export const groups = [
    ['matrices', 'Matrix calculator', 'Các phép toán với ma trận', 'grid'],
    ['vectors', 'Vector calculator', 'Các phép toán với vector', 'chart'],
    ['systems', 'Linear systems', 'Hệ phương trình', 'steps'],
    ['spaces', 'Vector spaces', 'Không gian vector', 'grid'],
    ['transforms', 'Transformations', 'Ánh xạ tuyến tính (phép biến đổi)', 'chart'],
    ['eigen', 'Eigenanalysis', 'Trị riêng & vector riêng', 'chart'],
    ['abstract', 'Abstract spaces', 'Không gian trừu tượng', 'book']
];
const A = [
    ['1', '2'],
    ['3', '4']
];
const B = [
    ['2', '0'],
    ['1', '2']
];
const G = [
    ['1', '0', '1'],
    ['0', '1', '1']
];
const u = [['1', '2']];
const v = [['3', '4']];

const vectorFormulas = {
    'vector-add': '@v(u) + @v(v)',

    'vector-subtract': '@v(u) - @v(v)',

    'vector-scale': 'k@v(u)',

    'vector-equal': '@v(u) = @v(v)',

    dot: '@v(u) \u00B7 @v(v) = \u03A3 u\u1D62v\u1D62',

    cross: '@v(u) \u00D7 @v(v)',

    solve: 'A@v(x) = @v(b)',

    'least-squares': 'A\u1D40A@vh(x) = A\u1D40@v(b)',

    'null-space': 'A@v(x) = @v(0)',

    'left-null-space': 'A\u1D40@v(y) = @v(0)',

    basis: 'span(@v(v,1), ..., @v(v,k))',

    independence: 'A@v(c) = @v(0)',

    span: 'A@v(c) = @v(b)',

    transform: 'T(@v(v)) = A@v(v)',

    eigen: 'A@v(v) = \u03BB@v(v)',

    eigenspace: '(A - \u03BBI)@v(v) = @v(0)',

    compose: '(T \u2218 S)(@v(v)) = AB@v(v)'
};

export function operationTitle(op, lang) {
    if (op.id === 'solve') {
        return lang === 'vi' ? 'Giải A@v(x) = @v(b)' : 'Solve A@v(x) = @v(b)';
    }

    return op[lang];
}

export function operationReason(op, lang) {
    const text = lang === 'vi' ? op.whyVi : op.whyEn;

    if (op.id === 'solve') {
        return text.replace('[A | b]', '[A | @v(b)]');
    }

    if (op.id === 'independence') {
        return text.replace('Ac = 0', 'A@v(c) = @v(0)');
    }

    return text;
}

const entry = (
    id,
    group,
    en,
    vi,
    formula,
    whyEn,
    whyVi,
    matrix = A,
    second = null,
    scalar = null,
    vector = false,
    secondVector = false
) => ({
    id,
    group,
    en,
    vi,
    formula: vectorFormulas[id] ?? formula,
    whyEn,
    whyVi,
    matrix,
    second,
    scalar,
    vector,
    secondVector
});

export const operations = [
    entry(
        'add',
        'matrices',
        'Addition',
        'Cộng ma trận',
        'Cᵢⱼ = Aᵢⱼ + Bᵢⱼ',
        'Add matching entries; dimensions must agree.',
        'Cộng các phần tử cùng vị trí; kích thước phải giống nhau.',
        A,
        B
    ),
    entry(
        'subtract',
        'matrices',
        'Subtraction',
        'Trừ ma trận',
        'Cᵢⱼ = Aᵢⱼ − Bᵢⱼ',
        'Subtract matching entries.',
        'Trừ các phần tử cùng vị trí.',
        A,
        B
    ),
    entry(
        'multiply',
        'matrices',
        'Multiplication',
        'Nhân ma trận',
        'Cᵢⱼ = Σ AᵢₖBₖⱼ',
        'Take the dot product of each row and column.',
        'Tính tích vô hướng của từng hàng và cột.',
        A,
        B
    ),
    entry(
        'scale',
        'matrices',
        'Scalar multiplication',
        'Nhân với vô hướng',
        'C = kA',
        'Multiply each entry by the same scalar.',
        'Nhân mọi phần tử với cùng một hệ số.',
        A,
        null,
        '1/2'
    ),
    entry(
        'transpose',
        'matrices',
        'Transpose',
        'Chuyển vị',
        'Cᵢⱼ = Aⱼᵢ',
        'Exchange rows and columns.',
        'Đổi hàng thành cột.'
    ),
    entry(
        'identity',
        'matrices',
        'Identity matrix',
        'Ma trận đơn vị',
        'Iₙ',
        'Create the identity from the selected square dimensions. Input entries are ignored.',
        'Tạo ma trận đơn vị theo kích thước vuông; không dùng giá trị các ô.'
    ),
    entry(
        'zero',
        'matrices',
        'Zero matrix',
        'Ma trận không',
        '0ₘₓₙ',
        'Create a zero matrix of the chosen dimensions; input entries are ignored.',
        'Tạo ma trận không theo kích thước đã chọn; không dùng giá trị các ô.'
    ),
    entry(
        'determinant',
        'matrices',
        'Determinant',
        'Định thức',
        'det(A)',
        'Eliminate below pivots and account for row swaps.',
        'Khử dưới trụ và tính dấu khi đổi hàng.'
    ),
    entry(
        'inverse',
        'matrices',
        'Inverse',
        'Ma trận nghịch đảo',
        '[A | I] → [I | A⁻¹]',
        'Reduce the augmented matrix; a singular matrix has no inverse.',
        'Khử ma trận mở rộng; ma trận suy biến không có nghịch đảo.'
    ),
    entry(
        'cr',
        'matrices',
        'CR factorization',
        'Phân tích CR',
        'A = CR',
        'Choose original pivot columns for C and compute their coefficients in R. Rank zero is not supported.',
        'Chọn cột trụ gốc làm C và tìm hệ số trong R. Chưa hỗ trợ hạng 0.',
        [
            ['1', '2', '3'],
            ['2', '4', '6']
        ]
    ),
    entry(
        'vector-add',
        'vectors',
        'Vector addition',
        'Cộng vector',
        'u + v',
        'Add corresponding components.',
        'Cộng các thành phần tương ứng.',
        u,
        v,
        null,
        true,
        true
    ),
    entry(
        'vector-subtract',
        'vectors',
        'Vector subtraction',
        'Trừ vector',
        'u − v',
        'Subtract corresponding components.',
        'Trừ các thành phần tương ứng.',
        u,
        v,
        null,
        true,
        true
    ),
    entry(
        'vector-scale',
        'vectors',
        'Vector scaling',
        'Nhân vector với vô hướng',
        'ku',
        'Scale every component.',
        'Nhân từng thành phần với hệ số.',
        u,
        null,
        '2',
        true
    ),
    entry(
        'dot',
        'vectors',
        'Dot product',
        'Tích vô hướng',
        'u · v = Σ uᵢvᵢ',
        'Multiply corresponding components and sum them.',
        'Nhân các thành phần tương ứng rồi cộng.',
        u,
        v,
        null,
        true,
        true
    ),
    entry(
        'cross',
        'vectors',
        'Cross product (3D)',
        'Tích có hướng (3D)',
        'u × v',
        'The result is orthogonal to both input vectors in three dimensions.',
        'Kết quả vuông góc với cả hai vector đầu vào trong không gian ba chiều.',
        [['1', '2', '3']],
        [['4', '5', '6']],
        null,
        true,
        true
    ),
    entry(
        'solve',
        'systems',
        'Solve A𝐱 = 𝐛',
        'Giải A𝐱 = 𝐛',
        'Ax = b',
        'Reduce [A | b] and identify pivots, free variables or contradictions.',
        'Khử [A | b], tìm trụ, biến tự do hoặc mâu thuẫn.',
        G,
        [['2', '3']],
        null,
        false,
        true
    ),
    entry(
        'least-squares',
        'systems',
        'Least squares',
        'Bình phương tối thiểu',
        'AᵀAx̂ = Aᵀb',
        'Solve normal equations. When nonunique, this is not necessarily the minimum-norm solution.',
        'Giải hệ phương trình chuẩn. Nếu nhiều nghiệm, nghiệm trả về không nhất thiết có chuẩn nhỏ nhất.',
        [
            ['1', '0'],
            ['1', '1'],
            ['1', '2']
        ],
        [['1', '2', '2']],
        null,
        false,
        true
    ),
    entry(
        'spaces',
        'spaces',
        'Four fundamental subspaces',
        'Bốn không gian con',
        'rank(A) + nullity(A) = n',
        'Column and row spaces use independent generators; kernels solve homogeneous systems.',
        'Không gian cột và hàng dùng các vector độc lập; kernel giải hệ thuần nhất.',
        G
    ),
    entry(
        'rank',
        'spaces',
        'Rank and nullity',
        'Hạng và số chiều kernel',
        'rank(A) + nullity(A) = n',
        'Count pivot columns and free variables.',
        'Đếm cột trụ và biến tự do.',
        G
    ),
    entry(
        'column-space',
        'spaces',
        'Column space',
        'Không gian cột',
        'Col(A)',
        'Select pivot columns from the original matrix.',
        'Chọn cột trụ từ ma trận gốc.',
        G
    ),
    entry(
        'row-space',
        'spaces',
        'Row space',
        'Không gian hàng',
        'Row(A)',
        'Find independent row generators.',
        'Tìm các hàng sinh độc lập.',
        G
    ),
    entry(
        'null-space',
        'spaces',
        'Null space',
        'Không gian nghiệm',
        'Ax = 0',
        'Set free variables to unit coordinate vectors to form a basis.',
        'Đặt biến tự do theo vector đơn vị để tạo cơ sở.',
        G
    ),
    entry(
        'left-null-space',
        'spaces',
        'Left null space',
        'Không gian nghiệm trái',
        'Aᵀy = 0',
        'Find the kernel of the transpose.',
        'Tìm kernel của ma trận chuyển vị.',
        G
    ),
    entry(
        'basis',
        'spaces',
        'Basis and dimension',
        'Cơ sở và số chiều',
        'span(v₁, …, vₖ)',
        'Enter generators as columns. Select an independent spanning subset.',
        'Nhập vector sinh theo cột. Chọn tập con sinh độc lập.',
        G
    ),
    entry(
        'independence',
        'spaces',
        'Linear independence',
        'Độc lập tuyến tính',
        'Ac = 0',
        'Generators are independent if only the zero coefficient vector solves Ac = 0.',
        'Các vector sinh độc lập nếu Ac = 0 chỉ có nghiệm tầm thường.',
        G
    ),
    entry(
        'span',
        'spaces',
        'Span membership',
        'Kiểm tra thuộc span',
        'Ac = b',
        'Enter generators as columns and solve for coefficients of the target.',
        'Nhập vector sinh theo cột và giải hệ tìm hệ số của vector đích.',
        G,
        [['2', '3']],
        null,
        false,
        true
    ),
    entry(
        'transform',
        'transforms',
        'Linear transformation',
        'Ánh xạ tuyến tính (Phép biến đổi)',
        'T(v) = Av',
        'Apply the matrix and inspect kernel, image and rank. Use a 2×2 matrix for the geometric view.',
        'Áp dụng ma trận và xem kernel, ảnh, hạng. Dùng ma trận 2×2 để xem hình học.',
        [
            ['1', '1'],
            ['0', '1']
        ],
        u,
        null,
        false,
        true
    ),
    entry(
        'eigen',
        'eigen',
        'Eigenvalues and eigenvectors',
        'Trị riêng và vector riêng',
        'Av = λv',
        'Only 2×2 matrices with rational eigenvalues are supported.',
        'Chỉ hỗ trợ ma trận 2×2 có trị riêng hữu tỉ.',
        [
            ['2', '1'],
            ['0', '3']
        ]
    ),
    entry(
        'eigenspace',
        'eigen',
        'Eigenspace for given λ',
        'Không gian riêng với λ cho trước',
        '(A − λI)v = 0',
        'Solve the homogeneous system for a supplied rational eigenvalue.',
        'Giải hệ thuần nhất với trị riêng hữu tỉ cho trước.',
        [
            ['2', '1'],
            ['0', '3']
        ],
        null,
        '3'
    ),
    entry(
        'matrix-space',
        'abstract',
        'Matrix vector space',
        'Không gian vector ma trận',
        'dim(Mₘₓₙ) = mn',
        'Add matrices and express the sum in the standard row-major coordinates.',
        'Cộng ma trận và biểu diễn tổng theo tọa độ chuẩn thứ tự hàng.',
        A,
        B
    ),
    entry(
        'abstract-map',
        'abstract',
        'Polynomial linear map',
        'Ánh xạ tuyến tính đa thức',
        '[T(p)] = A[p]',
        'Columns and rows define domain and codomain coefficient dimensions. The sample matrix represents differentiation from P₂ to P₁. Bases are shown in coordinates.',
        'Cột và hàng xác định số chiều miền và đối miền. Ma trận mẫu biểu diễn đạo hàm từ P₂ đến P₁. Cơ sở hiển thị bằng tọa độ.',
        [
            ['0', '1', '0'],
            ['0', '0', '2']
        ],
        [['1', '2', '3']],
        null,
        false,
        true
    ),
    entry(
        'polynomial',
        'abstract',
        'Polynomial space',
        'Không gian đa thức',
        'Pₙ(ℚ)',
        'Enter coefficients in ascending order. Add p and q, evaluate p at x, and inspect dimension.',
        'Nhập hệ số theo bậc tăng dần. Cộng p và q, tính p tại x và xem số chiều.',
        [['1', '2', '3']],
        [['0', '1', '0']],
        '2',
        true,
        true
    ),
    entry(
        'matrix-equal',
        'matrices',
        'Matrix equality',
        'Hai ma trận bằng nhau',
        'A = B',
        'Compare dimensions and every corresponding entry.',
        'So sánh kích thước và từng phần tử.',
        A,
        B
    ),
    entry(
        'row-swap',
        'matrices',
        'Swap rows',
        'Đổi hai hàng',
        'Rᵢ ↔ Rⱼ',
        'Enter two distinct row numbers (1-based) in v.',
        'Nhập hai chỉ số hàng khác nhau (từ 1) vào v.',
        A,
        [['1', '2']],
        null,
        false,
        true
    ),
    entry(
        'row-scale',
        'matrices',
        'Scale a row',
        'Nhân một hàng',
        'kRᵢ → Rᵢ',
        'Enter the row number in v and a nonzero scalar k.',
        'Nhập chỉ số hàng vào v và hệ số k khác 0.',
        A,
        [['2']],
        '2',
        false,
        true
    ),
    entry(
        'row-replace',
        'matrices',
        'Replace a row',
        'Cộng bội của hàng',
        'kRⱼ + Rᵢ → Rᵢ',
        'In v enter target and source row numbers; then enter k.',
        'Nhập hàng đích và hàng nguồn vào v, sau đó nhập k.',
        A,
        [['2', '1']],
        '-3',
        false,
        true
    ),
    entry(
        'vector-equal',
        'vectors',
        'Vector equality',
        'Hai vector bằng nhau',
        'u = v',
        'Compare dimensions and corresponding components.',
        'So sánh số chiều và từng thành phần.',
        u,
        v,
        null,
        true,
        true
    ),
    entry(
        'ambient-basis',
        'spaces',
        'Basis of ambient space',
        'Cơ sở toàn không gian',
        'B ⊂ ℚᵐ',
        'A basis must span the ambient space and be independent.',
        'Cơ sở phải sinh toàn không gian và độc lập tuyến tính.',
        A
    ),
    entry(
        'spans-ambient',
        'spaces',
        'Spanning set',
        'Tập sinh toàn không gian',
        'span(B) = ℚᵐ',
        'Check whether the columns span the entire ambient space.',
        'Kiểm tra các cột có sinh toàn không gian hay không.',
        G
    ),
    entry(
        'basis-of-span',
        'spaces',
        'Basis of a given span',
        'Cơ sở của span cho trước',
        'span(A) = span(B)',
        'A contains candidate basis columns; B contains generators.',
        'A chứa các vector ứng viên; B chứa các vector sinh.',
        [['1'], ['2']],
        [
            ['1', '2'],
            ['2', '4']
        ]
    ),
    entry(
        'space-dimensions',
        'spaces',
        'Subspace dimensions',
        'Số chiều các không gian con',
        'dim Col(A) = dim Row(A)',
        'Rank gives column and row dimension; the kernels follow from rank-nullity.',
        'Hạng cho số chiều không gian cột và hàng; áp dụng định lý hạng-kernel.',
        G
    ),
    entry(
        'transform-batch',
        'transforms',
        'Transform multiple vectors',
        'Biến đổi nhiều vector',
        'Y = AB',
        'Enter each input vector as a column of B.',
        'Nhập mỗi vector đầu vào thành một cột B.',
        A,
        B
    ),
    entry(
        'compose',
        'transforms',
        'Composition',
        'Hợp thành ánh xạ',
        '(T ∘ S)(v) = ABv',
        'Apply B first, then A.',
        'Áp dụng B trước, sau đó A.',
        A,
        B
    ),
    entry(
        'polynomial-basis',
        'abstract',
        'Polynomial basis',
        'Cơ sở đa thức',
        'span(p₁,…,pₖ)',
        'Each column contains polynomial coefficients in ascending order.',
        'Mỗi cột chứa hệ số đa thức theo bậc tăng dần.',
        [
            ['1', '0', '1'],
            ['0', '1', '1'],
            ['0', '0', '0']
        ]
    ),
    entry(
        'polynomial-scale',
        'abstract',
        'Polynomial scaling',
        'Nhân đa thức với vô hướng',
        'q(x) = kp(x)',
        'Multiply each polynomial coefficient by k.',
        'Nhân từng hệ số đa thức với k.',
        [['1', '2', '3']],
        null,
        '2',
        true
    )
];
export const labels = {
    en: {
        verification: 'A × A⁻¹ (verification)',
        inputCoordinates: 'Input coordinates',
        basisMatrix: 'Basis matrix',
        spanDimension: 'Dimension of span',
        standardBasis: 'Standard basis (coordinates)',
        spanBasis: 'Basis of span (coordinates)',
        equal: 'Equal',
        ambientBasis: 'Basis of ambient space',
        columnDimension: 'Column space dimension',
        rowDimension: 'Row space dimension',
        leftDimension: 'Left null space dimension',
        isomorphism: 'Isomorphism',
        result: 'Result',
        determinant: 'Determinant',
        reconstructed: 'CR (verification)',
        dimension: 'Dimension',
        coordinates: 'Coordinates',
        status: 'Solution status',
        particular: 'Particular solution',
        kernel: 'Kernel basis',
        augmented: 'Reduced augmented matrix',
        fitted: 'Fitted vector',
        residual: 'Residual',
        squaredError: 'Squared error',
        rank: 'Rank',
        nullity: 'Nullity',
        reduced: 'RREF',
        columnSpace: 'Column space basis',
        rowSpace: 'Row space basis',
        leftNullSpace: 'Left null space basis',
        basis: 'Basis',
        independent: 'Linearly independent',
        contains: 'Target belongs to span',
        coefficients: 'Coefficients',
        image: 'Image basis',
        injective: 'Injective',
        surjective: 'Surjective',
        eigenvalue: 'Eigenvalue',
        eigenspace: 'Eigenspace basis',
        polynomialImage: 'T(p)',
        polynomialSum: 'p + q',
        evaluation: 'p(x)',
        UNIQUE: 'Unique solution',
        INFINITE: 'Infinitely many solutions',
        INCONSISTENT: 'No solution'
    },
    vi: {
        verification: 'A × A⁻¹ (kiểm chứng)',
        inputCoordinates: 'Tọa độ đầu vào',
        basisMatrix: 'Ma trận cơ sở',
        spanDimension: 'Số chiều span',
        standardBasis: 'Cơ sở chuẩn (tọa độ)',
        spanBasis: 'Cơ sở span (tọa độ)',
        equal: 'Bằng nhau',
        ambientBasis: 'Cơ sở toàn không gian',
        columnDimension: 'Số chiều không gian cột',
        rowDimension: 'Số chiều không gian hàng',
        leftDimension: 'Số chiều kernel trái',
        isomorphism: 'Đẳng cấu',
        result: 'Kết quả',
        determinant: 'Định thức',
        reconstructed: 'CR (kiểm chứng)',
        dimension: 'Số chiều',
        coordinates: 'Tọa độ',
        status: 'Trạng thái nghiệm',
        particular: 'Nghiệm riêng',
        kernel: 'Cơ sở kernel',
        augmented: 'Ma trận mở rộng rút gọn',
        fitted: 'Vector xấp xỉ',
        residual: 'Sai số dư',
        squaredError: 'Tổng bình phương sai số',
        rank: 'Hạng',
        nullity: 'Số chiều kernel',
        reduced: 'RREF',
        columnSpace: 'Cơ sở không gian cột',
        rowSpace: 'Cơ sở không gian hàng',
        leftNullSpace: 'Cơ sở không gian nghiệm trái',
        basis: 'Cơ sở',
        independent: 'Độc lập tuyến tính',
        contains: 'Vector đích thuộc span',
        coefficients: 'Hệ số',
        image: 'Cơ sở ảnh',
        injective: 'Đơn ánh',
        surjective: 'Toàn ánh',
        eigenvalue: 'Trị riêng',
        eigenspace: 'Cơ sở không gian riêng',
        polynomialImage: 'T(p)',
        polynomialSum: 'p + q',
        evaluation: 'p(x)',
        UNIQUE: 'Nghiệm duy nhất',
        INFINITE: 'Vô số nghiệm',
        INCONSISTENT: 'Vô nghiệm'
    }
};
