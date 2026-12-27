// This file is for translating between two languages
// internationalization

export const translations = {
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

        hero: "Matrices aren't as scary as they look.",

        heroText: `Have you ever worked through a linear algebra problem and still wondered what all those numbers and matrices actually meant?
        With finals just around the corner, why not make linear algebra a little less intimidating and a lot more interesting? Linear Algebra Studio lets you work through problems at your own pace, follow the math step by step, and see abstract concepts come to life.
        Whether you're learning something new or preparing for your next exam, let's go beyond the numbers and discover the ideas behind the math!`,

        storyKicker: 'The story behind the project',

        storyTitle: 'What Inspired Me To Built Linear Algebra Studio?',

        storyParagraphs: [
            'When I first started studying Linear Algebra, especially not by my familiar first language, I often felt overwhelmed and somewhat lost amidst the abstract concepts and calculations that the subject entails.',

            'There were times in class when I knew how to perform matrix operations but genuinely had no idea what those numbers actually meant and look like if we can visualize them. I wondered if I could see those transformations rather than just work through them on paper.',

            'I remember that my professor had ever recommended watching 3Blue1Brown Youtube channel for visualizations, Gilbert Strang professor from MIT for more Linear Algebra lectures, Desmos for also visualizations and interactions, etc.',

            'To be honest, all of the resources were really fabulous and meaningful, but perhaps, they are missing something.',

            'Days after days, when I had been exploring, researching, and pondering from a number of document resources, I realized that they need connection, intersection, and unification. Despite the fact that they are really amazing and helpful, continuosly finding and research that many documents makes students feel inconvient, time-consuming for study work. Sometimes, each author has different representative styles, leading lack of consistency, which probably leads to some students feel uneasy and confusing.',

            "From that, I asked myself, why don't I unify them together to create a general library helping students study, research and reference documents more easily.",

            'After a few days thinking quite much, I came up with an idea of developing a Linear Algebra Studio for everybody having passion and enthusiasm of math-based, graphic and computer-science-based subjects.',

            'Initially, I was trying to program linear algebra library in Java, and I eventually showed the project to my Math Professor and listened advises from him. Afterwards, I developed it into an interactive learning website for myself and other students facing the same challenges.',

            'This comprehensive website literally connect resources and create a substantial number of fully new learning experience to help students comprehend more easier.',

            'With this Linear Algebra Studio project, hopefully it helps you understand more of the study material, feel more confident heading into exams, and find some joy in learning mathematics.'
        ],

        storyQuote: [
            'Math becomes a lot more interesting when we understand the ideas behind the formulas.'

            //'If we know each set of knowledge, there are just called knowledge. If we can connect these knowledge together, they are our intelligence.'
        ],

        creatorRole: 'Student & Developer',

        openLab: 'Open row reduction lab',
        compute: 'Compute',
        computeText: 'Work with exact fractions using the Java mathematical engine.',
        explain: 'Explain',
        explainText: 'Follow elementary row operations at your own pace.',
        visualize: 'Visualize',
        visualizeText: 'Inspect the pivot and changed rows with an interactive matrix map.',
        available: 'AVAILABLE NOW',
        roadmap: 'In development',
        roadmapText: 'More structured solution steps and geometric visualizations are planned.',
        aboutText:
            'This preview connects an interactive React interface to the original Java library. REF and RREF share one elimination engine. The extended calculator workspaces call the same Java library.',
        preview: 'PREVIEW 0.5',
        preferences: 'Your preferences are saved in this browser.',
        stale: 'Inputs changed. Calculate again to update the result.',
        lesson: 'KEY CONCEPT',
        lessonText:
            'Elementary row operations preserve row equivalence. Rank counts pivot columns; nullity counts free variables.',

        /// Catalog updating
        changelog: "What's New",
        changelogKicker: 'Development history',
        changelogTitle: "My website's journey so far",
        changelogIntro:
            'From a small Java library to an interactive learning platform. Every release is another step forward.',
        latestRelease: 'Latest release',
        upcomingRelease: "What's next",
        plannedRelease: 'Planned',

        // "What's new" information
        startLearning: 'Start learning',
        viewRelease: "What's new in",
        topicsTitle: 'What would you like to study today?',
        topicsIntro: 'Pick a topic, try a problem, and explore the ideas behind the calculations.',
        modesTitle: 'Two ways to learn, one goal',
        studyDescription:
            'Work through problems at your own pace and understand the reasoning behind each step.',
        exploreDescription:
            'Discover mathematical concepts through interactive visualizations and experiments.'
    },

    vi: {
        brand: 'Linear Algebra Studio',
        tagline: 'Không gian học toán tương tác',
        workspace: 'KHÔNG GIAN HỌC TẬP',
        home: 'Tổng quan',
        reduction: 'Khử hàng ma trận',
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
        invalid: 'Nhập số hợp lệ có tối đa 24 chữ số, mẫu khác 0. Không dùng ký hiệu số mũ.',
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
        initialWhy: 'Bắt đầu từ ma trận gốc. Các phép biến đổi hàng sơ cấp bảo toàn tập nghiệm.',
        swapWhy: 'Đổi hàng để đưa phần tử khác 0 vào vị trí trụ.',
        scaleWhy: 'Nhân hàng trụ với một hệ số khác 0 để phần tử trụ bằng 1.',
        replaceWhy: 'Cộng một bội của hàng trụ vào hàng khác để khử phần tử tương ứng.',
        final: 'Hoàn thành phép khử',
        refFinal: 'Mỗi trụ nằm bên phải trụ trước đó và các phần tử bên dưới trụ đều bằng 0.',
        rrefFinal: 'Mỗi phần tử trụ bằng 1 và là phần tử khác 0 duy nhất trong cột của nó.',
        pivot: 'Phần tử trụ',
        changed: 'Hàng thay đổi',
        visual: 'Bản đồ ma trận',
        visualHint:
            'Màu sắc đánh dấu trụ hiện tại và hàng thay đổi. Dùng nút chuyển bước để khám phá.',
        network: 'Không thể tính toán. Kiểm tra Java server rồi thử lại.',

        hero: 'Ma trận thật ra không đáng sợ như bạn nghĩ đâu.',

        heroText: `Bạn đã bao giờ cố gắng giải một bài toán đại số tuyến tính nhưng vẫn chưa thực sự hiểu mình đang làm gì chưa?
        Linear Algebra Studio chính là vị cứu tinh đặc biệt của bạn trước những bài kiểm tra đó! ^^ Website này sẽ giúp bạn tự tay giải bài, theo dõi từng bước tính toán và nhìn tận mắt những biến đổi mà trước đây bạn chỉ thấy qua các công thức. Dù bạn đang học bài mới hay ôn tập cho kỳ thi cuối kỳ, hãy khám phá những điều thú vị ẩn sau ma trận, vector và các ánh xạ tuyến tính nhé!`,

        storyKicker: 'Câu chuyện đằng sau dự án',

        storyTitle: 'Điều gì đã truyền cảm hứng cho tôi xây dựng Linear Algebra Studio vậy?',

        storyParagraphs: [
            'Khi mới học đại số tuyến tính, đặc biệt là không phải là bằng ngôn ngữ thứ nhất quen thuộc của tôi, tôi từng đôi khi cảm thấy choáng ngợp, có phần hơi mông lung trước những phép tính và khái niệm trừu tượng của môn học này.',

            'Có những buổi học tôi biết cách biến đổi ma trận, nhưng lại chẳng hình dung được những con số ấy thực sự có ý nghĩa gì. Tôi tự hỏi liệu mình có thể nhìn thấy những biến đổi đó thay vì chỉ tính toán trên giấy hay không.',

            'Tôi nhớ rằng giảng viên của tôi có từng gợi ý nên xem thêm các kênh YouTube như là 3Blue1Brown để có các hình ảnh minh họa, theo dõi các bài giảng về Đại số tuyến tính của giáo sư Gilbert Strang từ MIT, sử dụng Desmos để có thể hình dung một số phép biến đổi ma trận thông qua việc tương tác các hình ảnh minh họa, v.v',

            'Thật lòng mà nói, những nguồn tài liệu đó đều thực sự tuyệt vời và đầy ý nghĩa đối với tôi, nhưng có lẽ tôi cảm giác chúng còn thiếu những thứ gì đó.',

            'Sau vài ngày tôi nghiên cứu, khám phá, suy ngẫm từ những nguồn tài liệu, tôi nhận ra chúng thiếu đi sự kết nối, sự giao thoa và sự gắn kết. Chúng rất hay và ý nghĩa, nhưng người học cần phải liên tục tìm và tham khảo nhiều nguồn tài liệu như vậy sẽ khá bất tiện và có phần tốn thời gian cho việc học. Đôi lúc những cách trình bày của từng tác giả có phần khác nhau, dẫn đến việc thiếu sự đồng nhất sẽ có thể làm cho người đọc sẽ cảm thấy băn khoăn, rối rắm.',

            'Từ đó, tôi tự đặt ra câu hỏi rằng, tại sao mình không thống nhất kết hợp chúng lại với nhau thành một thư viện chung để người học có thể học tập và tham khảo dễ dàng hơn nhỉ?',

            'Sau vài ngày suy nghĩ khá nhiều thì tôi chợt nảy ra ý tưởng đó là xây dựng một thư viện học tập môn đại số tuyến tính dành cho tất cả mọi người có niềm đam mê và hứng thú liên quan với toán, đồ họa, và tin học.',

            'Ban đầu, tôi tự code thử bằng ngôn ngữ Java, đưa cho thầy của tôi xem, nhờ thầy cố vấn. Sau đó tôi dần dần phát triển nó thành một website học tập tương tác để giúp bản thân và những bạn sinh viên cũng đang gặp khó khăn như mình.',

            'Website này đã thực sự kết nối nhiều nguồn học tập khác nhau và tạo ra rất nhiều trải nghiệm học tập dầy mới mẻ để giúp người học hiểu kiến thức dễ dàng hơn.',

            'Với dự án Linear Algebra Studio này, tôi hi vọng có thể giúp bạn hiểu bài hơn, tự tin hơn trước mỗi kỳ thi và tìm thấy niềm vui khi học toán.'
        ],

        storyQuote: [
            'Toán học thú vị hơn nhiều khi chúng ta hiểu được ý nghĩa đằng sau những công thức.'
        ],
        creatorRole: 'Sinh viên & Người phát triển dự án',

        openLab: 'Mở phòng thí nghiệm khử hàng ma trận',
        compute: 'Tính toán',
        computeText: 'Làm việc với phân số chính xác bằng thư viện toán Java.',
        explain: 'Giải thích',
        explainText: 'Theo dõi các phép biến đổi hàng theo tốc độ của bạn.',
        visualize: 'Trực quan hóa',
        visualizeText: 'Quan sát trụ và hàng thay đổi trên bản đồ ma trận tương tác.',
        available: 'ĐÃ CÓ THỂ SỬ DỤNG',
        roadmap: 'Đang phát triển',
        roadmapText: 'Sẽ bổ sung các bước giải có cấu trúc và đồ họa hình học chi tiết hơn.',
        aboutText:
            'Bản thử nghiệm kết nối giao diện React tương tác với thư viện Java gốc. REF và RREF dùng chung một thuật toán khử hàng ma trận (Gauss-Jordan elimination). Các công cụ mở rộng gọi cùng thư viện Java.',
        preview: 'THỬ NGHIỆM 0.5',
        preferences: 'Tùy chọn được lưu trong trình duyệt này.',
        stale: 'Dữ liệu đã thay đổi. Hãy tính lại để cập nhật kết quả.',
        lesson: 'KIẾN THỨC TRỌNG TÂM',
        lessonText:
            'Các phép biến đổi hàng sơ cấp bảo toàn tính tương đương hàng. Hạng là số cột trụ; nullity là số biến tự do.',

        /// Catalog updating
        changelog: 'Có gì mới vậy?',
        changelogKicker: 'Lịch sử phát triển',
        changelogTitle: 'Hành trình phát triển',
        changelogIntro:
            'Từ một thư viện Java nhỏ đến một không gian học toán tương tác. Mỗi phiên bản là một bước tiến mới.',
        latestRelease: 'Phiên bản mới nhất',
        upcomingRelease: 'Chặng đường tiếp theo',
        plannedRelease: 'Đang lên kế hoạch',

        /// What's new information
        startLearning: 'Bắt đầu học ngay',
        viewRelease: 'Có gì mới trong phiên bản',
        topicsTitle: 'Hôm nay bạn muốn học gì?',
        topicsIntro:
            'Hãy chọn một chủ đề, thử sức với một bài toán và khám phá ý nghĩa đằng sau những phép tính.',
        modesTitle: 'Hai cách học, cùng một mục tiêu',
        studyDescription:
            'Tự tay giải bài theo tốc độ của riêng bạn và tìm hiểu lý do đằng sau từng bước tính toán.',
        exploreDescription:
            'Khám phá các khái niệm toán học thông qua hình ảnh trực quan và những ví dụ tương tác.'
    }
};
