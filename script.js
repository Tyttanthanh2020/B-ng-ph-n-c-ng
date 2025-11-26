// Dữ liệu cố định theo yêu cầu từ tài liệu TỔ CHỨC TRẠM Y TẾ XÃ TÂN THANH.pdf

const ASSIGNMENT_DATA = [
    {
        id: 'group1',
        name: 'NHÓM PHÒNG BỆNH & Y TẾ CÔNG CỘNG',
        leader: 'Y sĩ Phạm Minh Đức',
        members: [
            'Y sĩ Hà Thị Thúy Hằng',
            'Y sĩ Vũ Thị Thu Hiền'
        ],
        tasks: [
            { id: 1, desc: 'Giám sát - phòng chống dịch bệnh truyền nhiễm', expected: 'Báo cáo dịch tễ 24h/7, xử lý ổ dịch kịp thời.' },
            { id: 2, desc: 'Giám sát tình hình dịch tễ & yếu tố nguy cơ', expected: 'Cập nhật phần mềm dịch tễ, quản lý chỉ số nguy cơ.' },
            { id: 3, desc: 'Quản lý bệnh không lây nhiễm (THA, ĐTĐ, Tâm thần)', expected: 'Quản lý hồ sơ bệnh nhân, theo dõi điều trị ngoại trú.' },
            { id: 4, desc: 'Dinh dưỡng cộng đồng', expected: 'Tư vấn dinh dưỡng, triển khai chương trình dinh dưỡng (VD: Vitamin A).' },
            { id: 5, desc: 'Vệ sinh môi trường - nước sạch', expected: 'Kiểm tra, giám sát chất lượng nước sạch cộng đồng.' },
            { id: 6, desc: 'Vệ sinh lao động - tai nạn thương tích', expected: 'Giám sát, báo cáo tai nạn thương tích, hướng dẫn phòng ngừa.' },
            { id: 7, desc: 'Chương trình HIV/AIDS (Phối hợp tăng cường - Y sĩ Vũ Thị Thu Hiền)', expected: 'Quản lý, điều trị dự phòng, can thiệp cộng đồng.' },
            { id: 8, desc: 'Chương trình Cai nghiện & điều trị thay thế (Phối hợp tăng cường - Y sĩ Vũ Thị Thu Hiền)', expected: 'Quản lý điều trị nghiện chất, điều trị thay thế.' }
        ]
    },
    {
        id: 'group2',
        name: 'NHÓM KHÁM CHỮA BỆNH & Y HỌC GIA ĐÌNH',
        leader: 'BS. Trần Ngọc Thạch',
        members: [
            'Y sĩ La Thị Hương'
        ],
        tasks: [
            { id: 9, desc: 'Khám chữa bệnh BHYT & không BHYT', expected: 'Đảm bảo quy trình KCB, cập nhật phần mềm KCB.' },
            { id: 10, desc: 'Sơ cứu - cấp cứu ban đầu', expected: 'Thực hiện cấp cứu, xử trí tai nạn khẩn cấp kịp thời.' },
            { id: 11, desc: 'Điều trị ngoại trú bệnh mạn', expected: 'Cấp phát thuốc, theo dõi bệnh nhân mạn tính (THA/ĐTĐ/Tâm thần).' },
            { id: 12, desc: 'Y học cổ truyền - kết hợp YHCT', expected: 'Khám, điều trị và tư vấn YHCT tại trạm.' },
            { id: 13, desc: 'Phục hồi chức năng cộng đồng', expected: 'Hướng dẫn, triển khai PHCN dựa vào cộng đồng.' },
            { id: 14, desc: 'Khám sàng lọc - khám sức khỏe - Khám nghĩa vụ quân sự', expected: 'Hoàn thành hồ sơ, đảm bảo chất lượng khám.' },
            { id: 15, desc: 'Quản lý bệnh nhân nguy cơ cao', expected: 'Theo dõi, chuyển tuyến kịp thời cho bệnh nhân nặng.' }
        ]
    },
    {
        id: 'group3',
        name: 'NHÓM DÂN SỐ - SỨC KHỎE SINH SẢN - TRẺ EM',
        leader: 'Điều dưỡng Nguyễn Thị Ngân',
        members: [
            'Hộ sinh Thạch Thị Thư'
        ],
        tasks: [
            { id: 16, desc: 'Dân số - biến động dân cư', expected: 'Cập nhật số liệu dân số, biến động dân cư.' },
            { id: 17, desc: 'SKSS & kế hoạch hóa gia đình', expected: 'Tư vấn, cung cấp dịch vụ KHHGĐ.' },
            { id: 18, desc: 'Theo dõi trẻ <5 tuổi', expected: 'Khám định kỳ, theo dõi phát triển, tiêm chủng.' },
            { id: 19, desc: 'Chăm sóc phụ nữ có thai - sau sinh', expected: 'Quản lý thai, CSSK bà mẹ, sau sinh.' },
            { id: 20, desc: 'Sàng lọc trước sinh - sơ sinh', expected: 'Tư vấn, thực hiện các kỹ thuật sàng lọc.' },
            { id: 21, desc: 'Chăm sóc trẻ em & người cao tuổi', expected: 'Triển khai chương trình chăm sóc sức khỏe người cao tuổi.' },
            { id: 22, desc: 'Tư vấn vị thành niên - hôn nhân', expected: 'Tổ chức các buổi truyền thông, tư vấn.' }
        ]
    },
    {
        id: 'group4',
        name: 'NHÓM AN TOÀN THỰC PHẨM - MÔI TRƯỜNG - VỆ SINH LAO ĐỘNG',
        leader: 'Y sĩ Lưu Thị Thanh Hương',
        members: [
            'Y sĩ Hoàng Thị Duyên'
        ],
        tasks: [
            { id: 23, desc: 'Giám sát & kiểm tra ATTP', expected: 'Lập kế hoạch, thực hiện kiểm tra định kỳ/đột xuất cơ sở thực phẩm.' },
            { id: 24, desc: 'Kiểm tra cơ sở thực phẩm - chợ - bếp ăn', expected: 'Đảm bảo ATTP tại các điểm chế biến, kinh doanh.' },
            { id: 25, desc: 'Giám sát nước sạch - rác thải - vệ sinh hộ gia đình', expected: 'Đánh giá, hướng dẫn vệ sinh môi trường.' },
            { id: 26, desc: 'Vệ sinh trường học', expected: 'Giám sát y tế học đường, vệ sinh môi trường trường học.' },
            { id: 27, desc: 'Phòng chống bệnh truyền qua thực phẩm', expected: 'Triển khai hoạt động truyền thông, phòng ngừa.' },
            { id: 28, desc: 'Điều tra - xử lý ngộ độc thực phẩm', expected: 'Phối hợp điều tra, xử lý nhanh khi có ngộ độc.' },
            { id: 29, desc: 'Vệ sinh lao động - bệnh nghề nghiệp', expected: 'Giám sát, báo cáo yếu tố nguy cơ lao động.' }
        ]
    },
    {
        id: 'group5',
        name: 'NHÓM DƯỢC - VẬT TƯ Y TẾ - BÁO CÁO - CHUYỂN ĐỔI SỐ',
        leader: 'Điều dưỡng Diệp Thị Tuyến',
        members: [
            'Y sĩ Đàm Thị Tuyên'
        ],
        tasks: [
            { id: 30, desc: 'Quản lý thuốc BHYT - thuốc chương trình', expected: 'Đảm bảo đủ thuốc, không hết hạn, đúng quy định.' },
            { id: 31, desc: 'Quản lý vắc xin - dây chuyền lạnh', expected: 'Ghi chép nhiệt độ, bảo quản vắc xin đúng quy trình.' },
            { id: 32, desc: 'Quản lý vật tư - trang thiết bị', expected: 'Kiểm kê, bảo trì, đề xuất mua sắm vật tư.' },
            { id: 33, desc: 'Cấp phát thuốc an toàn - hợp lý', expected: 'Thực hiện 5 đúng, tư vấn sử dụng thuốc.' },
            { id: 34, desc: 'Cập nhật hồ sơ sức khỏe điện tử', expected: 'Nhập liệu đầy đủ, chính xác hồ sơ sức khỏe toàn dân.' },
            { id: 35, desc: 'Quản lý phần mềm KCB, Zalo OA, CĐS', expected: 'Đảm bảo hệ thống CĐS hoạt động thông suốt.' },
            { id: 36, desc: 'Tổng hợp báo cáo toàn trạm', expected: 'Hoàn thành báo cáo thống kê - giám sát y tế đúng hạn.' },
            { id: 37, desc: 'Kiểm kê kho - dự trù thuốc - vật tư', expected: 'Đảm bảo số liệu tồn kho chính xác, dự trù sát thực tế.' }
        ]
    }
];

