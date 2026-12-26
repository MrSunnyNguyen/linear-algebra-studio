import React from 'react';
import { tr } from './math.js';
import './v5.css';

import VectorSymbol, { VectorText } from '../../components/VectorSymbol.jsx';

export default function ConceptMap({ model, lang }) {
    const vi = lang === 'vi';
    const node = (en, vn, descEn, descVn, page, operation) => (
        <button
            className="v5-concept-node"
            onClick={() => {
                model.prefer('mode', 'explore');
                model.navigate(page, operation);
            }}
        >
            <strong className="v5-concept-title">
                <VectorText value={tr(vi, en, vn)} />
            </strong>

            <span className="v5-concept-description">
                <VectorText value={tr(vi, descEn, descVn)} />
            </span>
        </button>
    );

    return (
        <section className="panel v5-concept-map">
            <span className="section-kicker">
                {tr(vi, 'THE BIG PICTURE', 'BỨC TRANH TỔNG THỂ')}
            </span>
            <h2>{tr(vi, 'One equation, two perspectives', 'Một phương trình, hai góc nhìn')}</h2>
            <p>
                {tr(
                    vi,
                    'Inspired by the introductory linear algebra diagrams discussed with instructor Luke Rawlings. Choose a concept to explore.',
                    'Lấy cảm hứng từ sơ đồ đại số tuyến tính được trao đổi với giảng viên Luke Rawlings. Chọn một khái niệm để khám phá.'
                )}
            </p>
            <div className="v5-central">
                <span>A</span>
                <VectorSymbol>x</VectorSymbol>
                <span>=</span>
                <VectorSymbol>b</VectorSymbol>
                <small>A : ℝⁿ → ℝᵐ</small>
            </div>
            <div className="v5-down">↙ &nbsp;&nbsp;&nbsp; ↘</div>
            <div className="v5-two">
                <div>
                    <h3>{tr(vi, 'Algebraic perspective', 'Góc nhìn đại số')}</h3>
                    {node(
                        'Row reduction',
                        'Khử hàng ma trận',
                        'Pivots, rank and free variables',
                        'Pivot, hạng và biến tự do',
                        'reduction'
                    )}
                    {node(
                        'Solve A@v(x) = @v(b)',
                        'Giải A@v(x) = @v(b)',
                        'Consistency and solution sets',
                        'Tính tương thích và tập nghiệm',
                        'systems',
                        'solve'
                    )}
                </div>
                <div>
                    <h3>{tr(vi, 'Geometric perspective', 'Góc nhìn hình học')}</h3>
                    {node(
                        'Linear transformations',
                        'Ánh xạ tuyến tính (Ánh xạ tuyến tính)',
                        'Input space → output space',
                        'Không gian nguồn → không gian đích',
                        'transforms',
                        'transform'
                    )}
                    {node(
                        'Four fundamental subspaces',
                        'Bốn không gian con',
                        'Row, null, column and left null spaces',
                        'Hàng, nghiệm, cột và nghiệm trái',
                        'spaces',
                        'spaces'
                    )}
                </div>
            </div>
            <div className="v5-down">↓</div>
            <h3 className="v5-centered">
                {tr(vi, 'What does the rank tell us?', 'Hạng cho ta biết điều gì?')}
            </h3>
            <div className="v5-two">
                <div>
                    <h4>{tr(vi, 'Square and full rank', 'Vuông và đầy đủ hạng')}</h4>
                    {node(
                        'Determinant',
                        'Định thức',
                        'Area, volume and orientation',
                        'Diện tích, thể tích và hướng',
                        'matrices',
                        'determinant'
                    )}
                    {node(
                        'Inverse',
                        'Nghịch đảo',
                        'Undo the transformation',
                        'Đảo ngược phép biến đổi',
                        'matrices',
                        'inverse'
                    )}
                </div>
                <div>
                    <h4>{tr(vi, 'Rectangular or rank deficient', 'Chữ nhật hoặc thiếu hạng')}</h4>
                    {node(
                        'CR factorization',
                        'Phân tích CR',
                        'Independent columns and coefficients',
                        'Cột độc lập và hệ số',
                        'matrices',
                        'cr'
                    )}
                    {node(
                        'Least squares',
                        'Bình phương tối thiểu',
                        'Closest attainable output if @v(b) ∉ Col(A)',
                        'Đầu ra gần nhất nếu @v(b) ∉ Col(A)',
                        'systems',
                        'least-squares'
                    )}
                </div>
            </div>
            <div className="v5-down">↓</div>
            {node(
                'Eigenvalues and eigenvectors',
                'Trị riêng và vector riêng',
                'For square matrices, find invariant directions',
                'Với ma trận vuông, tìm các hướng bất biến',
                'eigen',
                'eigen'
            )}
            <p className="muted small">
                {tr(
                    vi,
                    'All four subspaces are defined for every matrix. Eigenanalysis is not restricted to invertible matrices.',
                    'Bốn không gian con được định nghĩa cho mọi ma trận. Eigenanalysis không chỉ dành cho ma trận khả nghịch.'
                )}
            </p>
        </section>
    );
}
