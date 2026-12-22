import React from 'react';
import { CURRENT_VERSION } from '../releases.js';

export default function AboutRelease({ lang = 'en', releaseVersion = CURRENT_VERSION }) {
    const vi = lang === 'vi';

    const technologies = ['Java', 'React', 'JavaScript', 'HTML5', 'CSS3', 'SVG', 'REST API'];

    return (
        <section className="panel about-release">
            <span className="section-kicker">{vi ? 'VỀ PHIÊN BẢN NÀY' : 'ABOUT THIS RELEASE'}</span>

            <h2>Linear Algebra Studio</h2>

            <div className="about-release-version">
                <span className="release-badge">v{releaseVersion}</span>

                <span className="muted">
                    {releaseVersion === '0.5.1' ? 'Christmas Edition' : 'Mathematics in Motion'}
                    {' · '}
                    {vi ? 'Tháng 12, 2026' : 'December 2026'}
                </span>
            </div>

            <p className="about-release-intro">
                {vi
                    ? 'Linear Algebra Studio là một dự án giáo dục độc lập, được xây dựng nhằm kết nối toán học trừu tượng, khoa học máy tính và phương pháp học tập tương tác. Dự án giúp sinh viên không chỉ tìm ra đáp án mà còn hiểu được bản chất toán học thông qua các phép tính chính xác, lời giải từng bước và hình ảnh trực quan.'
                    : 'Linear Algebra Studio is an independent educational project designed to bridge the gap between abstract mathematics, computer science, and interactive learning. It helps students go beyond finding answers by exploring the mathematics behind them through exact calculations, step-by-step explanations, and interactive visualizations.'}
            </p>

            {/* Creator */}

            <div className="about-release-section">
                <span className="section-kicker">
                    {vi ? 'NGƯỜI SÁNG LẬP VÀ PHÁT TRIỂN' : 'CREATOR & DEVELOPER'}
                </span>

                <div className="about-release-author">
                    <div className="about-release-avatar">MN</div>

                    <div>
                        <h3>Minh Nhat Nguyen</h3>

                        <p>(Sunny Nguyen)</p>

                        <p className="muted">
                            {vi ? 'Sinh viên Bellevue College' : 'Bellevue College Student'}
                        </p>

                        <p className="muted">Washington, United States</p>
                    </div>
                </div>

                <p>
                    {vi
                        ? 'Dự án bắt đầu từ quá trình học đại số tuyến tính và mong muốn giúp những khái niệm toán học trừu tượng trở nên dễ hiểu hơn đối với sinh viên.'
                        : 'The project originated from studying linear algebra and a desire to make abstract mathematical concepts more intuitive and accessible to fellow students.'}
                </p>
            </div>

            {/* Academic acknowledgment */}

            <div className="about-release-section">
                <span className="section-kicker">
                    {vi ? 'GHI NHẬN HỌC THUẬT' : 'ACADEMIC ACKNOWLEDGMENT'}
                </span>

                <h3>Luke Rawlings</h3>

                <p className="muted">
                    {vi
                        ? 'Giảng viên Đại số tuyến tính — Bellevue College'
                        : 'Linear Algebra Instructor — Bellevue College'}
                </p>

                <p>
                    {vi
                        ? 'Xin gửi lời cảm ơn đến thầy Luke Rawlings vì những kiến thức, phản hồi và các cuộc thảo luận học thuật đã góp phần định hướng sự phát triển của dự án.'
                        : 'Special thanks to Luke Rawlings for the mathematical instruction, feedback, and academic discussions that helped shape the direction of this project.'}
                </p>
            </div>

            {/* Technologies */}

            <div className="about-release-section">
                <span className="section-kicker">{vi ? 'CÔNG NGHỆ SỬ DỤNG' : 'BUILT WITH'}</span>

                <div className="about-release-technologies">
                    {technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                    ))}
                </div>

                <p>
                    {vi
                        ? 'Bộ máy tính toán Java sử dụng số hữu tỉ chính xác, kết hợp với giao diện React và hệ thống trực quan hóa tương tác.'
                        : 'Powered by a Java mathematical engine with exact rational arithmetic, a React-based interface, and interactive mathematical visualizations.'}
                </p>
            </div>

            {/* Philosophy */}

            <div className="about-release-section">
                <span className="section-kicker">
                    {vi ? 'TRIẾT LÝ PHÁT TRIỂN' : 'PROJECT PHILOSOPHY'}
                </span>

                <blockquote className="about-release-quote">
                    {vi
                        ? 'Đáp án của một bài toán không bao giờ là đủ trước khi ta hiểu được bản chất toán học đằng sau nó.'
                        : 'The answer to a math problem is never enough before being figured out by its underlying mathematical fundamentals.'}
                </blockquote>
            </div>

            {/* Copyright */}

            <div className="about-release-section">
                <span className="section-kicker">
                    {vi ? 'BẢN QUYỀN VÀ THÔNG TIN DỰ ÁN' : 'COPYRIGHT & PROJECT INFORMATION'}
                </span>

                <p className="about-release-copyright">
                    {'\u00A9'} 2026 Minh Nhat Nguyen (Sunny Nguyen).
                </p>

                <p>
                    {vi
                        ? 'Linear Algebra Studio là một dự án giáo dục được phát triển độc lập và không phải sản phẩm chính thức của Bellevue College.'
                        : 'Linear Algebra Studio is an independent educational project and is not an official product of Bellevue College.'}
                </p>

                <p>
                    {vi
                        ? 'Hiện tại dự án đang trong quá trình phát triển, thử nghiệm, lắng nghe các góp ý và điều chỉnh. Dự án tạm thời chưa được sử dụng với bất kì mục đích thương mại nào.'
                        : 'This website is currently in the process of development, testing, gathering feedbacks and making adjustments. It is temporary not being used for any commercial purposes.'}
                </p>

                {/* // button lead to my github project

                <a
                    className="about-release-github"
                    href="https://github.com/MrSunnyNguyen/linear-algebra-studio"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {vi
                        ? 'Xem mã nguồn trên GitHub'
                        : 'View source code on GitHub'}
                    {' \u2197'}
                </a>

                */}
            </div>

            {/*
            <div className="about-release-signature">
                {vi
                    ? 'Được xây dựng bởi một sinh viên, dành cho các sinh viên.'
                    : 'Built by a student, for students.'}
            </div>

            */}
        </section>
    );
}
