(function () {
    'use strict';
    const modules = {},
        cache = {};
    modules['frontend/src/i18n.js'] = function (require, module, exports) {
        'use strict';
        Object.defineProperty(exports, '__esModule', { value: true });
        exports.translations = void 0;
        exports.translations = {
            en: {
                brand: 'Linear Algebra Studio',
                tagline: 'Your interactive mathematics workspace',
                workspace: 'WORKSPACE',
                home: 'Overview',
                reduction: 'Row reduction',
                about: 'About this release',
                settings: 'Settings',
                theme: 'Appearance',
                light: 'Light',
                dark: 'Dark',
                language: 'Language',
                study: 'Study Mode',
                explore: 'Explore Mode',
                close: 'Close',
                eyebrow: 'MATRIX LAB / ELIMINATION',
                title: 'Row reduction',
                intro: 'Learn how elementary row operations reveal the structure of a matrix.',
                exact: 'Support calculating exact rational engine',
                input: 'Matrix A',
                inputHint: 'Enter integers, decimals or fractions, such as 1/3.',
                rows: 'Rows',
                columns: 'Columns',
                example: 'Load example',
                reset: 'Reset',
                operation: 'Reduction type',
                ref: 'REF · Row echelon form',
                rref: 'RREF · Reduced row echelon form',
                calculate: 'Calculate',
                calculating: 'Calculating…',
                invalid:
                    'Enter a valid number with at most 24 digits and a nonzero denominator. No exponent notation.',
                invalidCells: 'Correct the highlighted entries before calculating.',
                result: 'Exact result',
                waiting: 'Calculate a matrix to see its result.',
                rank: 'Rank',
                nullity: 'Nullity',
                pivots: 'Pivot columns',
                none: 'None',
                copy: 'Copy matrix',
                copied: 'Copied',
                copyFailed: 'Copy unavailable; select the matrix text instead.',
                steps: 'Solution steps',
                step: 'Step',
                of: 'of',
                previous: 'Previous',
                next: 'Next',
                initial: 'Initial matrix',
                initialWhy:
                    'Start with the original matrix. Elementary row operations preserve the solution set.',
                swapWhy: 'Swap rows to move a nonzero entry into the pivot position.',
                scaleWhy: 'Scale the pivot row by a nonzero factor to make the pivot equal to 1.',
                replaceWhy: 'Add a multiple of the pivot row to another row to eliminate an entry.',
                final: 'Reduction complete',
                refFinal:
                    'Each pivot is to the right of the preceding pivot, and entries below pivots are zero.',
                rrefFinal: 'Each leading entry is 1 and is the only nonzero entry in its column.',
                pivot: 'Pivot',
                changed: 'Changed row',
                visual: 'Matrix map',
                visualHint:
                    'The color marks the current pivot and affected row. Use the step controls to explore.',
                network: 'Calculation failed. Check that the Java server is running and try again.',
                hero: 'Explore. Calculate. Understand.',
                heroText:
                    'A learning workspace for exact calculations, step-by-step explanations, and interactive mathematics.',
                openLab: 'Open row reduction lab',
                compute: 'Compute',
                computeText: 'Work with exact fractions using the Java mathematical engine.',
                explain: 'Explain',
                explainText: 'Follow elementary row operations at your own pace.',
                visualize: 'Visualize',
                visualizeText: 'Inspect the pivot and changed rows with an interactive matrix map.',
                available: 'AVAILABLE NOW',
                roadmap: 'In development',
                roadmapText:
                    'More structured solution steps and geometric visualizations are planned.',
                aboutText:
                    'This preview connects an interactive React interface to the original Java library. REF and RREF share one elimination engine. The extended calculator workspaces call the same Java library.',
                preview: 'PREVIEW 0.4',
                preferences: 'Your preferences are saved in this browser.',
                stale: 'Inputs changed. Calculate again to update the result.',
                lesson: 'KEY CONCEPT',
                lessonText:
                    'Elementary row operations preserve row equivalence. Rank counts pivot columns; nullity counts free variables.'
            },
            vi: {
                brand: 'Linear Algebra Studio',
                tagline: 'Không gian học toán tương tác',
                workspace: 'KHÔNG GIAN HỌC TẬP',
                home: 'Tổng quan',
                reduction: 'Khử hàng',
                about: 'Về phiên bản này',
                settings: 'Cài đặt',
                theme: 'Giao diện',
                light: 'Sáng',
                dark: 'Tối',
                language: 'Ngôn ngữ',
                study: 'Chế độ học',
                explore: 'Chế độ khám phá',
                close: 'Đóng',
                eyebrow: 'MA TRẬN / PHÉP KHỬ',
                title: 'Khử hàng ma trận',
                intro: 'Tìm hiểu cách các phép biến đổi hàng làm rõ cấu trúc của ma trận.',
                exact: 'Công cụ hỗ trợ tính toán các con số hữu tỉ một cách chính xác',
                input: 'Ma trận A',
                inputHint: 'Nhập số nguyên, số thập phân hoặc phân số, ví dụ 1/3.',
                rows: 'Hàng',
                columns: 'Cột',
                example: 'Tải ví dụ',
                reset: 'Đặt lại',
                operation: 'Dạng bậc thang',
                ref: 'REF · Dạng bậc thang',
                rref: 'RREF · Dạng bậc thang rút gọn',
                calculate: 'Tính toán',
                calculating: 'Đang tính…',
                invalid:
                    'Nhập số hợp lệ có tối đa 24 chữ số, mẫu khác 0. Không dùng ký hiệu số mũ.',
                invalidCells: 'Sửa các ô được đánh dấu trước khi tính.',
                result: 'Kết quả chính xác',
                waiting: 'Hãy tính ma trận để xem kết quả.',
                rank: 'Hạng',
                nullity: 'Số chiều không gian nghiệm',
                pivots: 'Cột trụ',
                none: 'Không có',
                copy: 'Sao chép ma trận',
                copied: 'Đã sao chép',
                copyFailed: 'Không thể sao chép tự động; hãy chọn văn bản ma trận.',
                steps: 'Các bước giải',
                step: 'Bước',
                of: '/',
                previous: 'Trước',
                next: 'Tiếp',
                initial: 'Ma trận ban đầu',
                initialWhy:
                    'Bắt đầu từ ma trận gốc. Các phép biến đổi hàng sơ cấp bảo toàn tập nghiệm.',
                swapWhy: 'Đổi hàng để đưa phần tử khác 0 vào vị trí trụ.',
                scaleWhy: 'Nhân hàng trụ với một hệ số khác 0 để phần tử trụ bằng 1.',
                replaceWhy: 'Cộng một bội của hàng trụ vào hàng khác để khử phần tử tương ứng.',
                final: 'Hoàn thành phép khử',
                refFinal:
                    'Mỗi trụ nằm bên phải trụ trước đó và các phần tử bên dưới trụ đều bằng 0.',
                rrefFinal: 'Mỗi phần tử trụ bằng 1 và là phần tử khác 0 duy nhất trong cột của nó.',
                pivot: 'Phần tử trụ',
                changed: 'Hàng thay đổi',
                visual: 'Bản đồ ma trận',
                visualHint:
                    'Màu sắc đánh dấu trụ hiện tại và hàng thay đổi. Dùng nút chuyển bước để khám phá.',
                network: 'Không thể tính toán. Kiểm tra Java server rồi thử lại.',
                hero: 'Khám phá. Tính toán. Thấu hiểu.',
                heroText:
                    'Không gian học đại số tuyến tính qua kết quả chính xác, lời giải từng bước và toán học tương tác.',
                openLab: 'Mở phòng thí nghiệm khử hàng ma trận',
                compute: 'Tính toán',
                computeText: 'Làm việc với phân số chính xác bằng thư viện toán Java.',
                explain: 'Giải thích',
                explainText: 'Theo dõi các phép biến đổi hàng theo tốc độ của bạn.',
                visualize: 'Trực quan hóa',
                visualizeText: 'Quan sát trụ và hàng thay đổi trên bản đồ ma trận tương tác.',
                available: 'ĐÃ CÓ THỂ SỬ DỤNG',
                roadmap: 'Đang phát triển',
                roadmapText:
                    'Sẽ bổ sung các bước giải có cấu trúc và đồ họa hình học chi tiết hơn.',
                aboutText:
                    'Bản thử nghiệm kết nối giao diện React tương tác với thư viện Java gốc. REF và RREF dùng chung một thuật toán khử hàng ma trận. Các công cụ mở rộng gọi cùng thư viện Java.',
                preview: 'THỬ NGHIỆM 0.4',
                preferences: 'Tùy chọn được lưu trong trình duyệt này.',
                stale: 'Dữ liệu đã thay đổi. Hãy tính lại để cập nhật kết quả.',
                lesson: 'KIẾN THỨC TRỌNG TÂM',
                lessonText:
                    'Các phép biến đổi hàng sơ cấp bảo toàn tính tương đương hàng. Hạng là số cột trụ; nullity là số biến tự do.'
            }
        };
    };
    modules['frontend/src/api.js'] = function (require, module, exports) {
        'use strict';
        Object.defineProperty(exports, '__esModule', { value: true });
        exports.rationalValue = rationalValue;
        exports.valid = valid;
        exports.format = format;
        exports.calculate = calculate;
        // Convert user notation to strings without floating-point arithmetic.
        function rationalValue(raw) {
            const text = raw.trim();
            if (text.length > 24) throw new Error('Invalid rational');
            const fraction = text.match(/^([+-]?\d+)\/([+-]?\d+)$/);
            if (fraction) {
                if (/^[+-]?0+$/.test(fraction[2])) throw new Error('Zero denominator');
                return { numerator: fraction[1], denominator: fraction[2] };
            }
            const decimal = text.match(/^([+-]?)(?:(\d+)(?:\.(\d*))?|\.(\d+))$/);
            if (!decimal) throw new Error('Invalid rational');
            const digits = decimal[3] ?? decimal[4] ?? '';
            return {
                numerator:
                    (decimal[1] === '-' ? '-' : '') +
                    ((decimal[2] || '0') + digits).replace(/^0+(?=\d)/, ''),
                denominator: '1' + '0'.repeat(digits.length)
            };
        }
        function valid(value) {
            try {
                rationalValue(value);
                return true;
            } catch {
                return false;
            }
        }
        function format(value) {
            if (!value) return '';
            return value.denominator === '1'
                ? value.numerator
                : `${value.numerator}/${value.denominator}`;
        }
        async function calculate(matrix, operation) {
            const response = await fetch(`/api/matrices/${operation}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ matrix: matrix.map((row) => row.map(rationalValue)) })
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            if (!data.success || !Array.isArray(data.steps)) throw new Error('Invalid response');
            return data;
        }
    };
    modules['frontend/src/model.js'] = function (require, module, exports) {
        'use strict';
        Object.defineProperty(exports, '__esModule', { value: true });
        exports.createModel = createModel;
        const api_js_1 = require('./api.js');
        const example = () => [
            ['1', '2', '3'],
            ['2', '4', '6'],
            ['1', '1', '2']
        ];
        function preference(key, values, fallback) {
            try {
                const value = localStorage.getItem(`las.${key}`);
                return values.includes(value) ? value : fallback;
            } catch {
                return fallback;
            }
        }
        function createModel() {
            let state = {
                matrix: example(),
                operation: 'rref',
                result: null,
                step: 0,
                busy: false,
                error: '',
                stale: false,
                theme: preference('theme', ['light', 'dark'], 'light'),
                lang: preference('lang', ['en', 'vi'], 'en'),
                mode: preference('mode', ['study', 'explore'], 'study'),
                page: 'reduction',
                requestedOperation: null,
                settings: false
            };
            const listeners = new Set();
            let generation = 0;
            const set = (update) => {
                state = { ...state, ...update };
                listeners.forEach((listener) => listener(state));
            };
            const edit = (matrix) => {
                generation++;
                set({ matrix, stale: !!state.result, busy: false, error: '' });
            };
            return {
                get: () => state,
                subscribe(listener) {
                    listeners.add(listener);
                    return () => listeners.delete(listener);
                },
                navigate(page, requestedOperation = null) {
                    set({ page, requestedOperation });
                },
                settings(open) {
                    set({ settings: open });
                },
                prefer(key, value) {
                    try {
                        localStorage.setItem(`las.${key}`, value);
                    } catch {
                        /* Preferences are optional. */
                    }
                    set({ [key]: value });
                    document.documentElement.lang = key === 'lang' ? value : state.lang;
                },
                cell(i, j, value) {
                    edit(
                        state.matrix.map((r, ri) =>
                            ri === i ? r.map((v, ci) => (ci === j ? value : v)) : r
                        )
                    );
                },
                resize(axis, delta) {
                    const m = state.matrix;
                    const size = axis === 'rows' ? m.length : m[0].length;
                    if (size + delta < 1 || size + delta > 8) return;
                    edit(
                        axis === 'rows'
                            ? delta > 0
                                ? [...m, Array(m[0].length).fill('0')]
                                : m.slice(0, -1)
                            : m.map((row) => (delta > 0 ? [...row, '0'] : row.slice(0, -1)))
                    );
                },
                example() {
                    edit(example());
                },
                reset() {
                    edit(state.matrix.map((row) => row.map(() => '0')));
                },
                operation(value) {
                    generation++;
                    set({ operation: value, busy: false, stale: !!state.result, error: '' });
                },
                step(index) {
                    if (state.result)
                        set({ step: Math.max(0, Math.min(index, state.result.steps.length - 1)) });
                },
                async run() {
                    if (
                        state.matrix.some((row) => row.some((value) => !(0, api_js_1.valid)(value)))
                    ) {
                        set({ error: 'invalidCells' });
                        return;
                    }
                    const token = ++generation;
                    set({ busy: true, error: '' });
                    try {
                        const result = await (0, api_js_1.calculate)(state.matrix, state.operation);
                        if (token === generation)
                            set({ result, step: 0, stale: false, busy: false });
                    } catch {
                        if (token === generation) set({ error: 'network', busy: false });
                    }
                }
            };
        }
    };
    modules['frontend/src/catalog.js'] = function (require, module, exports) {
        'use strict';
        Object.defineProperty(exports, '__esModule', { value: true });
        exports.labels = exports.operations = exports.groups = void 0;
        // Display metadata only. All mathematical answers come from Java.
        exports.groups = [
            ['vectors', 'Vector calculator', 'Các phép toán với vector', 'chart'],
            ['matrices', 'Matrix calculator', 'Các phép toán với ma trận', 'grid'],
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
            formula,
            whyEn,
            whyVi,
            matrix,
            second,
            scalar,
            vector,
            secondVector
        });
        exports.operations = [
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
                'Solve Ax = b',
                'Giải Ax = b',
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
                'Ánh xạ tuyến tính',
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
                'Rᵢ ← kRᵢ',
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
                'Rᵢ ← Rᵢ + kRⱼ',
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
        exports.labels = {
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
    };
    modules['frontend/src/Learning.jsx'] = function (require, module, exports) {
        'use strict';
        var __importDefault =
            (this && this.__importDefault) ||
            function (mod) {
                return mod && mod.__esModule ? mod : { default: mod };
            };
        Object.defineProperty(exports, '__esModule', { value: true });
        exports.Fraction = Fraction;
        exports.MathLine = MathLine;
        exports.MathMatrix = MathMatrix;
        exports.AnswerDisplay = AnswerDisplay;
        exports.TracePaper = TracePaper;
        exports.WorkedSolution = WorkedSolution;
        exports.VisualResult = VisualResult;
        exports.ReductionVisual = ReductionVisual;
        exports.Lessons = Lessons;
        const react_1 = __importDefault(require('react'));
        const api_js_1 = require('./api.js');
        const catalog_js_1 = require('./catalog.js');
        const local = (vi, en, vn) => (vi ? vn : en);
        const asText = (v) => (typeof v === 'object' ? (0, api_js_1.format)(v) : String(v));
        const num = (v) => {
            const x = typeof v === 'object' ? v : (0, api_js_1.rationalValue)(String(v));
            return Number(x.numerator) / Number(x.denominator);
        };
        function Fraction({ value }) {
            const text = asText(value),
                parts = text.split('/');
            return parts.length === 2
                ? react_1.default.createElement(
                      'span',
                      { className: 'math-fraction' },
                      react_1.default.createElement('span', null, parts[0].replace('-', '−')),
                      react_1.default.createElement('span', null, parts[1])
                  )
                : react_1.default.createElement('span', null, text.replace('-', '−'));
        }
        function MathLine({ value }) {
            return react_1.default.createElement(
                'span',
                { className: 'math-line' },
                String(value)
                    .split(/(-?\d+\/\d+|R\d+|\b[ABC]\[\d+,\d+\])/g)
                    .map((x, i) =>
                        /^[-]?\d+\/\d+$/.test(x)
                            ? react_1.default.createElement(Fraction, { key: i, value: x })
                            : /^R\d+$/.test(x)
                              ? react_1.default.createElement(
                                    'span',
                                    { key: i },
                                    'R',
                                    react_1.default.createElement('sub', null, x.slice(1))
                                )
                              : /^[ABC]\[\d+,\d+\]$/.test(x)
                                ? react_1.default.createElement(
                                      'span',
                                      { key: i },
                                      x[0],
                                      react_1.default.createElement('sub', null, x.slice(2, -1))
                                  )
                                : react_1.default.createElement(
                                      'span',
                                      { key: i },
                                      x.replace(/\*/g, ' × ').replace(/<->/g, ' ↔ ')
                                  )
                    )
            );
        }
        function MathMatrix({ rows, divider = -1, step = null }) {
            if (!rows?.length || !rows[0]?.length)
                return react_1.default.createElement('span', null, '\u2205');
            return react_1.default.createElement(
                'div',
                { className: 'math-scroll' },
                react_1.default.createElement(
                    'div',
                    {
                        className: 'math-matrix',
                        style: {
                            gridTemplateColumns: `repeat(${rows[0].length},minmax(30px,max-content))`
                        }
                    },
                    rows.flatMap((r, i) =>
                        r.map((v, j) =>
                            react_1.default.createElement(
                                'span',
                                {
                                    key: `${i}-${j}`,
                                    className: `${j === divider ? 'aug-divider ' : ''}${step && i === step.targetRow ? 'math-changed ' : ''}${step && j === step.pivotColumn && i === (step.operation === 'REPLACE' ? step.sourceRow : step.targetRow) ? 'math-pivot' : ''}`
                                },
                                react_1.default.createElement(Fraction, { value: v })
                            )
                        )
                    )
                )
            );
        }
        function AnswerDisplay({ section, vi }) {
            const { kind, value } = section;
            if (kind === 'matrix')
                return react_1.default.createElement(MathMatrix, { rows: value });
            if (kind === 'vector')
                return react_1.default.createElement(MathMatrix, { rows: value.map((x) => [x]) });
            if (kind === 'basis')
                return value.length
                    ? react_1.default.createElement(
                          'div',
                          { className: 'basis-math' },
                          value.map((v, i) =>
                              react_1.default.createElement(
                                  'div',
                                  { key: i },
                                  react_1.default.createElement(
                                      'span',
                                      { className: 'math-line' },
                                      'v',
                                      react_1.default.createElement('sub', null, i + 1),
                                      ' = '
                                  ),
                                  react_1.default.createElement(MathMatrix, {
                                      rows: v.map((x) => [x])
                                  })
                              )
                          )
                      )
                    : react_1.default.createElement(
                          'p',
                          null,
                          local(vi, 'Empty basis: the zero space.', 'Cơ sở rỗng: không gian không.')
                      );
            if (kind === 'rational')
                return react_1.default.createElement(
                    'div',
                    { className: 'answer-value math-line' },
                    react_1.default.createElement(Fraction, { value: value })
                );
            return react_1.default.createElement(
                'div',
                { className: 'answer-value' },
                kind === 'boolean'
                    ? value
                        ? local(vi, 'Yes', 'Có')
                        : local(vi, 'No', 'Không')
                    : catalog_js_1.labels[vi ? 'vi' : 'en'][value] || String(value)
            );
        }
        // The legacy traces contain actual Java snapshots. Group rows into matrices; do not invent missing steps.
        function TracePaper({ trace, vi }) {
            const blocks = [];
            let lines = [],
                rows = [],
                divider = -1;
            const flushRows = () => {
                if (rows.length) {
                    blocks.push({ rows, divider });
                    rows = [];
                    divider = -1;
                }
            };
            const flushLines = () => {
                if (lines.length) {
                    blocks.push({ lines });
                    lines = [];
                }
            };
            for (const raw of trace.split('\n')) {
                let line = raw.trim();
                if (!line) continue;
                if (/^(Swap R\d+|R\d+\s*=)/.test(line))
                    line = line
                        .replace(/R(\d+)/g, (_, i) => `R${Number(i) + 1}`)
                        .replace(/ = /, ' ← ');
                if (/^Column \d+:/.test(line))
                    line = line.replace(/^Column (\d+):/, (_, i) => `Column ${Number(i) + 1}:`);
                const match = line.match(/^\[\s*([-\d/\s|]+)\]$/);
                if (match) {
                    flushLines();
                    const tokens = match[1].trim().split(/\s+/);
                    if (tokens.includes('|')) divider = tokens.indexOf('|');
                    const row = tokens.filter((t) => t !== '|');
                    if (rows.length && rows[0].length !== row.length) flushRows();
                    rows.push(row);
                } else {
                    flushRows();
                    if (/^=+.*=+$/.test(line)) {
                        flushLines();
                        blocks.push({ heading: line.replace(/=/g, '').trim() });
                    } else if (
                        /^(Calculate result|Swap R|R\d+\s*=|Pivot =|Final |No pivot|Column \d+)/.test(
                            line
                        )
                    ) {
                        flushLines();
                        lines.push(line);
                    } else lines.push(line);
                }
            }
            flushRows();
            flushLines();
            return react_1.default.createElement(
                'div',
                { className: 'trace-paper' },
                react_1.default.createElement(
                    'p',
                    { className: 'muted small' },
                    local(
                        vi,
                        'Recorded by the Java algorithm. Row operations use 1-based labels; explicitly marked 0-based pivot lists retain the library convention.',
                        'Dữ liệu ghi từ thuật toán Java. Nhãn phép hàng bắt đầu từ 1; danh sách trụ ghi rõ 0-based giữ nguyên quy ước thư viện.'
                    )
                ),
                blocks.map((b, i) =>
                    b.rows
                        ? react_1.default.createElement(MathMatrix, {
                              key: i,
                              rows: b.rows,
                              divider: b.divider
                          })
                        : b.heading
                          ? react_1.default.createElement('h3', { key: i }, b.heading)
                          : react_1.default.createElement(
                                'div',
                                { className: 'trace-lines', key: i },
                                b.lines.map((line, j) =>
                                    react_1.default.createElement(
                                        'div',
                                        { key: j },
                                        react_1.default.createElement(MathLine, { value: line })
                                    )
                                )
                            )
                )
            );
        }
        const sectionLabel = (s, lang, op) =>
            s.label === 'contains' &&
            ['ambient-basis', 'spans-ambient', 'basis-of-span'].includes(op.id)
                ? op[lang]
                : catalog_js_1.labels[lang][s.label] || s.label;
        function WorkedSolution({ op, state, lang }) {
            const vi = lang === 'vi',
                r = state.result;
            if (!r) return null;
            const a = state.matrix,
                b = state.second,
                answer = r.sections.find((s) => s.label === 'result');
            let equations = [];
            if (
                answer?.kind === 'matrix' &&
                [
                    'add',
                    'subtract',
                    'scale',
                    'multiply',
                    'transpose',
                    'matrix-space',
                    'compose',
                    'transform-batch'
                ].includes(op.id)
            ) {
                equations = answer.value.flatMap((row, i) =>
                    row.map((v, j) => {
                        const lhs = `C[${i + 1},${j + 1}]`;
                        let expr = ['multiply', 'compose', 'transform-batch'].includes(op.id)
                            ? a[i].map((x, k) => `(${x}) × (${b[k][j]})`).join(' + ')
                            : op.id === 'scale'
                              ? `(${state.scalar}) × (${a[i][j]})`
                              : op.id === 'transpose'
                                ? `A[${j + 1},${i + 1}] = ${a[j][i]}`
                                : `(${a[i][j]}) ${op.id === 'subtract' ? '−' : '+'} (${b[i][j]})`;
                        return `${lhs} = ${expr} = ${(0, api_js_1.format)(v)}`;
                    })
                );
            } else if (
                answer?.kind === 'vector' &&
                ['vector-add', 'vector-subtract', 'vector-scale', 'transform'].includes(op.id)
            ) {
                equations = answer.value.map(
                    (v, i) =>
                        `w${i + 1} = ${op.id === 'transform' ? a[i].map((x, j) => `(${x}) × (${b[0][j]})`).join(' + ') : op.id === 'vector-scale' ? `(${state.scalar}) × (${a[0][i]})` : `(${a[0][i]}) ${op.id === 'vector-add' ? '+' : '−'} (${b[0][i]})`} = ${(0, api_js_1.format)(v)}`
                );
            } else if (op.id === 'cross')
                equations = answer.value.map((v, i) => {
                    const j = (i + 1) % 3,
                        k = (i + 2) % 3;
                    return `w${i + 1} = (${a[0][j]}) × (${b[0][k]}) − (${a[0][k]}) × (${b[0][j]}) = ${(0, api_js_1.format)(v)}`;
                });
            else if (op.id === 'dot')
                equations = [
                    `u · v = ${a[0].map((x, i) => `(${x}) × (${b[0][i]})`).join(' + ')} = ${(0, api_js_1.format)(answer.value)}`
                ];
            return react_1.default.createElement(
                'section',
                { id: 'worked-solution', className: 'panel worked-paper' },
                react_1.default.createElement(
                    'span',
                    { className: 'section-kicker' },
                    '03 / ',
                    local(vi, 'WORKED SOLUTION', 'LỜI GIẢI')
                ),
                react_1.default.createElement(
                    'h2',
                    null,
                    local(vi, 'Step-by-step solution', 'Lời giải từng bước')
                ),
                react_1.default.createElement(
                    'article',
                    { className: 'paper-step' },
                    react_1.default.createElement('span', { className: 'step-number' }, '1'),
                    react_1.default.createElement(
                        'div',
                        null,
                        react_1.default.createElement(
                            'h3',
                            null,
                            local(vi, 'Identify the given data', 'Xác định dữ liệu đề bài')
                        ),
                        react_1.default.createElement(
                            'div',
                            { className: 'given-math' },
                            react_1.default.createElement(
                                'div',
                                null,
                                react_1.default.createElement(
                                    'span',
                                    { className: 'math-line' },
                                    op.id.startsWith('polynomial') && op.vector
                                        ? 'p'
                                        : op.vector
                                          ? 'u'
                                          : 'A',
                                    ' ='
                                ),
                                react_1.default.createElement(MathMatrix, { rows: a })
                            ),
                            b &&
                                react_1.default.createElement(
                                    'div',
                                    null,
                                    react_1.default.createElement(
                                        'span',
                                        { className: 'math-line' },
                                        op.id.startsWith('row-')
                                            ? 'i, j'
                                            : op.id === 'polynomial'
                                              ? 'q'
                                              : op.secondVector
                                                ? ['solve', 'least-squares', 'span'].includes(op.id)
                                                    ? 'b'
                                                    : 'v'
                                                : 'B',
                                        ' ='
                                    ),
                                    react_1.default.createElement(MathMatrix, { rows: b })
                                ),
                            state.scalar !== null &&
                                react_1.default.createElement(
                                    'div',
                                    { className: 'math-line' },
                                    op.id === 'eigenspace'
                                        ? 'λ'
                                        : op.id === 'polynomial'
                                          ? 'x'
                                          : 'k',
                                    ' = ',
                                    react_1.default.createElement(Fraction, { value: state.scalar })
                                )
                        )
                    )
                ),
                react_1.default.createElement(
                    'article',
                    { className: 'paper-step' },
                    react_1.default.createElement('span', { className: 'step-number' }, '2'),
                    react_1.default.createElement(
                        'div',
                        null,
                        react_1.default.createElement(
                            'h3',
                            null,
                            local(vi, 'Choose the mathematical rule', 'Chọn quy tắc toán học')
                        ),
                        react_1.default.createElement(
                            'div',
                            { className: 'formula' },
                            react_1.default.createElement(MathLine, { value: op.formula })
                        ),
                        react_1.default.createElement('p', null, vi ? op.whyVi : op.whyEn)
                    )
                ),
                (equations.length > 0 || r.trace) &&
                    react_1.default.createElement(
                        'article',
                        { className: 'paper-step' },
                        react_1.default.createElement('span', { className: 'step-number' }, '3'),
                        react_1.default.createElement(
                            'div',
                            null,
                            react_1.default.createElement(
                                'h3',
                                null,
                                local(vi, 'Carry out the calculation', 'Thực hiện phép tính')
                            ),
                            equations.length > 0
                                ? react_1.default.createElement(
                                      'div',
                                      { className: 'equation-stack' },
                                      equations.map((e, i) =>
                                          react_1.default.createElement(
                                              'div',
                                              { key: i },
                                              react_1.default.createElement(MathLine, { value: e })
                                          )
                                      )
                                  )
                                : react_1.default.createElement(TracePaper, {
                                      trace: r.trace,
                                      vi: vi
                                  })
                        )
                    ),
                react_1.default.createElement(
                    'article',
                    { className: 'paper-step' },
                    react_1.default.createElement(
                        'span',
                        { className: 'step-number' },
                        equations.length || r.trace ? 4 : 3
                    ),
                    react_1.default.createElement(
                        'div',
                        null,
                        react_1.default.createElement(
                            'h3',
                            null,
                            local(vi, 'State the conclusion', 'Kết luận')
                        ),
                        react_1.default.createElement(
                            'p',
                            null,
                            local(
                                vi,
                                'The exact Java result is shown below.',
                                'Kết quả chính xác từ Java được trình bày bên dưới.'
                            )
                        ),
                        r.sections.map((s, i) =>
                            react_1.default.createElement(
                                'div',
                                { className: 'answer-section', key: i },
                                react_1.default.createElement(
                                    'span',
                                    { className: 'field-label' },
                                    sectionLabel(s, lang, op)
                                ),
                                react_1.default.createElement(AnswerDisplay, { section: s, vi: vi })
                            )
                        )
                    )
                )
            );
        }
        function Heatmap({ rows, title, vi }) {
            const values = rows.map((r) => r.map(num));
            if (!values.length || !values[0]?.length || !values.flat().every(Number.isFinite))
                return null;
            const max = Math.max(1, ...values.flat().map(Math.abs)),
                w = 64,
                h = 40;
            return react_1.default.createElement(
                'figure',
                { className: 'data-figure' },
                react_1.default.createElement('figcaption', null, title),
                react_1.default.createElement(
                    'svg',
                    {
                        viewBox: `0 0 ${w * values[0].length + 8} ${h * values.length + 8}`,
                        role: 'img',
                        'aria-label': title
                    },
                    values.flatMap((r, i) =>
                        r.map((x, j) =>
                            react_1.default.createElement(
                                'g',
                                { key: `${i}-${j}` },
                                react_1.default.createElement('rect', {
                                    x: 4 + j * w,
                                    y: 4 + i * h,
                                    width: w - 3,
                                    height: h - 3,
                                    rx: '4',
                                    fill: x < 0 ? '#d97706' : x > 0 ? '#2563eb' : '#94a3b8',
                                    fillOpacity: x === 0 ? 0.12 : 0.15 + (0.65 * Math.abs(x)) / max
                                }),
                                react_1.default.createElement(
                                    'text',
                                    {
                                        x: 4 + j * w + (w - 3) / 2,
                                        y: 4 + i * h + 23,
                                        textAnchor: 'middle',
                                        fontSize: '11',
                                        fill: 'currentColor'
                                    },
                                    asText(rows[i][j]).length > 10 ? '…' : asText(rows[i][j])
                                ),
                                react_1.default.createElement('title', null, asText(rows[i][j]))
                            )
                        )
                    )
                ),
                react_1.default.createElement(
                    'small',
                    null,
                    local(
                        vi,
                        'Blue: positive · Amber: negative · Pale: zero. Intensity is relative to this matrix.',
                        'Xanh: dương · Cam: âm · Nhạt: 0. Độ đậm theo độ lớn trong ma trận.'
                    )
                )
            );
        }
        function Arrows({ items, vi, gridMatrix }) {
            items = items.filter((x) => [2, 3].includes(x.v.length));
            if (!items.length) return null;
            const dim = items[0].v.length;
            items = items.filter((x) => x.v.length === dim);
            const project = (v) => (dim === 2 ? v : [v[0] - 0.55 * v[2], v[1] - 0.35 * v[2]]);
            const data = items.map((x) => ({ ...x, p: project(x.v.map(num)) }));
            if (!data.every((x) => x.p.every(Number.isFinite))) return null;
            const mat =
                gridMatrix?.length === 2 && gridMatrix[0].length === 2 && gridMatrix[1].length === 2
                    ? gridMatrix.map((r) => r.map(num))
                    : null;
            const apply = (x, y) =>
                mat ? [mat[0][0] * x + mat[0][1] * y, mat[1][0] * x + mat[1][1] * y] : [x, y];
            const corners = mat
                ? [-1, 1].flatMap((x) => [-1, 1].map((y) => apply(x, y))).flat()
                : [];
            const extent = Math.max(
                1,
                ...data.flatMap((x) => x.p.map(Math.abs)),
                ...corners.map(Math.abs)
            );
            const scale = 108 / extent,
                px = (x) => 160 + x * scale,
                py = (y) => 136 - y * scale;
            const colors = ['#2563eb', '#0d9488', '#d97706', '#a855f7', '#e11d48', '#0891b2'];
            return react_1.default.createElement(
                'figure',
                { className: 'data-figure vector-view' },
                react_1.default.createElement(
                    'figcaption',
                    null,
                    local(
                        vi,
                        dim === 3 ? '3D vectors (oblique projection)' : 'Vector geometry',
                        dim === 3 ? 'Vector 3D (hình chiếu xiên)' : 'Hình học vector'
                    )
                ),
                react_1.default.createElement(
                    'svg',
                    {
                        viewBox: '0 0 320 272',
                        role: 'img',
                        'aria-label': 'Input-derived vector geometry'
                    },
                    react_1.default.createElement(
                        'defs',
                        null,
                        colors.map((c, i) =>
                            react_1.default.createElement(
                                'marker',
                                {
                                    key: i,
                                    id: `arrow-${i}`,
                                    markerWidth: '6',
                                    markerHeight: '6',
                                    refX: '5',
                                    refY: '3',
                                    orient: 'auto'
                                },
                                react_1.default.createElement('path', {
                                    d: 'M0 0L6 3L0 6Z',
                                    fill: c
                                })
                            )
                        )
                    ),
                    Array.from({ length: 9 }, (_, i) =>
                        react_1.default.createElement(
                            'g',
                            { key: i },
                            react_1.default.createElement('line', {
                                x1: 52 + i * 27,
                                x2: 52 + i * 27,
                                y1: '28',
                                y2: '244',
                                className: 'plot-grid'
                            }),
                            react_1.default.createElement('line', {
                                x1: '52',
                                x2: '268',
                                y1: 28 + i * 27,
                                y2: 28 + i * 27,
                                className: 'plot-grid'
                            })
                        )
                    ),
                    react_1.default.createElement('path', {
                        d: 'M20 136H300M160 12V258',
                        className: 'plot-axis'
                    }),
                    react_1.default.createElement('text', { x: '302', y: '132' }, 'x'),
                    react_1.default.createElement('text', { x: '166', y: '14' }, 'y'),
                    react_1.default.createElement('text', { x: '145', y: '150' }, '0'),
                    dim === 3 &&
                        react_1.default.createElement(
                            'g',
                            null,
                            react_1.default.createElement('line', {
                                x1: '160',
                                y1: '136',
                                x2: px(-0.55),
                                y2: py(-0.35),
                                className: 'plot-axis'
                            }),
                            react_1.default.createElement(
                                'text',
                                { x: px(-0.55) - 12, y: py(-0.35) + 12 },
                                'z'
                            )
                        ),
                    mat &&
                        [-1, -0.5, 0, 0.5, 1].flatMap((t, i) =>
                            [
                                [apply(t, -1), apply(t, 1)],
                                [apply(-1, t), apply(1, t)]
                            ].map(([a, b], j) =>
                                react_1.default.createElement('line', {
                                    key: `${i}-${j}`,
                                    x1: px(a[0]),
                                    y1: py(a[1]),
                                    x2: px(b[0]),
                                    y2: py(b[1]),
                                    stroke: '#0d9488',
                                    strokeOpacity: '.5',
                                    strokeDasharray: '3 3'
                                })
                            )
                        ),
                    data.map((d, i) =>
                        react_1.default.createElement(
                            'g',
                            { key: i },
                            react_1.default.createElement('line', {
                                x1: '160',
                                y1: '136',
                                x2: px(d.p[0]),
                                y2: py(d.p[1]),
                                stroke: colors[i % 6],
                                strokeWidth: '2.5',
                                markerEnd: `url(#arrow-${i % 6})`
                            }),
                            react_1.default.createElement('circle', {
                                cx: px(d.p[0]),
                                cy: py(d.p[1]),
                                r: '3',
                                fill: colors[i % 6]
                            }),
                            react_1.default.createElement(
                                'text',
                                {
                                    x: px(d.p[0]) + 5,
                                    y: py(d.p[1]) - 6 - (i % 3) * 10,
                                    fontSize: '11',
                                    fill: colors[i % 6]
                                },
                                d.name
                            )
                        )
                    )
                ),
                react_1.default.createElement(
                    'div',
                    { className: 'plot-legend' },
                    data.map((d, i) =>
                        react_1.default.createElement(
                            'div',
                            { key: i },
                            react_1.default.createElement('i', {
                                style: { background: colors[i % 6] }
                            }),
                            d.name,
                            ' = (',
                            d.v.map(asText).join(', '),
                            ')'
                        )
                    )
                ),
                react_1.default.createElement(
                    'small',
                    null,
                    local(
                        vi,
                        'Coordinates are exact; screen geometry is approximate.',
                        'Tọa độ chính xác; hình chiếu trên màn hình là gần đúng.'
                    ),
                    mat &&
                        local(
                            vi,
                            ' Dashed grid is the image of a unit grid under A.',
                            ' Lưới nét đứt là ảnh của lưới đơn vị qua A.'
                        )
                )
            );
        }
        function Components({ items, vi }) {
            return react_1.default.createElement(
                'div',
                null,
                items.map(({ v, name }, i) =>
                    react_1.default.createElement(Heatmap, {
                        key: i,
                        rows: [v],
                        title: name,
                        vi: vi
                    })
                )
            );
        }
        function PolynomialPlot({ a, b, result, vi }) {
            const list = [
                { name: 'p', v: a[0] },
                ...(b ? [{ name: 'q', v: b[0] }] : []),
                ...(result ? [{ name: 'result', v: result }] : [])
            ];
            const xs = Array.from({ length: 101 }, (_, i) => -2 + i * 0.04);
            const series = list.map((d) => ({
                ...d,
                y: xs.map((x) => d.v.map(num).reduceRight((acc, c) => acc * x + c, 0))
            }));
            const max = Math.max(1, ...series.flatMap((d) => d.y.map(Math.abs)));
            if (!Number.isFinite(max)) return null;
            return react_1.default.createElement(
                'figure',
                { className: 'data-figure' },
                react_1.default.createElement(
                    'figcaption',
                    null,
                    local(vi, 'Polynomial curves on [−2, 2]', 'Đồ thị đa thức trên [−2, 2]')
                ),
                react_1.default.createElement(
                    'svg',
                    { viewBox: '0 0 320 200', role: 'img', 'aria-label': 'Polynomial curves' },
                    react_1.default.createElement('path', {
                        d: 'M16 100H304M160 12V188',
                        className: 'plot-axis'
                    }),
                    series.map((d, i) =>
                        react_1.default.createElement('polyline', {
                            key: i,
                            points: d.y
                                .map((y, j) => `${16 + j * 2.88},${100 - (82 * y) / max}`)
                                .join(' '),
                            fill: 'none',
                            stroke: ['#2563eb', '#d97706', '#0d9488'][i],
                            strokeWidth: '2.5'
                        })
                    ),
                    react_1.default.createElement('text', { x: '16', y: '115' }, '\u22122'),
                    react_1.default.createElement('text', { x: '288', y: '115' }, '2')
                ),
                react_1.default.createElement(
                    'div',
                    { className: 'plot-legend' },
                    series.map((d, i) =>
                        react_1.default.createElement(
                            'div',
                            { key: i },
                            react_1.default.createElement('i', {
                                style: { background: ['#2563eb', '#d97706', '#0d9488'][i] }
                            }),
                            d.name,
                            ': (',
                            d.v.map(asText).join(', '),
                            ')'
                        )
                    )
                ),
                react_1.default.createElement(
                    'small',
                    null,
                    local(
                        vi,
                        'Sampled from entered coefficients; exact values are computed by Java.',
                        'Lấy mẫu từ hệ số nhập vào; Java tính giá trị chính xác.'
                    )
                )
            );
        }
        function SystemPlot({ a, b, vi }) {
            if (a[0].length !== 2 || b[0].length !== a.length) return null;
            const m = a.map((r) => r.map(num)),
                v = b[0].map(num);
            if (!m.flat().concat(v).every(Number.isFinite)) return null;
            const extent = Math.max(
                4,
                ...m
                    .flatMap((r, i) => r.filter((x) => x !== 0).map((x) => Math.abs(v[i] / x)))
                    .filter(Number.isFinite)
            );
            const scale = 110 / extent,
                px = (x) => 160 + x * scale,
                py = (y) => 130 - y * scale;
            const colors = ['#2563eb', '#0d9488', '#d97706', '#a855f7', '#e11d48'];
            return react_1.default.createElement(
                'figure',
                { className: 'data-figure' },
                react_1.default.createElement(
                    'figcaption',
                    null,
                    local(vi, 'Lines of the input system', 'Các đường thẳng của hệ đã nhập')
                ),
                react_1.default.createElement(
                    'svg',
                    { viewBox: '0 0 320 260', role: 'img', 'aria-label': 'System of equations' },
                    react_1.default.createElement(
                        'defs',
                        null,
                        react_1.default.createElement(
                            'clipPath',
                            { id: 'system-clip' },
                            react_1.default.createElement('rect', {
                                x: '18',
                                y: '12',
                                width: '284',
                                height: '236'
                            })
                        )
                    ),
                    react_1.default.createElement('path', {
                        d: 'M18 130H302M160 12V248',
                        className: 'plot-axis'
                    }),
                    react_1.default.createElement(
                        'g',
                        { clipPath: 'url(#system-clip)' },
                        m.map(([x, y], i) =>
                            y !== 0
                                ? react_1.default.createElement('line', {
                                      key: i,
                                      x1: px(-extent),
                                      y1: py((v[i] + x * extent) / y),
                                      x2: px(extent),
                                      y2: py((v[i] - x * extent) / y),
                                      stroke: colors[i % 5],
                                      strokeWidth: '2.4'
                                  })
                                : x !== 0
                                  ? react_1.default.createElement('line', {
                                        key: i,
                                        x1: px(v[i] / x),
                                        x2: px(v[i] / x),
                                        y1: '12',
                                        y2: '248',
                                        stroke: colors[i % 5],
                                        strokeWidth: '2.4'
                                    })
                                  : null
                        )
                    )
                ),
                react_1.default.createElement(
                    'div',
                    { className: 'plot-legend' },
                    a.map((r, i) =>
                        react_1.default.createElement(
                            'div',
                            { key: i },
                            react_1.default.createElement('i', {
                                style: { background: colors[i % 5] }
                            }),
                            r[0],
                            'x + (',
                            r[1],
                            ')y = ',
                            b[0][i]
                        )
                    )
                ),
                react_1.default.createElement(
                    'small',
                    null,
                    local(
                        vi,
                        'A common intersection is an exact solution; zero-coefficient equations have no line.',
                        'Giao điểm chung là nghiệm đúng; phương trình có mọi hệ số bằng 0 không có đường thẳng.'
                    )
                )
            );
        }
        function VisualResult({ op, state, vi }) {
            const r = state.result;
            if (!r) return null;
            const { matrix: a, second: b } = state;
            const s = r.sections;
            const vectors = [];
            if (op.vector && !op.id.startsWith('polynomial'))
                vectors.push({ name: 'u', v: a[0] }, ...(b ? [{ name: 'v', v: b[0] }] : []));
            if (op.id === 'transform') vectors.push({ name: 'v', v: b[0] });
            if (op.id === 'transform-batch' && b)
                b[0].forEach((_, j) =>
                    vectors.push({ name: `v${j + 1}`, v: b.map((row) => row[j]) })
                );
            for (const x of s) {
                if (
                    x.kind === 'vector' &&
                    !['coordinates', 'coefficients', 'inputCoordinates'].includes(x.label)
                )
                    vectors.push({
                        name: catalog_js_1.labels[vi ? 'vi' : 'en'][x.label] || x.label,
                        v: x.value
                    });
            }
            const matrixResult = s.filter((x) => x.kind === 'matrix');
            if (op.id === 'transform-batch' && matrixResult.length)
                matrixResult[0].value[0].forEach((_, j) =>
                    vectors.push({
                        name: `T(v${j + 1})`,
                        v: matrixResult[0].value.map((row) => row[j])
                    })
                );
            const polynomial = op.id === 'polynomial' || op.id === 'polynomial-scale';
            const vectorGeometry =
                op.id.startsWith('vector-') ||
                [
                    'dot',
                    'cross',
                    'transform',
                    'transform-batch',
                    'eigen',
                    'eigenspace',
                    'column-space',
                    'row-space',
                    'null-space',
                    'left-null-space',
                    'basis',
                    'spaces'
                ].includes(op.id);
            return react_1.default.createElement(
                'section',
                { className: 'visual-result' },
                react_1.default.createElement(
                    'div',
                    { className: 'section-kicker' },
                    local(vi, 'VISUAL INTERPRETATION', 'DIỄN GIẢI TRỰC QUAN')
                ),
                react_1.default.createElement('p', null, vi ? op.whyVi : op.whyEn),
                polynomial
                    ? react_1.default.createElement(PolynomialPlot, {
                          a: a,
                          b: b,
                          result: s.find((x) => x.label === 'coordinates')?.value,
                          vi: vi
                      })
                    : null,
                ['solve', 'least-squares'].includes(op.id) &&
                    react_1.default.createElement(SystemPlot, { a: a, b: b, vi: vi }),
                vectorGeometry &&
                    [2, 3].map((dim) => {
                        const vs = vectors.filter((x) => x.v.length === dim);
                        return vs.length
                            ? react_1.default.createElement(Arrows, {
                                  key: dim,
                                  items: vs,
                                  vi: vi,
                                  gridMatrix:
                                      op.id === 'transform' || op.id === 'transform-batch'
                                          ? a
                                          : null
                              })
                            : null;
                    }),
                !polynomial &&
                    vectors.length > 0 &&
                    react_1.default.createElement(Components, {
                        items: vectors.filter(
                            (x) => !vectorGeometry || ![2, 3].includes(x.v.length)
                        ),
                        vi: vi
                    }),
                s
                    .filter((x) => x.kind === 'basis' && x.value.length)
                    .map((x, i) => {
                        const items = x.value.map((v, j) => ({ name: `b${j + 1}`, v }));
                        return react_1.default.createElement(
                            'div',
                            { key: i, className: 'basis-visual' },
                            react_1.default.createElement(
                                'h3',
                                null,
                                catalog_js_1.labels[vi ? 'vi' : 'en'][x.label] || x.label
                            ),
                            ![
                                'abstract-map',
                                'polynomial',
                                'polynomial-basis',
                                'polynomial-scale'
                            ].includes(op.id) && [2, 3].includes(items[0].v.length)
                                ? react_1.default.createElement(Arrows, { items: items, vi: vi })
                                : react_1.default.createElement(Components, {
                                      items: items,
                                      vi: vi
                                  })
                        );
                    }),
                react_1.default.createElement(
                    'div',
                    { className: 'heatmap-grid' },
                    react_1.default.createElement(Heatmap, {
                        rows: a,
                        title: local(vi, 'Input A / components', 'Dữ liệu A / thành phần'),
                        vi: vi
                    }),
                    b &&
                        !op.secondVector &&
                        react_1.default.createElement(Heatmap, { rows: b, title: 'B', vi: vi }),
                    matrixResult.map((x, i) =>
                        react_1.default.createElement(Heatmap, {
                            key: i,
                            rows: x.value,
                            title: catalog_js_1.labels[vi ? 'vi' : 'en'][x.label] || x.label,
                            vi: vi
                        })
                    )
                ),
                react_1.default.createElement(
                    'a',
                    { className: 'solution-link', href: '#worked-solution' },
                    local(vi, 'Read the worked solution ↓', 'Xem lời giải từng bước ↓')
                )
            );
        }
        function ReductionVisual({ result, vi }) {
            return react_1.default.createElement(
                'section',
                { className: 'visual-result' },
                react_1.default.createElement(Heatmap, {
                    rows: result.steps[0].matrixAfter,
                    title: local(vi, 'Original matrix', 'Ma trận gốc'),
                    vi: vi
                }),
                react_1.default.createElement(Heatmap, {
                    rows: result.result,
                    title: local(vi, 'Reduced matrix', 'Ma trận rút gọn'),
                    vi: vi
                }),
                react_1.default.createElement(
                    'p',
                    null,
                    local(vi, 'Pivot columns: ', 'Cột trụ: '),
                    result.pivotColumns.map((i) => i + 1).join(', ') || '∅',
                    '. ',
                    local(
                        vi,
                        'Rank + nullity = number of columns.',
                        'Hạng + số chiều kernel = số cột.'
                    )
                ),
                react_1.default.createElement(
                    'a',
                    { href: '#worked-solution', className: 'solution-link' },
                    local(vi, 'Read all row operations ↓', 'Xem tất cả bước khử hàng ma trận ↓')
                )
            );
        }
        function Lessons({ lang, model }) {
            const vi = lang === 'vi';
            return react_1.default.createElement(
                'div',
                { className: 'lesson-library' },
                react_1.default.createElement(
                    'div',
                    { className: 'page-heading' },
                    react_1.default.createElement(
                        'h1',
                        null,
                        local(
                            vi,
                            'Linear algebra learning library',
                            'Thư viện học tập đại số tuyến tính'
                        )
                    ),
                    react_1.default.createElement(
                        'p',
                        null,
                        local(
                            vi,
                            'Concepts, rules, and connected calculators. Exact computations use the Java library.',
                            'Khái niệm, quy tắc và công cụ tính liên kết. Tính toán chính xác bằng Java.'
                        )
                    )
                ),
                react_1.default.createElement(
                    'section',
                    { className: 'panel' },
                    react_1.default.createElement(
                        'h2',
                        null,
                        local(vi, 'Gaussian elimination', 'Khử Gauss')
                    ),
                    react_1.default.createElement(
                        'p',
                        null,
                        local(
                            vi,
                            'Elementary row operations preserve row equivalence. REF exposes pivots; RREF also clears above them.',
                            'Các phép hàng sơ cấp bảo toàn tính tương đương hàng. REF tìm trụ; RREF còn khử phía trên trụ.'
                        )
                    ),
                    react_1.default.createElement(MathLine, {
                        value: 'R\u2082 \u2190 R\u2082 \u2212 kR\u2081'
                    }),
                    react_1.default.createElement(
                        'button',
                        { className: 'secondary', onClick: () => model.navigate('reduction') },
                        local(vi, 'Open calculator', 'Mở công cụ')
                    )
                ),
                catalog_js_1.groups.map((g) =>
                    react_1.default.createElement(
                        'section',
                        { key: g[0], className: 'panel' },
                        react_1.default.createElement('h2', null, g[vi ? 2 : 1]),
                        catalog_js_1.operations
                            .filter((o) => o.group === g[0])
                            .map((o) =>
                                react_1.default.createElement(
                                    'article',
                                    { key: o.id, className: 'lesson-entry' },
                                    react_1.default.createElement('h3', null, o[lang]),
                                    react_1.default.createElement(
                                        'div',
                                        { className: 'formula' },
                                        react_1.default.createElement(MathLine, {
                                            value: o.formula
                                        })
                                    ),
                                    react_1.default.createElement(
                                        'p',
                                        null,
                                        vi ? o.whyVi : o.whyEn
                                    ),
                                    react_1.default.createElement(
                                        'button',
                                        {
                                            className: 'secondary',
                                            onClick: () => model.navigate(g[0], o.id)
                                        },
                                        local(
                                            vi,
                                            'Practice in workspace',
                                            'Luyện tập trong công cụ'
                                        ),
                                        ' \u2192'
                                    )
                                )
                            )
                    )
                )
            );
        }
    };
    modules['frontend/src/visualization/animation.js'] = function (require, module, exports) {
        'use strict';
        Object.defineProperty(exports, '__esModule', { value: true });
        exports.identity =
            exports.multiply =
            exports.coordinates =
            exports.interpolate =
            exports.lerp =
            exports.exact =
            exports.clamp =
                void 0;
        exports.number = number;
        exports.matrixAt = matrixAt;
        exports.matrixPath = matrixPath;
        exports.reductionFrame = reductionFrame;
        exports.resultReveal = resultReveal;
        exports.project3 = project3;
        // Display-only interpolation. Java response remains the authority for exact values.
        const api_js_1 = require('../api.js');
        const clamp = (x) => Math.max(0, Math.min(1, x));
        exports.clamp = clamp;
        function number(value) {
            const r =
                typeof value === 'object' ? value : (0, api_js_1.rationalValue)(String(value));
            return Number(r.numerator) / Number(r.denominator);
        }
        const exact = (v) => (typeof v === 'object' ? (0, api_js_1.format)(v) : String(v));
        exports.exact = exact;
        const lerp = (a, b, t) => a + (b - a) * t;
        exports.lerp = lerp;
        const interpolate = (a, b, t) => a.map((v, i) => (0, exports.lerp)(v, b[i], t));
        exports.interpolate = interpolate;
        const coordinates = (v) => v.map((x) => Number(x.toPrecision(5))).join(', ');
        exports.coordinates = coordinates;
        const multiply = (a, v) => a.map((r) => r.reduce((sum, x, i) => sum + x * v[i], 0));
        exports.multiply = multiply;
        const identity = (n) =>
            Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j)));
        exports.identity = identity;
        function matrixAt(a, t) {
            t = (0, exports.clamp)(t);
            const n = a.length;
            // Only the canonical quarter/half-turn presets have a unique chosen angle here.
            if (
                n === 2 &&
                a[0].length === 2 &&
                a[0][0] === a[1][1] &&
                a[0][1] === -a[1][0] &&
                [
                    [0, 1],
                    [0, -1],
                    [-1, 0],
                    [1, 0]
                ].some(([c, s]) => a[0][0] === c && a[1][0] === s)
            ) {
                if (t === 1) return a;
                const angle = Math.atan2(a[1][0], a[0][0]) * t;
                return [
                    [Math.cos(angle), -Math.sin(angle)],
                    [Math.sin(angle), Math.cos(angle)]
                ];
            }
            return (0, exports.identity)(n).map((r, i) => (0, exports.interpolate)(r, a[i], t));
        }
        function matrixPath(a) {
            return a.length === 2 &&
                a[0].length === 2 &&
                a[0][0] === a[1][1] &&
                a[0][1] === -a[1][0] &&
                [
                    [0, 1],
                    [0, -1],
                    [-1, 0],
                    [1, 0]
                ].some(([c, s]) => a[0][0] === c && a[1][0] === s)
                ? 'rotation'
                : 'linear';
        }
        function reductionFrame(steps, t) {
            const last = steps.length - 1,
                p = (0, exports.clamp)(t) * last;
            const index = Math.min(last, Math.floor(p));
            const next = Math.min(last, index + 1);
            return {
                index,
                next,
                progress: p - index,
                before: steps[index].matrixAfter,
                after: steps[next].matrixAfter,
                operation: steps[next]
            };
        }
        function resultReveal(rows, t) {
            const count = rows.reduce((sum, r) => sum + r.length, 0);
            return Math.min(count, Math.floor((0, exports.clamp)(t) * count + 1e-9));
        }
        function project3(v, yaw, pitch) {
            const [x, y, z = 0] = v,
                c = Math.cos(yaw),
                s = Math.sin(yaw),
                cp = Math.cos(pitch),
                sp = Math.sin(pitch);
            const horizontal = x * c - z * s,
                depth = x * s + z * c;
            return [horizontal, y * cp - depth * sp, y * sp + depth * cp];
        }
    };
    modules['frontend/src/visualization/ExploreLab.jsx'] = function (require, module, exports) {
        'use strict';
        var __importDefault =
            (this && this.__importDefault) ||
            function (mod) {
                return mod && mod.__esModule ? mod : { default: mod };
            };
        Object.defineProperty(exports, '__esModule', { value: true });
        const react_1 = __importDefault(require('react'));
        const animation_js_1 = require('./animation.js');
        const Learning_jsx_1 = require('../Learning.jsx');
        const L = (vi, en, vn) => (vi ? vn : en);
        const B = '#2563eb',
            C = '#d97706',
            A = '#0d9488';
        const vector = (v) => v.map(animation_js_1.number);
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
            if (
                ['transform', 'transform-batch', 'determinant', 'inverse', 'compose'].includes(id)
            ) {
                const raw = ['compose', 'inverse'].includes(id) ? result?.value : a;
                if (
                    raw?.length >= 2 &&
                    raw.length <= 3 &&
                    raw.every((r) => r.length === raw.length) &&
                    matrix(raw).every(safe)
                ) {
                    map = matrix(raw);
                    note = (0, animation_js_1.matrixPath)(map);
                    if (id === 'transform' && result?.kind === 'vector')
                        add(b[0], result.value, 'v');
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
                                (0, animation_js_1.identity)(raw.length).map((r) => String(r[j])),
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
            const frame = map ? (0, animation_js_1.matrixAt)(map, t) : null;
            const current = (p) =>
                t === 1
                    ? vector(p.after)
                    : frame
                      ? (0, animation_js_1.multiply)(frame, vector(p.before))
                      : (0, animation_js_1.interpolate)(vector(p.before), vector(p.after), t);
            const edges = [];
            const grid = [];
            const unit = (0, animation_js_1.identity)(dim);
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
                ...edges.flatMap((e) =>
                    e.flatMap((v) => [v, (0, animation_js_1.multiply)(map, v)])
                ),
                ...grid.flatMap((e) => e.flatMap((v) => [v, (0, animation_js_1.multiply)(map, v)]))
            ];
            const extent = Math.max(2, ...all.map((v) => Math.hypot(...v)));
            const scale = (145 / extent) * camera.zoom;
            const project = (v) => {
                const p = dim === 3 ? (0, animation_js_1.project3)(v, camera.yaw, camera.pitch) : v;
                return [280 + camera.x + p[0] * scale, 205 + camera.y - p[1] * scale];
            };
            const point = (v) => project(v).join(',');
            const line = (a, b, color, props = {}) => {
                const p = project(a),
                    q = project(b);
                return react_1.default.createElement('line', {
                    x1: p[0],
                    y1: p[1],
                    x2: q[0],
                    y2: q[1],
                    stroke: color,
                    ...props
                });
            };
            const arrow = (v, color, label, key, draggable = false) => {
                const p = project(v),
                    o = project(origin(dim)),
                    angle = Math.atan2(p[1] - o[1], p[0] - o[0]);
                const s = 9;
                return react_1.default.createElement(
                    'g',
                    { key: key },
                    line(origin(dim), v, color, { strokeWidth: 3 }),
                    Math.hypot(p[0] - o[0], p[1] - o[1]) > 1 &&
                        react_1.default.createElement('polygon', {
                            fill: color,
                            points: `${p.join(',')} ${p[0] - s * Math.cos(angle - 0.45)},${p[1] - s * Math.sin(angle - 0.45)} ${p[0] - s * Math.cos(angle + 0.45)},${p[1] - s * Math.sin(angle + 0.45)}`
                        }),
                    react_1.default.createElement(
                        'circle',
                        {
                            cx: p[0],
                            cy: p[1],
                            r: draggable ? 7 : 4,
                            fill: color,
                            className: draggable ? 'drag-point' : '',
                            onMouseDown: draggable
                                ? (e) => {
                                      e.stopPropagation();
                                      onEdit(e, scale);
                                  }
                                : undefined
                        },
                        react_1.default.createElement(
                            'title',
                            null,
                            label,
                            ': (',
                            (0, animation_js_1.coordinates)(v),
                            ')'
                        )
                    ),
                    react_1.default.createElement(
                        'text',
                        {
                            x: p[0] + 9,
                            y: p[1] - 8,
                            fill: color,
                            fontSize: '12',
                            fontWeight: '600'
                        },
                        label
                    )
                );
            };
            return react_1.default.createElement(
                'svg',
                {
                    className: 'explore-scene',
                    viewBox: '0 0 560 410',
                    role: 'img',
                    'aria-label': L(
                        vi,
                        'Interactive coordinate space',
                        'Không gian tọa độ tương tác'
                    ),
                    onMouseDown: onPointer,
                    onWheel: onWheel
                },
                react_1.default.createElement(
                    'defs',
                    null,
                    react_1.default.createElement(
                        'clipPath',
                        { id: 'explore-clip' },
                        react_1.default.createElement('rect', {
                            width: '560',
                            height: '410',
                            rx: '12'
                        })
                    )
                ),
                react_1.default.createElement(
                    'g',
                    { clipPath: 'url(#explore-clip)' },
                    unit.map((v, i) =>
                        react_1.default.createElement(
                            'g',
                            { key: i },
                            line(
                                v.map((x) => -extent * x),
                                v.map((x) => extent * x),
                                'currentColor',
                                { opacity: 0.4 }
                            ),
                            react_1.default.createElement(
                                'text',
                                {
                                    x: project(v.map((x) => extent * x))[0] + 5,
                                    y: project(v.map((x) => extent * x))[1] - 5,
                                    fill: 'currentColor',
                                    fontSize: '12'
                                },
                                ['x', 'y', 'z'][i]
                            )
                        )
                    ),
                    grid.map(([v, w], i) =>
                        react_1.default.createElement(
                            'g',
                            { key: i },
                            compare && line(v, w, B, { opacity: 0.18, strokeDasharray: '3 4' }),
                            line(
                                (0, animation_js_1.multiply)(frame, v),
                                (0, animation_js_1.multiply)(frame, w),
                                C,
                                { opacity: 0.38 }
                            )
                        )
                    ),
                    edges.map(([v, w], i) =>
                        react_1.default.createElement(
                            'g',
                            { key: i },
                            compare && line(v, w, B, { opacity: 0.4, strokeDasharray: '4 4' }),
                            line(
                                (0, animation_js_1.multiply)(frame, v),
                                (0, animation_js_1.multiply)(frame, w),
                                C,
                                { strokeWidth: 2 }
                            )
                        )
                    ),
                    map &&
                        dim === 2 &&
                        react_1.default.createElement('polygon', {
                            points: [
                                [0, 0],
                                [1, 0],
                                [1, 1],
                                [0, 1]
                            ]
                                .map((v) => point((0, animation_js_1.multiply)(frame, v)))
                                .join(' '),
                            fill: C,
                            fillOpacity: '.13'
                        }),
                    pairs.map((p, i) =>
                        react_1.default.createElement(
                            'g',
                            { key: i },
                            compare && arrow(vector(p.before), B, `${p.name}₀`, 'before'),
                            compare && arrow(vector(p.after), A, `${p.name}₁`, 'after'),
                            arrow(current(p), C, p.name, 'current', false),
                            onEdit && i === 0 && arrow(vector(p.before), B, '↔', 'edit', true)
                        )
                    )
                )
            );
        }
        class ExploreLab extends react_1.default.Component {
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
                if (
                    prev.result !== this.props.result ||
                    prev.state?.result !== this.props.state?.result
                ) {
                    cancelAnimationFrame(this.raf);
                    this.setState({ t: 0, playing: false });
                }
            }
            seek(t) {
                cancelAnimationFrame(this.raf);
                this.setState({ t: (0, animation_js_1.clamp)(t), playing: false });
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
                const initial = this.props.state?.second?.[0]?.map(animation_js_1.number);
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
                                      pitch: Math.max(
                                          -1.4,
                                          Math.min(1.4, s.camera.pitch + dy * 0.008)
                                      )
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
                const frame = reduction
                    ? (0, animation_js_1.reductionFrame)(result.steps, t)
                    : null;
                const count = reduction
                    ? Math.max(1, result.steps.length - 1)
                    : Math.max(
                          1,
                          (data.sections.find((s) => s.kind === 'matrix')?.value || []).flat()
                              .length || 10
                      );
                const rows = reduction
                    ? null
                    : data.sections.find((s) => s.kind === 'matrix')?.value;
                const shown = rows ? (0, animation_js_1.resultReveal)(rows, t) : 0;
                const reveal = rows?.map((r, i) =>
                    r.map((v, j) => (i * r.length + j < shown ? (0, animation_js_1.exact)(v) : '·'))
                );
                const canEdit =
                    onVectorEdit &&
                    op?.id === 'transform' &&
                    scene?.dim === 2 &&
                    t === 0 &&
                    compare;
                const text = (en, vn) => L(vi, en, vn);
                return react_1.default.createElement(
                    'section',
                    {
                        className: 'panel explore-lab',
                        'aria-label': text('Animation laboratory', 'Phòng thí nghiệm animation')
                    },
                    react_1.default.createElement(
                        'div',
                        { className: 'panel-heading' },
                        react_1.default.createElement(
                            'div',
                            null,
                            react_1.default.createElement(
                                'span',
                                { className: 'section-kicker' },
                                'EXPLORE / INTERACTIVE LAB'
                            ),
                            react_1.default.createElement(
                                'h2',
                                null,
                                text('Mathematics in motion', 'Toán học chuyển động')
                            )
                        ),
                        react_1.default.createElement(
                            'span',
                            { className: 'dimension-label' },
                            reduction ? 'REF / RREF' : hasScene ? `${scene.dim}D` : 'DATA'
                        )
                    ),
                    react_1.default.createElement(
                        'p',
                        { className: 'muted' },
                        text(
                            'Replay the calculation using your actual input and Java result.',
                            'Phát lại phép toán bằng dữ liệu bạn nhập và kết quả Java.'
                        )
                    ),
                    hasScene
                        ? react_1.default.createElement(
                              'div',
                              { className: 'explore-viewport' },
                              op?.id === 'inverse' &&
                                  react_1.default.createElement(
                                      'p',
                                      { className: 'muted' },
                                      text(
                                          'Showing the inverse transformation A⁻¹ on the unit basis.',
                                          'Hiển thị phép biến đổi nghịch đảo A⁻¹ trên cơ sở đơn vị.'
                                      )
                                  ),
                              op?.id === 'compose' &&
                                  react_1.default.createElement(
                                      'p',
                                      { className: 'muted' },
                                      text(
                                          'Showing the composed transformation AB on the unit basis.',
                                          'Hiển thị ánh xạ hợp thành AB trên cơ sở đơn vị.'
                                      )
                                  ),
                              react_1.default.createElement(Scene, {
                                  scene: scene,
                                  t: t,
                                  camera: camera,
                                  vi: vi,
                                  compare: compare,
                                  onPointer: (e) => this.drag(e, scene.dim),
                                  onWheel: (e) =>
                                      this.setState((s) => ({
                                          camera: {
                                              ...s.camera,
                                              zoom: Math.max(
                                                  0.25,
                                                  Math.min(
                                                      4,
                                                      s.camera.zoom * (e.deltaY > 0 ? 0.9 : 1.1)
                                                  )
                                              )
                                          }
                                      })),
                                  onEdit: canEdit
                                      ? (e, scale) => this.drag(e, scene.dim, scale)
                                      : null
                              }),
                              react_1.default.createElement(
                                  'p',
                                  { className: 'muted small' },
                                  text(
                                      scene.dim === 3
                                          ? 'Drag to orbit; Shift+drag to pan; wheel to zoom.'
                                          : 'Drag to pan; wheel to zoom.',
                                      'Kéo để xoay/di chuyển; Shift+kéo để pan; cuộn để zoom.'
                                  ),
                                  canEdit &&
                                      text(
                                          ' Drag the blue vector endpoint to edit it (recalculates on release).',
                                          ' Kéo đầu vector xanh để chỉnh sửa (tính lại khi thả).'
                                      )
                              ),
                              react_1.default.createElement(
                                  'div',
                                  { className: 'explore-legend' },
                                  react_1.default.createElement(
                                      'span',
                                      { style: { color: B } },
                                      text('Before', 'Trước')
                                  ),
                                  react_1.default.createElement(
                                      'span',
                                      { style: { color: C } },
                                      text('Current', 'Hiện tại')
                                  ),
                                  react_1.default.createElement(
                                      'span',
                                      { style: { color: A } },
                                      text('After', 'Sau')
                                  )
                              ),
                              react_1.default.createElement(
                                  'div',
                                  { className: 'editor-tools' },
                                  react_1.default.createElement(
                                      'button',
                                      {
                                          className: 'secondary',
                                          onClick: () =>
                                              this.setState({
                                                  camera: {
                                                      yaw: 0.55,
                                                      pitch: 0.35,
                                                      zoom: 1,
                                                      x: 0,
                                                      y: 0
                                                  }
                                              })
                                      },
                                      text('Reset camera', 'Đặt lại góc nhìn')
                                  ),
                                  react_1.default.createElement(
                                      'button',
                                      {
                                          className: 'secondary',
                                          onClick: () =>
                                              this.setState((s) => ({
                                                  camera: {
                                                      ...s.camera,
                                                      zoom: Math.min(4, s.camera.zoom * 1.2)
                                                  }
                                              }))
                                      },
                                      'Zoom +'
                                  ),
                                  react_1.default.createElement(
                                      'button',
                                      {
                                          className: 'secondary',
                                          onClick: () =>
                                              this.setState((s) => ({
                                                  camera: {
                                                      ...s.camera,
                                                      zoom: Math.max(0.25, s.camera.zoom / 1.2)
                                                  }
                                              }))
                                      },
                                      'Zoom \u2212'
                                  )
                              )
                          )
                        : reduction
                          ? react_1.default.createElement(
                                'div',
                                { className: 'explore-matrix-pair' },
                                react_1.default.createElement(
                                    'div',
                                    null,
                                    react_1.default.createElement(
                                        'h3',
                                        null,
                                        text('Before operation', 'Trước phép hàng')
                                    ),
                                    react_1.default.createElement(Learning_jsx_1.MathMatrix, {
                                        rows: frame.before
                                    })
                                ),
                                react_1.default.createElement(
                                    'div',
                                    {
                                        style: {
                                            opacity:
                                                frame.index === frame.next
                                                    ? 1
                                                    : 0.3 + 0.7 * frame.progress
                                        }
                                    },
                                    react_1.default.createElement(
                                        'h3',
                                        null,
                                        text('Next exact state', 'Trạng thái chính xác tiếp theo')
                                    ),
                                    react_1.default.createElement(Learning_jsx_1.MathMatrix, {
                                        rows: frame.after,
                                        step: frame.operation
                                    })
                                ),
                                react_1.default.createElement(
                                    'p',
                                    null,
                                    frame.operation.operation,
                                    ' \u00B7 ',
                                    frame.index + 1,
                                    '/',
                                    result.steps.length,
                                    ' ',
                                    text('states', 'trạng thái')
                                )
                            )
                          : rows
                            ? react_1.default.createElement(
                                  'div',
                                  { className: 'explore-reveal' },
                                  react_1.default.createElement(
                                      'h3',
                                      null,
                                      text(
                                          'Reveal exact output cells',
                                          'Hiện từng ô kết quả chính xác'
                                      )
                                  ),
                                  react_1.default.createElement(Learning_jsx_1.MathMatrix, {
                                      rows: reveal
                                  }),
                                  react_1.default.createElement(
                                      'p',
                                      null,
                                      shown,
                                      '/',
                                      rows.flat().length
                                  )
                              )
                            : react_1.default.createElement(
                                  'div',
                                  { className: 'explore-reveal' },
                                  data.sections
                                      .slice(0, Math.max(1, Math.ceil(t * data.sections.length)))
                                      .map((s, i) =>
                                          react_1.default.createElement(
                                              'p',
                                              { key: i },
                                              s.label,
                                              ': ',
                                              s.kind === 'rational'
                                                  ? (0, animation_js_1.exact)(s.value)
                                                  : s.kind === 'boolean' ||
                                                      s.kind === 'text' ||
                                                      s.kind === 'integer'
                                                    ? String(s.value)
                                                    : text(
                                                          'See exact result above',
                                                          'Xem kết quả chính xác phía trên'
                                                      )
                                          )
                                      )
                              ),
                    react_1.default.createElement(
                        'div',
                        { className: 'explore-controls' },
                        react_1.default.createElement(
                            'div',
                            { className: 'editor-tools' },
                            react_1.default.createElement(
                                'button',
                                { className: 'secondary', onClick: () => this.seek(0) },
                                text('Before', 'Trước')
                            ),
                            react_1.default.createElement(
                                'button',
                                {
                                    className: 'secondary',
                                    onClick: () =>
                                        this.seek((Math.ceil(t * count - 1e-8) - 1) / count)
                                },
                                text('Previous', 'Bước trước')
                            ),
                            react_1.default.createElement(
                                'button',
                                { className: 'primary', onClick: () => this.toggle() },
                                playing ? text('Pause', 'Tạm dừng') : text('Play', 'Phát')
                            ),
                            react_1.default.createElement(
                                'button',
                                {
                                    className: 'secondary',
                                    onClick: () =>
                                        this.seek((Math.floor(t * count + 1e-8) + 1) / count)
                                },
                                text('Next', 'Bước sau')
                            ),
                            react_1.default.createElement(
                                'button',
                                { className: 'secondary', onClick: () => this.seek(1) },
                                text('After', 'Sau')
                            ),
                            react_1.default.createElement(
                                'button',
                                {
                                    className: 'secondary',
                                    onClick: () => {
                                        this.seek(0);
                                        this.setState({ playing: false }, () => this.toggle());
                                    }
                                },
                                text('Replay', 'Phát lại')
                            )
                        ),
                        react_1.default.createElement(
                            'label',
                            { className: 'explore-timeline' },
                            text('Timeline', 'Dòng thời gian'),
                            ' \u00B7 ',
                            Math.round(t * 100),
                            '%',
                            react_1.default.createElement('input', {
                                'aria-label': text('Timeline', 'Dòng thời gian'),
                                type: 'range',
                                min: '0',
                                max: '1',
                                step: '0.001',
                                value: t,
                                onChange: (e) => this.seek(Number(e.target.value))
                            })
                        ),
                        react_1.default.createElement(
                            'div',
                            { className: 'editor-tools' },
                            react_1.default.createElement(
                                'label',
                                null,
                                text('Speed', 'Tốc độ'),
                                ' ',
                                react_1.default.createElement(
                                    'select',
                                    {
                                        value: speed,
                                        onChange: (e) =>
                                            this.setState({ speed: Number(e.target.value) })
                                    },
                                    [0.25, 0.5, 1, 1.5, 2].map((n) =>
                                        react_1.default.createElement(
                                            'option',
                                            { key: n, value: n },
                                            n,
                                            '\u00D7'
                                        )
                                    )
                                )
                            ),
                            react_1.default.createElement(
                                'label',
                                null,
                                react_1.default.createElement('input', {
                                    type: 'checkbox',
                                    checked: loop,
                                    onChange: (e) => this.setState({ loop: e.target.checked })
                                }),
                                ' ',
                                text('Loop', 'Lặp')
                            ),
                            hasScene &&
                                react_1.default.createElement(
                                    'label',
                                    null,
                                    react_1.default.createElement('input', {
                                        type: 'checkbox',
                                        checked: compare,
                                        onChange: (e) =>
                                            this.setState({ compare: e.target.checked })
                                    }),
                                    ' ',
                                    text('Compare', 'So sánh')
                                )
                        )
                    ),
                    hasScene &&
                        react_1.default.createElement(
                            'div',
                            { className: 'coordinate-table' },
                            react_1.default.createElement(
                                'h3',
                                null,
                                text('Coordinate inspector', 'Theo dõi tọa độ')
                            ),
                            scene.pairs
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
                                                    ? (0, animation_js_1.multiply)(
                                                          (0, animation_js_1.matrixAt)(
                                                              scene.map,
                                                              t
                                                          ),
                                                          before
                                                      )
                                                    : (0, animation_js_1.interpolate)(
                                                          before,
                                                          after,
                                                          t
                                                      );
                                    return react_1.default.createElement(
                                        'div',
                                        { key: i },
                                        react_1.default.createElement('strong', null, p.name),
                                        react_1.default.createElement(
                                            'span',
                                            null,
                                            text('Before', 'Trước'),
                                            ': (',
                                            p.before.map(animation_js_1.exact).join(', '),
                                            ')'
                                        ),
                                        react_1.default.createElement(
                                            'span',
                                            null,
                                            text('Current', 'Hiện tại'),
                                            ': ',
                                            t === 0
                                                ? `(${p.before.map(animation_js_1.exact).join(', ')})`
                                                : t === 1
                                                  ? `(${p.after.map(animation_js_1.exact).join(', ')})`
                                                  : `≈ (${(0, animation_js_1.coordinates)(curr)})`
                                        ),
                                        react_1.default.createElement(
                                            'span',
                                            null,
                                            text('After', 'Sau'),
                                            ': (',
                                            p.after.map(animation_js_1.exact).join(', '),
                                            ')'
                                        )
                                    );
                                })
                        ),
                    react_1.default.createElement(
                        'p',
                        { className: 'muted small' },
                        reduction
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
                                    )
                    )
                );
            }
        }
        exports.default = ExploreLab;
    };
    modules['frontend/src/Workspace.jsx'] = function (require, module, exports) {
        'use strict';
        var __importDefault =
            (this && this.__importDefault) ||
            function (mod) {
                return mod && mod.__esModule ? mod : { default: mod };
            };
        Object.defineProperty(exports, '__esModule', { value: true });
        exports.TopicCards = TopicCards;
        const react_1 = __importDefault(require('react'));
        const Learning_jsx_1 = require('./Learning.jsx');
        const catalog_js_1 = require('./catalog.js');
        const api_js_1 = require('./api.js');
        const ExploreLab_jsx_1 = __importDefault(require('./visualization/ExploreLab.jsx'));
        const clone = (m) => m && m.map((row) => [...row]);
        const pack = (m) => m.map((row) => row.map(api_js_1.rationalValue));
        function Editor({ name, matrix, vector, change, vi }) {
            function resize(axis, delta) {
                const size = axis === 'row' ? matrix.length : matrix[0].length;
                if (size + delta < 1 || size + delta > 8) return;
                change(
                    axis === 'row'
                        ? delta > 0
                            ? [...matrix, Array(matrix[0].length).fill('0')]
                            : matrix.slice(0, -1)
                        : matrix.map((row) => (delta > 0 ? [...row, '0'] : row.slice(0, -1)))
                );
            }
            return react_1.default.createElement(
                'div',
                { className: 'sub-editor' },
                react_1.default.createElement(
                    'div',
                    { className: 'panel-heading' },
                    react_1.default.createElement('strong', null, name),
                    react_1.default.createElement(
                        'span',
                        { className: 'dimension-label' },
                        matrix.length,
                        ' \u00D7 ',
                        matrix[0].length
                    )
                ),
                react_1.default.createElement(
                    'div',
                    { className: 'editor-tools' },
                    (!vector ? ['row', 'col'] : ['col']).map((axis) =>
                        react_1.default.createElement(
                            'div',
                            { className: 'counter', key: axis },
                            react_1.default.createElement(
                                'button',
                                {
                                    type: 'button',
                                    onClick: () => resize(axis, -1),
                                    'aria-label': `${name} ${axis} minus`
                                },
                                '\u2212'
                            ),
                            react_1.default.createElement(
                                'strong',
                                { className: 'axis-label' },
                                axis === 'row'
                                    ? vi
                                        ? 'Hàng'
                                        : 'Rows'
                                    : vector
                                      ? vi
                                          ? 'Chiều'
                                          : 'Dim'
                                      : vi
                                        ? 'Cột'
                                        : 'Cols'
                            ),
                            react_1.default.createElement(
                                'button',
                                {
                                    type: 'button',
                                    onClick: () => resize(axis, 1),
                                    'aria-label': `${name} ${axis} plus`
                                },
                                '+'
                            )
                        )
                    )
                ),
                react_1.default.createElement(
                    'div',
                    { className: 'matrix-scroll' },
                    react_1.default.createElement(
                        'div',
                        {
                            className: 'editor-grid',
                            style: {
                                gridTemplateColumns: `repeat(${matrix[0].length},minmax(54px,1fr))`
                            }
                        },
                        matrix.flatMap((row, i) =>
                            row.map((value, j) =>
                                react_1.default.createElement('input', {
                                    key: `${i}-${j}`,
                                    'aria-label': `${name} ${i + 1},${j + 1}`,
                                    maxLength: 24,
                                    'aria-invalid': !(0, api_js_1.valid)(value),
                                    value: value,
                                    onChange: (e) =>
                                        change(
                                            matrix.map((r, ri) =>
                                                ri === i
                                                    ? r.map((x, ci) =>
                                                          ci === j ? e.target.value : x
                                                      )
                                                    : r
                                            )
                                        )
                                })
                            )
                        )
                    )
                )
            );
        }
        class Workspace extends react_1.default.Component {
            constructor(props) {
                super(props);
                this.generation = 0;
                this.state = this.initial(
                    catalog_js_1.operations.find(
                        (op) => op.id === props.initialOperation && op.group === props.page
                    ) || catalog_js_1.operations.find((op) => op.group === props.page)
                );
            }
            initial(op) {
                return {
                    id: op.id,
                    matrix: clone(op.matrix),
                    second: clone(op.second),
                    scalar: op.scalar,
                    result: null,
                    error: '',
                    busy: false
                };
            }
            componentWillUnmount() {
                this.generation++;
            }
            choose(id) {
                this.generation++;
                this.setState(this.initial(catalog_js_1.operations.find((op) => op.id === id)));
            }
            edit(update) {
                this.generation++;
                this.setState({ ...update, result: null, error: '', busy: false });
            }
            async run() {
                const state = this.state;
                const token = ++this.generation;
                this.setState({ busy: true, error: '', result: null });
                try {
                    const body = { matrix: pack(state.matrix) };
                    if (state.second) body.second = pack(state.second);
                    if (state.scalar !== null)
                        body.scalar = (0, api_js_1.rationalValue)(state.scalar);
                    const response = await fetch(`/api/studio/${state.id}`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(body)
                    });
                    const result = await response.json();
                    if (!response.ok || !result.success)
                        throw new Error(result.message || 'Calculation failed.');
                    if (token === this.generation) this.setState({ result, busy: false });
                } catch (error) {
                    if (token === this.generation)
                        this.setState({ error: error.message, busy: false });
                }
            }
            render() {
                const { page, lang, mode, t } = this.props;
                const vi = lang === 'vi',
                    s = this.state,
                    op = catalog_js_1.operations.find((o) => o.id === s.id),
                    group = catalog_js_1.groups.find((g) => g[0] === page);
                const invalid =
                    [...s.matrix, ...(s.second || [])].some((r) =>
                        r.some((x) => !(0, api_js_1.valid)(x))
                    ) ||
                    (s.scalar !== null && !(0, api_js_1.valid)(s.scalar));
                const square = [
                    'inverse',
                    'determinant',
                    'eigen',
                    'eigenspace',
                    'identity'
                ].includes(s.id);
                let dimensionError = square && s.matrix.length !== s.matrix[0].length;
                if (s.second && ['add', 'subtract', 'matrix-space'].includes(s.id))
                    dimensionError ||
                        (dimensionError =
                            s.matrix.length !== s.second.length ||
                            s.matrix[0].length !== s.second[0].length);
                if (s.second && ['multiply', 'compose', 'transform-batch'].includes(s.id))
                    dimensionError || (dimensionError = s.matrix[0].length !== s.second.length);
                if (s.second && ['solve', 'least-squares', 'span'].includes(s.id))
                    dimensionError || (dimensionError = s.matrix.length !== s.second[0].length);
                if (s.second && ['transform', 'abstract-map'].includes(s.id))
                    dimensionError || (dimensionError = s.matrix[0].length !== s.second[0].length);
                if (s.second && ['vector-add', 'vector-subtract', 'dot', 'cross'].includes(s.id))
                    dimensionError || (dimensionError = s.matrix[0].length !== s.second[0].length);
                if (s.id === 'cross') dimensionError || (dimensionError = s.matrix[0].length !== 3);
                if (s.id === 'eigen') dimensionError || (dimensionError = s.matrix.length !== 2);
                return react_1.default.createElement(
                    'div',
                    { className: 'lab-page' },
                    react_1.default.createElement(
                        'div',
                        { className: 'page-heading' },
                        react_1.default.createElement('h1', null, group[vi ? 2 : 1]),
                        react_1.default.createElement(
                            'p',
                            null,
                            vi
                                ? 'Tính toán bằng thư viện Java với phân số chính xác.'
                                : 'Compute with the original Java library and exact fractions.'
                        )
                    ),
                    react_1.default.createElement(
                        'div',
                        { className: 'operation-tabs' },
                        catalog_js_1.operations
                            .filter((o) => o.group === page)
                            .map((o) =>
                                react_1.default.createElement(
                                    'button',
                                    {
                                        key: o.id,
                                        className: o.id === s.id ? 'selected' : '',
                                        onClick: () => this.choose(o.id)
                                    },
                                    o[lang]
                                )
                            )
                    ),
                    react_1.default.createElement(
                        'div',
                        { className: 'calculator-layout' },
                        react_1.default.createElement(
                            'section',
                            { className: 'panel' },
                            react_1.default.createElement(
                                'span',
                                { className: 'section-kicker' },
                                '01 / ',
                                vi ? 'Dữ liệu' : 'Inputs'
                            ),
                            react_1.default.createElement('h2', null, op[lang]),
                            react_1.default.createElement('p', { className: 'muted' }, t.inputHint),
                            react_1.default.createElement(Editor, {
                                name:
                                    op.id.startsWith('polynomial') && op.vector
                                        ? 'p'
                                        : op.vector
                                          ? 'u'
                                          : 'A',
                                matrix: s.matrix,
                                vector: op.vector,
                                vi: vi,
                                change: (matrix) => this.edit({ matrix })
                            }),
                            s.id === 'transform' &&
                                react_1.default.createElement(
                                    'div',
                                    { className: 'editor-tools' },
                                    [
                                        [
                                            vi ? 'Quay 90°' : 'Rotate 90°',
                                            [
                                                ['0', '-1'],
                                                ['1', '0']
                                            ]
                                        ],
                                        [
                                            vi ? 'Co giãn' : 'Scale',
                                            [
                                                ['2', '0'],
                                                ['0', '1']
                                            ]
                                        ],
                                        [
                                            vi ? 'Phản xạ' : 'Reflect',
                                            [
                                                ['1', '0'],
                                                ['0', '-1']
                                            ]
                                        ],
                                        [
                                            vi ? 'Biến dạng' : 'Shear',
                                            [
                                                ['1', '1'],
                                                ['0', '1']
                                            ]
                                        ]
                                    ].map(([name, matrix]) =>
                                        react_1.default.createElement(
                                            'button',
                                            {
                                                key: name,
                                                className: 'secondary',
                                                onClick: () =>
                                                    this.edit({ matrix, second: [['1', '2']] })
                                            },
                                            name
                                        )
                                    )
                                ),
                            s.second &&
                                react_1.default.createElement(Editor, {
                                    name:
                                        op.id === 'polynomial'
                                            ? 'q'
                                            : op.secondVector
                                              ? ['solve', 'least-squares', 'span'].includes(op.id)
                                                  ? 'b'
                                                  : 'v'
                                              : 'B',
                                    matrix: s.second,
                                    vector: op.secondVector,
                                    vi: vi,
                                    change: (second) => this.edit({ second })
                                }),
                            s.scalar !== null &&
                                react_1.default.createElement(
                                    'label',
                                    { className: 'scalar-field' },
                                    op.id === 'eigenspace'
                                        ? 'λ'
                                        : op.id === 'polynomial'
                                          ? 'x'
                                          : 'k',
                                    react_1.default.createElement('input', {
                                        'aria-label': 'Scalar',
                                        value: s.scalar,
                                        'aria-invalid': !(0, api_js_1.valid)(s.scalar),
                                        onChange: (e) => this.edit({ scalar: e.target.value })
                                    })
                                ),
                            react_1.default.createElement(
                                'div',
                                { className: 'editor-tools' },
                                react_1.default.createElement(
                                    'button',
                                    { className: 'secondary', onClick: () => this.choose(s.id) },
                                    t.example
                                ),
                                react_1.default.createElement(
                                    'button',
                                    {
                                        className: 'secondary',
                                        onClick: () =>
                                            this.edit({
                                                matrix: s.matrix.map((r) => r.map(() => '0')),
                                                second:
                                                    s.second?.map((r) => r.map(() => '0')) || null,
                                                scalar: s.scalar === null ? null : '0'
                                            })
                                    },
                                    t.reset
                                )
                            ),
                            invalid &&
                                react_1.default.createElement(
                                    'p',
                                    { className: 'error', role: 'alert' },
                                    t.invalid
                                ),
                            dimensionError &&
                                react_1.default.createElement(
                                    'p',
                                    { className: 'error', role: 'alert' },
                                    vi
                                        ? 'Kích thước không phù hợp với phép toán đã chọn.'
                                        : 'Dimensions are incompatible with the selected operation.'
                                ),
                            react_1.default.createElement(
                                'button',
                                {
                                    className: 'primary calculate',
                                    disabled: invalid || dimensionError || s.busy,
                                    onClick: () => this.run()
                                },
                                s.busy ? t.calculating : t.calculate,
                                ' \u2192'
                            ),
                            mode === 'explore' &&
                                !s.result &&
                                !s.busy &&
                                react_1.default.createElement(
                                    'p',
                                    { className: 'notice' },
                                    vi
                                        ? 'Bấm Tính toán để mở animation từ dữ liệu này.'
                                        : 'Calculate to open the animation laboratory for this input.'
                                ),
                            s.error &&
                                react_1.default.createElement(
                                    'p',
                                    { className: 'error', role: 'alert' },
                                    vi ? 'Không thể tính: ' : '',
                                    s.error
                                )
                        ),
                        react_1.default.createElement(
                            'section',
                            { className: 'panel' },
                            react_1.default.createElement(
                                'span',
                                { className: 'section-kicker' },
                                '02 / ',
                                t.result
                            ),
                            react_1.default.createElement('h2', null, t.result),
                            s.result
                                ? react_1.default.createElement(
                                      'div',
                                      { className: 'fragment' },
                                      s.result.sections.map((section, i) =>
                                          react_1.default.createElement(
                                              'div',
                                              { className: 'answer-section', key: i },
                                              react_1.default.createElement(
                                                  'span',
                                                  { className: 'field-label' },
                                                  catalog_js_1.labels[lang][section.label] ||
                                                      section.label
                                              ),
                                              react_1.default.createElement(
                                                  Learning_jsx_1.AnswerDisplay,
                                                  { section: section, vi: vi }
                                              )
                                          )
                                      ),
                                      react_1.default.createElement(Learning_jsx_1.VisualResult, {
                                          op: op,
                                          state: s,
                                          vi: vi
                                      })
                                  )
                                : react_1.default.createElement(
                                      'p',
                                      { className: 'empty' },
                                      t.waiting
                                  )
                        )
                    ),
                    mode === 'explore' &&
                        s.result &&
                        react_1.default.createElement(ExploreLab_jsx_1.default, {
                            op: op,
                            state: s,
                            vi: vi,
                            onVectorEdit: (v) => {
                                this.generation++;
                                this.setState(
                                    { second: [v], result: null, error: '', busy: false },
                                    () => this.run()
                                );
                            }
                        }),
                    s.result
                        ? react_1.default.createElement(Learning_jsx_1.WorkedSolution, {
                              op: op,
                              state: s,
                              lang: lang
                          })
                        : react_1.default.createElement(
                              'section',
                              { className: 'panel concept' },
                              react_1.default.createElement(
                                  'h2',
                                  null,
                                  vi ? 'Công thức & ý nghĩa' : 'Formula & reasoning'
                              ),
                              react_1.default.createElement(
                                  'div',
                                  { className: 'formula' },
                                  op.formula
                              ),
                              react_1.default.createElement('p', null, vi ? op.whyVi : op.whyEn)
                          )
                );
            }
        }
        exports.default = Workspace;
        function TopicCards({ model, lang }) {
            return react_1.default.createElement(
                'div',
                { className: 'topic-grid' },
                catalog_js_1.groups.map((g) =>
                    react_1.default.createElement(
                        'button',
                        {
                            className: 'topic-card panel',
                            key: g[0],
                            onClick: () => model.navigate(g[0])
                        },
                        react_1.default.createElement(
                            'span',
                            { className: 'section-kicker' },
                            catalog_js_1.operations.filter((o) => o.group === g[0]).length,
                            ' ',
                            lang === 'vi' ? 'PHÉP TOÁN' : 'OPERATIONS'
                        ),
                        react_1.default.createElement('h2', null, g[lang === 'vi' ? 2 : 1]),
                        react_1.default.createElement(
                            'span',
                            null,
                            lang === 'vi' ? 'Mở công cụ' : 'Open workspace',
                            ' \u2192'
                        )
                    )
                )
            );
        }
    };
    modules['frontend/src/App.jsx'] = function (require, module, exports) {
        'use strict';
        var __createBinding =
            (this && this.__createBinding) ||
            (Object.create
                ? function (o, m, k, k2) {
                      if (k2 === undefined) k2 = k;
                      var desc = Object.getOwnPropertyDescriptor(m, k);
                      if (
                          !desc ||
                          ('get' in desc ? !m.__esModule : desc.writable || desc.configurable)
                      ) {
                          desc = {
                              enumerable: true,
                              get: function () {
                                  return m[k];
                              }
                          };
                      }
                      Object.defineProperty(o, k2, desc);
                  }
                : function (o, m, k, k2) {
                      if (k2 === undefined) k2 = k;
                      o[k2] = m[k];
                  });
        var __setModuleDefault =
            (this && this.__setModuleDefault) ||
            (Object.create
                ? function (o, v) {
                      Object.defineProperty(o, 'default', { enumerable: true, value: v });
                  }
                : function (o, v) {
                      o['default'] = v;
                  });
        var __importStar =
            (this && this.__importStar) ||
            (function () {
                var ownKeys = function (o) {
                    ownKeys =
                        Object.getOwnPropertyNames ||
                        function (o) {
                            var ar = [];
                            for (var k in o)
                                if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
                            return ar;
                        };
                    return ownKeys(o);
                };
                return function (mod) {
                    if (mod && mod.__esModule) return mod;
                    var result = {};
                    if (mod != null)
                        for (var k = ownKeys(mod), i = 0; i < k.length; i++)
                            if (k[i] !== 'default') __createBinding(result, mod, k[i]);
                    __setModuleDefault(result, mod);
                    return result;
                };
            })();
        var __importDefault =
            (this && this.__importDefault) ||
            function (mod) {
                return mod && mod.__esModule ? mod : { default: mod };
            };
        Object.defineProperty(exports, '__esModule', { value: true });
        exports.default = App;
        const react_1 = __importDefault(require('react'));
        const Learning_jsx_1 = require('./Learning.jsx');
        const i18n_js_1 = require('./i18n.js');
        const api_js_1 = require('./api.js');
        const Workspace_jsx_1 = __importStar(require('./Workspace.jsx'));
        const catalog_js_1 = require('./catalog.js');
        const ExploreLab_jsx_1 = __importDefault(require('./visualization/ExploreLab.jsx'));
        function Icon({ name }) {
            const paths = {
                grid: 'M4 4h16v16H4z M4 12h16 M12 4v16',
                home: 'M3 10l9-7 9 7v11H3z M9 21v-8h6v8',
                steps: 'M4 6h2 M4 12h2 M4 18h2 M9 6h11 M9 12h11 M9 18h11',
                info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20 M12 11v6 M12 7h.01',
                settings:
                    'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2',
                arrow: 'M5 12h14 M13 6l6 6-6 6',
                moon: 'M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11',
                sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2',
                check: 'M5 12l5 5 9-10',
                book: 'M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3z M12 7v14',
                chart: 'M3 3v18h18 M5 16l5-5 4 3 6-8'
            };
            return react_1.default.createElement(
                'svg',
                {
                    'aria-hidden': 'true',
                    width: '19',
                    height: '19',
                    viewBox: '0 0 24 24',
                    fill: 'none',
                    stroke: 'currentColor',
                    strokeWidth: '1.7',
                    strokeLinecap: 'round',
                    strokeLinejoin: 'round'
                },
                react_1.default.createElement('path', { d: paths[name] || paths.grid })
            );
        }
        function Flag({ lang }) {
            return lang === 'vi'
                ? react_1.default.createElement(
                      'svg',
                      { className: 'flag', viewBox: '0 0 30 20', 'aria-hidden': 'true' },
                      react_1.default.createElement('rect', {
                          width: '30',
                          height: '20',
                          fill: '#da251d'
                      }),
                      react_1.default.createElement('path', {
                          d: 'M15 3.8l1.45 4.1h4.3l-3.5 2.6 1.3 4.2-3.55-2.55-3.55 2.55 1.3-4.2-3.5-2.6h4.3z',
                          fill: '#ffff00'
                      })
                  )
                : react_1.default.createElement(
                      'svg',
                      { className: 'flag', viewBox: '0 0 30 20', 'aria-hidden': 'true' },
                      react_1.default.createElement('rect', {
                          width: '30',
                          height: '20',
                          fill: '#fff'
                      }),
                      Array.from({ length: 7 }, (_, i) =>
                          react_1.default.createElement('rect', {
                              key: i,
                              x: '0',
                              y: ((i * 20) / 13) * 2,
                              width: '30',
                              height: 20 / 13,
                              fill: '#b22234'
                          })
                      ),
                      react_1.default.createElement('rect', {
                          width: '13',
                          height: (20 * 7) / 13,
                          fill: '#3c3b6e'
                      }),
                      Array.from({ length: 50 }, (_, i) =>
                          react_1.default.createElement('circle', {
                              key: i,
                              cx: 1.2 + (i % 6) * 2.1,
                              cy: 1 + Math.floor(i / 6) * 1.13,
                              r: '.35',
                              fill: 'white'
                          })
                      )
                  );
        }
        function MatrixDisplay({ matrix, step }) {
            return react_1.default.createElement(Learning_jsx_1.MathMatrix, {
                rows: matrix,
                step: step
            });
        }
        function Dimension({ label, axis, size, model }) {
            return react_1.default.createElement(
                'div',
                { className: 'dimension' },
                react_1.default.createElement('span', null, label),
                react_1.default.createElement(
                    'div',
                    { className: 'counter' },
                    react_1.default.createElement(
                        'button',
                        {
                            'aria-label': `${label} −`,
                            disabled: size === 1,
                            onClick: () => model.resize(axis, -1)
                        },
                        '\u2212'
                    ),
                    react_1.default.createElement('strong', null, size),
                    react_1.default.createElement(
                        'button',
                        {
                            'aria-label': `${label} +`,
                            disabled: size === 8,
                            onClick: () => model.resize(axis, 1)
                        },
                        '+'
                    )
                )
            );
        }
        function MatrixEditor({ state, model, t }) {
            const m = state.matrix;
            const invalid = m.some((row) => row.some((v) => !(0, api_js_1.valid)(v)));
            return react_1.default.createElement(
                'section',
                { className: 'panel editor' },
                react_1.default.createElement(
                    'div',
                    { className: 'panel-heading' },
                    react_1.default.createElement(
                        'div',
                        null,
                        react_1.default.createElement(
                            'span',
                            { className: 'section-kicker' },
                            '01 / ',
                            t.input
                        ),
                        react_1.default.createElement('h2', null, t.input)
                    ),
                    react_1.default.createElement(
                        'span',
                        { className: 'dimension-label' },
                        m.length,
                        ' \u00D7 ',
                        m[0].length
                    )
                ),
                react_1.default.createElement('p', { className: 'muted' }, t.inputHint),
                react_1.default.createElement(
                    'div',
                    { className: 'dimension-controls' },
                    react_1.default.createElement(Dimension, {
                        label: t.rows,
                        axis: 'rows',
                        size: m.length,
                        model: model
                    }),
                    react_1.default.createElement(Dimension, {
                        label: t.columns,
                        axis: 'columns',
                        size: m[0].length,
                        model: model
                    })
                ),
                react_1.default.createElement(
                    'div',
                    { className: 'matrix-scroll' },
                    react_1.default.createElement(
                        'div',
                        {
                            className: 'editor-grid',
                            style: {
                                gridTemplateColumns: `repeat(${m[0].length}, minmax(64px, 1fr))`
                            }
                        },
                        m.flatMap((row, i) =>
                            row.map((v, j) =>
                                react_1.default.createElement('input', {
                                    key: `${i}-${j}`,
                                    'aria-label': `A ${i + 1},${j + 1}`,
                                    'aria-invalid': !(0, api_js_1.valid)(v),
                                    title: !(0, api_js_1.valid)(v) ? t.invalid : undefined,
                                    maxLength: '25',
                                    value: v,
                                    onChange: (e) => model.cell(i, j, e.target.value)
                                })
                            )
                        )
                    )
                ),
                invalid &&
                    react_1.default.createElement(
                        'p',
                        { className: 'error', role: 'alert' },
                        t.invalid
                    ),
                react_1.default.createElement(
                    'div',
                    { className: 'editor-tools' },
                    react_1.default.createElement(
                        'button',
                        { className: 'secondary', onClick: () => model.example() },
                        react_1.default.createElement(Icon, { name: 'book' }),
                        t.example
                    ),
                    react_1.default.createElement(
                        'button',
                        { className: 'secondary', onClick: () => model.reset() },
                        t.reset
                    )
                ),
                react_1.default.createElement(
                    'label',
                    { className: 'field-label', htmlFor: 'operation' },
                    t.operation
                ),
                react_1.default.createElement(
                    'select',
                    {
                        id: 'operation',
                        value: state.operation,
                        onChange: (e) => model.operation(e.target.value)
                    },
                    react_1.default.createElement('option', { value: 'rref' }, t.rref),
                    react_1.default.createElement('option', { value: 'ref' }, t.ref)
                ),
                react_1.default.createElement(
                    'button',
                    {
                        className: 'primary calculate',
                        disabled: state.busy || invalid,
                        onClick: () => model.run()
                    },
                    state.busy ? t.calculating : `${t.calculate} ${state.operation.toUpperCase()}`,
                    react_1.default.createElement(Icon, { name: 'arrow' })
                ),
                state.error &&
                    react_1.default.createElement(
                        'p',
                        { className: 'error', role: 'alert' },
                        t[state.error]
                    )
            );
        }
        function Result({ state, t }) {
            const r = state.result;
            function copy(event) {
                const button = event.currentTarget;
                const text = r.result.map((row) => row.map(api_js_1.format).join(' ')).join('\n');
                if (!navigator.clipboard) {
                    button.textContent = t.copyFailed;
                    return;
                }
                navigator.clipboard
                    .writeText(text)
                    .then(() => {
                        button.textContent = t.copied;
                    })
                    .catch(() => {
                        button.textContent = t.copyFailed;
                    });
            }
            return react_1.default.createElement(
                'section',
                { className: 'panel result' },
                react_1.default.createElement(
                    'div',
                    { className: 'panel-heading' },
                    react_1.default.createElement(
                        'div',
                        null,
                        react_1.default.createElement(
                            'span',
                            { className: 'section-kicker' },
                            '02 / ',
                            t.result
                        ),
                        react_1.default.createElement('h2', null, t.result)
                    ),
                    r &&
                        react_1.default.createElement(
                            'button',
                            { className: 'text-button', onClick: copy },
                            t.copy
                        )
                ),
                r
                    ? react_1.default.createElement(
                          'div',
                          { className: 'fragment' },
                          state.stale &&
                              react_1.default.createElement(
                                  'p',
                                  { className: 'notice', role: 'status' },
                                  t.stale
                              ),
                          react_1.default.createElement(
                              'div',
                              { className: 'result-matrix' },
                              react_1.default.createElement(MatrixDisplay, { matrix: r.result })
                          ),
                          react_1.default.createElement(
                              'div',
                              { className: 'metrics' },
                              react_1.default.createElement(
                                  'div',
                                  null,
                                  react_1.default.createElement('span', null, t.rank),
                                  react_1.default.createElement('strong', null, r.rank)
                              ),
                              react_1.default.createElement(
                                  'div',
                                  null,
                                  react_1.default.createElement('span', null, t.nullity),
                                  react_1.default.createElement('strong', null, r.nullity)
                              )
                          ),
                          react_1.default.createElement(
                              'div',
                              { className: 'pivots' },
                              react_1.default.createElement('span', null, t.pivots),
                              react_1.default.createElement(
                                  'strong',
                                  null,
                                  r.pivotColumns.length
                                      ? r.pivotColumns.map((x) => x + 1).join(', ')
                                      : t.none
                              )
                          ),
                          react_1.default.createElement(
                              'div',
                              { className: 'result-note' },
                              react_1.default.createElement(Icon, { name: 'check' }),
                              react_1.default.createElement(
                                  'span',
                                  null,
                                  r.operation === 'ref' ? t.refFinal : t.rrefFinal
                              )
                          ),
                          react_1.default.createElement(Learning_jsx_1.ReductionVisual, {
                              result: r,
                              vi: state.lang === 'vi'
                          })
                      )
                    : react_1.default.createElement('p', { className: 'empty' }, t.waiting)
            );
        }
        function operationLabel(step, t) {
            const row = (n) => `R${n + 1}`;
            if (step.operation === 'INITIAL') return [t.initial, t.initialWhy];
            if (step.operation === 'SWAP')
                return [`${row(step.targetRow)} ↔ ${row(step.sourceRow)}`, t.swapWhy];
            if (step.operation === 'SCALE')
                return [
                    `${row(step.targetRow)} ← (${(0, api_js_1.format)(step.factor)}) ${row(step.targetRow)}`,
                    t.scaleWhy
                ];
            return [
                `${row(step.targetRow)} ← ${row(step.targetRow)} + (${(0, api_js_1.format)(step.factor)}) ${row(step.sourceRow)}`,
                t.replaceWhy
            ];
        }
        function MatrixMap({ step, t }) {
            const m = step.matrixAfter,
                width = 60,
                height = 52;
            const pivotRow = step.operation === 'REPLACE' ? step.sourceRow : step.targetRow;
            return react_1.default.createElement(
                'div',
                { className: 'matrix-map' },
                react_1.default.createElement(
                    'div',
                    { className: 'map-title' },
                    react_1.default.createElement(Icon, { name: 'chart' }),
                    t.visual
                ),
                react_1.default.createElement(
                    'svg',
                    {
                        role: 'img',
                        'aria-label': t.visual,
                        viewBox: `0 0 ${m[0].length * width + 20} ${m.length * height + 20}`,
                        style: { maxWidth: Math.min(560, m[0].length * width + 20) }
                    },
                    m.flatMap((row, i) =>
                        row.map((v, j) => {
                            const pivot = i === pivotRow && j === step.pivotColumn;
                            const changed =
                                i === step.targetRow ||
                                (step.operation === 'SWAP' && i === step.sourceRow);
                            const text = (0, api_js_1.format)(v);
                            return react_1.default.createElement(
                                'g',
                                { key: `${i}-${j}` },
                                react_1.default.createElement('rect', {
                                    x: 10 + j * width,
                                    y: 10 + i * height,
                                    width: width - 5,
                                    height: height - 5,
                                    rx: '5',
                                    className: pivot
                                        ? 'map-pivot'
                                        : changed
                                          ? 'map-changed'
                                          : 'map-cell'
                                }),
                                react_1.default.createElement(
                                    'text',
                                    {
                                        x: 10 + j * width + (width - 5) / 2,
                                        y: 10 + i * height + 28,
                                        textAnchor: 'middle',
                                        className: 'map-value',
                                        fontSize: text.length > 9 ? 8 : 15
                                    },
                                    text.length > 14 ? text.slice(0, 11) + '…' : text,
                                    react_1.default.createElement('title', null, text)
                                )
                            );
                        })
                    )
                ),
                react_1.default.createElement('p', { className: 'muted' }, t.visualHint)
            );
        }
        function Steps({ state, model, t }) {
            if (!state.result) return null;
            const vi = state.lang === 'vi',
                steps = state.result.steps;
            return react_1.default.createElement(
                'section',
                { id: 'worked-solution', className: 'panel worked-paper' },
                react_1.default.createElement(
                    'span',
                    { className: 'section-kicker' },
                    '03 / ',
                    t.explain
                ),
                react_1.default.createElement('h2', null, t.steps),
                react_1.default.createElement('p', null, t.lessonText),
                steps.map((step, i) => {
                    const [label, why] = operationLabel(step, t);
                    return react_1.default.createElement(
                        'article',
                        { className: 'paper-step', key: i },
                        react_1.default.createElement('span', { className: 'step-number' }, i + 1),
                        react_1.default.createElement(
                            'div',
                            null,
                            react_1.default.createElement(
                                'h3',
                                null,
                                i === 0 ? t.initial : `${t.step} ${i}`
                            ),
                            react_1.default.createElement(
                                'div',
                                { className: 'operation-label' },
                                react_1.default.createElement(Learning_jsx_1.MathLine, {
                                    value: label
                                })
                            ),
                            react_1.default.createElement('p', null, why),
                            react_1.default.createElement(Learning_jsx_1.MathMatrix, {
                                rows: step.matrixAfter,
                                step: step
                            }),
                            state.mode === 'explore' &&
                                react_1.default.createElement(MatrixMap, { step: step, t: t })
                        )
                    );
                }),
                react_1.default.createElement(
                    'div',
                    { className: 'result-note' },
                    react_1.default.createElement(Icon, { name: 'check' }),
                    state.result.operation === 'ref' ? t.refFinal : t.rrefFinal
                )
            );
        }
        function Overview({ t, model }) {
            return react_1.default.createElement(
                'section',
                { className: 'overview' },
                react_1.default.createElement(
                    'div',
                    { className: 'hero' },
                    react_1.default.createElement(
                        'span',
                        { className: 'section-kicker' },
                        'LINEAR ALGEBRA STUDIO'
                    ),
                    react_1.default.createElement('h1', null, t.hero),
                    react_1.default.createElement('p', null, t.heroText),
                    react_1.default.createElement(
                        'button',
                        { className: 'primary', onClick: () => model.navigate('reduction') },
                        t.openLab,
                        react_1.default.createElement(Icon, { name: 'arrow' })
                    )
                ),
                react_1.default.createElement(
                    'div',
                    { className: 'pillars' },
                    [
                        ['compute', 'computeText', 'grid'],
                        ['explain', 'explainText', 'book'],
                        ['visualize', 'visualizeText', 'chart']
                    ].map(([title, text, icon]) =>
                        react_1.default.createElement(
                            'article',
                            { className: 'panel', key: title },
                            react_1.default.createElement(Icon, { name: icon }),
                            react_1.default.createElement('h2', null, t[title]),
                            react_1.default.createElement('p', null, t[text])
                        )
                    )
                ),
                react_1.default.createElement(
                    'section',
                    { className: 'panel' },
                    react_1.default.createElement(
                        'span',
                        { className: 'section-kicker' },
                        t.available
                    ),
                    react_1.default.createElement('h2', null, t.reduction),
                    react_1.default.createElement('p', null, t.intro),
                    react_1.default.createElement(
                        'button',
                        { className: 'secondary', onClick: () => model.navigate('reduction') },
                        t.openLab
                    )
                ),
                react_1.default.createElement(
                    'section',
                    { className: 'panel' },
                    react_1.default.createElement('h2', null, t.roadmap),
                    react_1.default.createElement('p', null, t.roadmapText)
                )
            );
        }
        function Settings({ state, model, t }) {
            if (!state.settings) return null;
            return react_1.default.createElement(
                'div',
                { className: 'settings-popover', role: 'region', 'aria-label': t.settings },
                react_1.default.createElement(
                    'div',
                    { className: 'panel-heading' },
                    react_1.default.createElement('h2', null, t.settings),
                    react_1.default.createElement(
                        'button',
                        {
                            className: 'text-button',
                            onClick: () => model.settings(false),
                            'aria-label': t.close
                        },
                        '\u00D7'
                    )
                ),
                react_1.default.createElement('span', { className: 'field-label' }, t.theme),
                react_1.default.createElement(
                    'div',
                    { className: 'segmented' },
                    ['light', 'dark'].map((value) =>
                        react_1.default.createElement(
                            'button',
                            {
                                key: value,
                                'aria-pressed': state.theme === value,
                                className: state.theme === value ? 'selected' : '',
                                onClick: () => model.prefer('theme', value)
                            },
                            react_1.default.createElement(Icon, {
                                name: value === 'light' ? 'sun' : 'moon'
                            }),
                            t[value]
                        )
                    )
                ),
                react_1.default.createElement('span', { className: 'field-label' }, t.language),
                react_1.default.createElement(
                    'div',
                    { className: 'language-options' },
                    [
                        ['en', 'English (US)'],
                        ['vi', 'Tiếng Việt']
                    ].map(([value, label]) =>
                        react_1.default.createElement(
                            'button',
                            {
                                key: value,
                                'aria-pressed': state.lang === value,
                                className: state.lang === value ? 'selected' : '',
                                onClick: () => model.prefer('lang', value)
                            },
                            react_1.default.createElement(Flag, { lang: value }),
                            label,
                            state.lang === value &&
                                react_1.default.createElement(Icon, { name: 'check' })
                        )
                    )
                ),
                react_1.default.createElement('p', { className: 'muted' }, t.preferences)
            );
        }
        function App({ state, model }) {
            const t = i18n_js_1.translations[state.lang];
            return react_1.default.createElement(
                'div',
                { className: 'studio', 'data-theme': state.theme, 'data-mode': state.mode },
                react_1.default.createElement(
                    'header',
                    { className: 'topbar' },
                    react_1.default.createElement(
                        'div',
                        { className: 'brand' },
                        react_1.default.createElement(
                            'span',
                            { className: 'brand-mark' },
                            react_1.default.createElement(Icon, { name: 'grid' })
                        ),
                        react_1.default.createElement(
                            'div',
                            null,
                            react_1.default.createElement('strong', null, t.brand),
                            react_1.default.createElement('span', null, t.tagline)
                        )
                    ),
                    react_1.default.createElement(
                        'div',
                        { className: 'header-actions' },
                        react_1.default.createElement(
                            'span',
                            { className: 'engine-status' },
                            react_1.default.createElement('i', null),
                            t.exact
                        ),
                        react_1.default.createElement(
                            'button',
                            {
                                className: 'header-button',
                                onClick: () =>
                                    model.prefer(
                                        'theme',
                                        state.theme === 'light' ? 'dark' : 'light'
                                    ),
                                'aria-label': t.theme
                            },
                            react_1.default.createElement(Icon, {
                                name: state.theme === 'light' ? 'moon' : 'sun'
                            })
                        ),
                        react_1.default.createElement(
                            'button',
                            {
                                className: 'header-button settings-trigger',
                                'aria-expanded': state.settings,
                                onClick: () => model.settings(!state.settings)
                            },
                            react_1.default.createElement(Icon, { name: 'settings' }),
                            react_1.default.createElement('span', null, t.settings)
                        )
                    ),
                    react_1.default.createElement(Settings, { state: state, model: model, t: t })
                ),
                react_1.default.createElement(
                    'div',
                    { className: 'shell' },
                    react_1.default.createElement(
                        'aside',
                        { className: 'sidebar' },
                        react_1.default.createElement(
                            'span',
                            { className: 'section-kicker' },
                            t.workspace
                        ),
                        react_1.default.createElement(
                            'nav',
                            null,
                            [
                                ['home', 'home'],
                                ['reduction', 'steps'],
                                ...catalog_js_1.groups.map((g) => [g[0], g[3]]),
                                ['lessons', 'book'],
                                ['about', 'info']
                            ].map(([page, icon]) =>
                                react_1.default.createElement(
                                    'button',
                                    {
                                        key: page,
                                        'aria-current': state.page === page ? 'page' : undefined,
                                        className: state.page === page ? 'nav-active' : '',
                                        onClick: () => model.navigate(page)
                                    },
                                    react_1.default.createElement(Icon, { name: icon }),
                                    (page === 'lessons'
                                        ? state.lang === 'vi'
                                            ? 'Thư viện học tập'
                                            : 'Learning library'
                                        : t[page]) ||
                                        catalog_js_1.groups.find((g) => g[0] === page)?.[
                                            state.lang === 'vi' ? 2 : 1
                                        ]
                                )
                            )
                        ),
                        react_1.default.createElement(
                            'div',
                            { className: 'sidebar-bottom' },
                            react_1.default.createElement(
                                'span',
                                { className: 'section-kicker' },
                                t.preview
                            ),
                            react_1.default.createElement(
                                'span',
                                null,
                                'Java \u00B7 React \u00B7 SVG'
                            )
                        )
                    ),
                    react_1.default.createElement(
                        'main',
                        { className: 'workspace' },
                        react_1.default.createElement(
                            'div',
                            { className: 'workspace-top' },
                            react_1.default.createElement(
                                'span',
                                { className: 'section-kicker' },
                                state.page === 'reduction' ? t.eyebrow : 'LINEAR ALGEBRA STUDIO'
                            ),
                            react_1.default.createElement(
                                'div',
                                {
                                    className: 'mode-switch',
                                    'aria-label': `${t.study} / ${t.explore}`
                                },
                                ['study', 'explore'].map((mode) =>
                                    react_1.default.createElement(
                                        'button',
                                        {
                                            key: mode,
                                            'aria-pressed': state.mode === mode,
                                            className: state.mode === mode ? 'active' : '',
                                            onClick: () => model.prefer('mode', mode)
                                        },
                                        t[mode]
                                    )
                                )
                            )
                        ),
                        state.page === 'reduction'
                            ? react_1.default.createElement(
                                  'div',
                                  { className: 'fragment' },
                                  react_1.default.createElement(
                                      'div',
                                      { className: 'page-heading' },
                                      react_1.default.createElement('h1', null, t.title),
                                      react_1.default.createElement('p', null, t.intro)
                                  ),
                                  react_1.default.createElement(
                                      'div',
                                      { className: 'calculator-layout' },
                                      react_1.default.createElement(MatrixEditor, {
                                          state: state,
                                          model: model,
                                          t: t
                                      }),
                                      react_1.default.createElement(Result, { state: state, t: t })
                                  ),
                                  state.mode === 'explore' &&
                                      state.result &&
                                      !state.stale &&
                                      react_1.default.createElement(ExploreLab_jsx_1.default, {
                                          result: state.result,
                                          vi: state.lang === 'vi'
                                      }),
                                  react_1.default.createElement(Steps, {
                                      state: state,
                                      model: model,
                                      t: t
                                  })
                              )
                            : state.page === 'lessons'
                              ? react_1.default.createElement(Learning_jsx_1.Lessons, {
                                    lang: state.lang,
                                    model: model
                                })
                              : state.page === 'home'
                                ? react_1.default.createElement(
                                      'div',
                                      null,
                                      react_1.default.createElement(Overview, {
                                          t: t,
                                          model: model
                                      }),
                                      react_1.default.createElement(Workspace_jsx_1.TopicCards, {
                                          model: model,
                                          lang: state.lang
                                      })
                                  )
                                : catalog_js_1.groups.some((g) => g[0] === state.page)
                                  ? react_1.default.createElement(Workspace_jsx_1.default, {
                                        key: `${state.page}:${state.requestedOperation || ''}`,
                                        initialOperation: state.requestedOperation,
                                        page: state.page,
                                        lang: state.lang,
                                        mode: state.mode,
                                        t: t
                                    })
                                  : react_1.default.createElement(
                                        'section',
                                        { className: 'panel about' },
                                        react_1.default.createElement('h1', null, t.about),
                                        react_1.default.createElement('p', null, t.aboutText),
                                        react_1.default.createElement(
                                            'p',
                                            null,
                                            'Created by: Minh Nhat Nguyen',
                                            react_1.default.createElement('br', null),
                                            'Instructor: Luke Rawlings'
                                        ),
                                        react_1.default.createElement('h2', null, t.roadmap),
                                        react_1.default.createElement('p', null, t.roadmapText)
                                    ),
                        react_1.default.createElement(
                            'footer',
                            null,
                            react_1.default.createElement(
                                'div',
                                null,
                                t.brand,
                                ' \u00B7 ',
                                t.preview,
                                ' \u00B7 ',
                                t.exact
                            ),
                            react_1.default.createElement(
                                'div',
                                null,
                                'Created by: Minh Nhat Nguyen'
                            ),
                            react_1.default.createElement('div', null, 'Instructor: Luke Rawlings')
                        )
                    )
                )
            );
        }
    };
    modules['preview/offline.jsx'] = function (require, module, exports) {
        'use strict';
        var __importDefault =
            (this && this.__importDefault) ||
            function (mod) {
                return mod && mod.__esModule ? mod : { default: mod };
            };
        Object.defineProperty(exports, '__esModule', { value: true });
        const react_1 = __importDefault(require('react'));
        const react_dom_1 = __importDefault(require('react-dom'));
        const App_jsx_1 = __importDefault(require('../frontend/src/App.jsx'));
        const model_js_1 = require('../frontend/src/model.js');
        // Compatibility entry for the local-only offline demo. Production uses React hooks in main.jsx.
        const model = (0, model_js_1.createModel)();
        class Preview extends react_1.default.Component {
            constructor(props) {
                super(props);
                this.state = model.get();
            }
            componentDidMount() {
                document.documentElement.lang = model.get().lang;
                this.unsubscribe = model.subscribe((state) => this.setState(state));
                model.run();
            }
            componentWillUnmount() {
                this.unsubscribe();
            }
            render() {
                return react_1.default.createElement(App_jsx_1.default, {
                    state: this.state,
                    model: model
                });
            }
        }
        react_dom_1.default.render(
            react_1.default.createElement(Preview, null),
            document.getElementById('root')
        );
    };
    function load(id) {
        if (id === 'react') return window.React;
        if (id === 'react-dom') return window.ReactDOM;
        if (cache[id]) return cache[id].exports;
        if (!modules[id]) throw Error('Unknown module: ' + id);
        const module = (cache[id] = { exports: {} });
        const localRequire = (request) => {
            if (!request.startsWith('.')) return load(request);
            const parts = id.split('/').slice(0, -1);
            request.split('/').forEach((part) => {
                if (part === '..') parts.pop();
                else if (part !== '.') parts.push(part);
            });
            return load(parts.join('/'));
        };
        modules[id](localRequire, module, module.exports);
        return module.exports;
    }
    load('preview/offline.jsx');
})();