// --- LOGIC PHÂN CÔNG TỰ ĐỘNG ---

document.addEventListener('DOMContentLoaded', () => {
    // 1. Tự động điền ngày hiện tại và tạo checkboxes
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('assignment-date').value = today;

    const groupSelectionDiv = document.getElementById('group-selection');
    ASSIGNMENT_DATA.forEach(group => {
        const div = document.createElement('div');
        div.className = 'checkbox-item';
        div.innerHTML = `
            <input type="checkbox" id="${group.id}" name="group" value="${group.id}" checked>
            <label for="${group.id}">
                <span style="font-weight: bold;">${group.leader.split(' ').slice(-1)}</span>
                - ${group.name}
            </label>
        `;
        groupSelectionDiv.appendChild(div);
    });

    document.getElementById('generate-btn').addEventListener('click', generateAssignmentTable);
});

function generateAssignmentTable() {
    const selectedDate = document.getElementById('assignment-date').value;
    const dateObject = new Date(selectedDate);
    const formattedDate = dateObject.toLocaleDateString('vi-VN', {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric'
    });
    
    // Lấy danh sách nhóm đã chọn
    const selectedGroups = Array.from(document.querySelectorAll('input[name="group"]:checked')).map(cb => cb.value);

    if (selectedGroups.length === 0) {
        alert('Vui lòng chọn ít nhất một nhóm để phân công.');
        return;
    }

    // Ẩn/hiện khu vực kết quả
    const outputDiv = document.getElementById('assignment-output');
    outputDiv.style.display = 'block';
    document.getElementById('display-date').textContent = formattedDate;

    const tableBody = document.getElementById('assignment-table').querySelector('tbody');
    tableBody.innerHTML = ''; // Xóa nội dung cũ

    let assignmentList = [];

    // --- BỔ SUNG NHIỆM VỤ CỦA BS. VŨ ĐÌNH KỶ (TRƯỞNG TRẠM) ---
    // Dựa trên tài liệu PDF, Trưởng trạm có các nhiệm vụ quản lý chung, hành chính và đối ngoại.
    const LEADER_NAME = 'BS. Vũ Đình Kỷ (Trưởng Trạm)';
    
    // Nhiệm vụ 1: Quản lý, điều hành chung & Quản lý Nhà nước
    assignmentList.push({
        name: LEADER_NAME,
        task: 'Quản lý, điều hành chung toàn bộ hoạt động chuyên môn, hành chính và các chương trình mục tiêu quốc gia. **Phụ trách chính quyền và điều hành toàn bộ hệ thống.** (Bao gồm Tổ chức - Nhân sự, Tài chính - Ngân sách, Tài sản - Cơ sở vật chất).',
        expected: 'Đảm bảo hoạt động trạm thông suốt, đúng pháp luật. Chịu trách nhiệm toàn bộ kết quả hoạt động trạm trước Trung tâm Y tế khu vực.',
        time: 'Hằng ngày'
    });

    // Nhiệm vụ 2: Công tác đối ngoại và Chỉ đạo
    assignmentList.push({
        name: LEADER_NAME,
        task: 'Là đầu mối làm việc với UBND xã, HĐND, các ban ngành đoàn thể. **Chỉ đạo toàn diện** hoạt động hành chính - chuyên môn - pháp lý của trạm. Phối hợp TTYT, Sở Y tế, Công an, Quân sự xã trong các nhiệm vụ liên ngành.',
        expected: 'Phối hợp liên ngành hiệu quả. Kỷ luật, kỷ cương và công tác pháp lý trạm được duy trì.',
        time: 'Hằng ngày'
    });

    // Nhiệm vụ 3: Báo cáo & Tổng hợp
    assignmentList.push({
        name: LEADER_NAME,
        task: 'Chủ trì giao ban, tổng hợp và báo cáo chính quyền cấp trên. Phụ trách trực tiếp điểm trạm Tân Thanh.',
        expected: 'Báo cáo chính xác, kịp thời theo đúng thời gian quy định.',
        time: 'Theo lịch'
    });
    // --- KẾT THÚC NHIỆM VỤ CỦA BS. VŨ ĐÌNH KỶ ---


    selectedGroups.forEach(groupId => {
        const group = ASSIGNMENT_DATA.find(g => g.id === groupId);
        if (!group) return;

        // Gán Trưởng nhóm = người chịu trách nhiệm chính của nhóm
        assignmentList.push({
            name: group.leader,
            task: `**Chịu trách nhiệm chính của nhóm:** Điều hành, giám sát toàn bộ hoạt động của ${group.name.toLowerCase()}.`,
            expected: `Đảm bảo các nhiệm vụ của nhóm được triển khai đúng tiến độ, chất lượng.`,
            time: 'Hằng ngày'
        });

        // Tự động chia nhiệm vụ trong nhóm cho từng thành viên (Trưởng nhóm + Thành viên)
        const allPersonnel = [group.leader, ...group.members];
        const memberCount = allPersonnel.length;

        // Chia nhiệm vụ đều cho các thành viên
        const tasksToAssign = group.tasks;

        tasksToAssign.forEach((task, index) => {
            // Dùng thuật toán luân phiên (Round-Robin) để chia đều
            const assigneeIndex = index % memberCount;
            const assigneeName = allPersonnel[assigneeIndex];
            
            // Nếu người nhận nhiệm vụ không phải là Trưởng nhóm (đã nhận nhiệm vụ chung ở trên)
            // hoặc là một nhiệm vụ đặc biệt có phân công rõ ràng (VD: Phối hợp tăng cường)
            const isGenericLeaderTask = (assigneeName === group.leader && task.id < 9); // Giả định các nhiệm vụ nhóm 1-5 là chi tiết

            if (task.desc.includes('(Phối hợp tăng cường')) {
                const primaryAssignee = assigneeName.split(' (')[0];
                assignmentList.push({
                    name: primaryAssignee,
                    task: task.desc,
                    expected: task.expected,
                    time: 'Theo lịch'
                });
            } else if (!isGenericLeaderTask) {
                assignmentList.push({
                    name: assigneeName,
                    task: task.desc,
                    expected: task.expected,
                    time: 'Theo lịch'
                });
            }
        });
    });

    // Gom nhiệm vụ nếu có nhiều nhóm được chọn và cả nhiệm vụ của Trưởng Trạm
    const groupedAssignments = assignmentList.reduce((acc, curr) => {
        if (!acc[curr.name]) {
            acc[curr.name] = { tasks: [], expecteds: [], time: 'Theo lịch' };
        }
        
        // Chỉ thêm nhiệm vụ nếu chưa có trong danh sách nhiệm vụ của người đó
        const isDuplicateTask = acc[curr.name].tasks.some(task => task === curr.task);
        if (!isDuplicateTask) {
            acc[curr.name].tasks.push(curr.task);
            acc[curr.name].expecteds.push(curr.expected);
        }

        // Ưu tiên "Hằng ngày" nếu có bất kỳ nhiệm vụ nào là Hằng ngày
        if (curr.time === 'Hằng ngày') {
             acc[curr.name].time = 'Hằng ngày';
        }
        
        return acc;
    }, {});

    // Tạo bảng phân công
    let stt = 1;
    for (const name in groupedAssignments) {
        const assignment = groupedAssignments[name];
        const row = tableBody.insertRow();
        row.innerHTML = `
            <td>${stt++}</td>
            <td style="font-weight: bold;">${name.replace(' (Trưởng Trạm)', '')}</td>
            <td>
                <ul>${assignment.tasks.map(task => `<li>${task}</li>`).join('')}</ul>
            </td>
            <td>
                <ul>${assignment.expecteds.map(expected => `<li>${expected}</li>`).join('')}</ul>
            </td>
            <td style="text-align: center;">${assignment.time}</td>
        `;
    }
}

// --- CHỨC NĂNG XUẤT FILE (Simulated) ---

function exportToWord() {
    alert('Chức năng "Xuất file Word" (DOCX/DOC) được mô phỏng. Hệ thống sẽ sử dụng tính năng In của trình duyệt. Vui lòng chọn "Save as PDF" hoặc "Microsoft Print to PDF" và sau đó chuyển đổi sang DOCX/DOC.');
    window.print();
}

function exportToPDF() {
    alert('Chức năng "Xuất file PDF" được mô phỏng. Hệ thống sẽ gọi tính năng In của trình duyệt. Vui lòng chọn "Lưu dưới dạng PDF" (Save as PDF) trong hộp thoại in.');
    window.print();
}