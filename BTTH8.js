const squad = [
    ["Nguyen Van A", 10, "FW"],
    ["Tran Van B", 5, "MF"],
    ["Le Van C", 2, "DF"],
    ["Pham Van D", 12, "FW"],
    ["Hoang Van E", 0, "GK"],
    ["Dang Van F", 7, "MF"]
];

function displayPlayer(array) {
    array.forEach(function ([name, goals, position]) {
        console.log(`${name} (${position}): ${goals} bàn thắng`);
    });
}

function findPlayer(array) {
    let playerName = prompt("Nhập tên cầu thủ cần tìm:").trim().toLowerCase();
    const result = array.find(function (element, index) {
        return element[0].toLowerCase() == playerName;
    });
    if (result) {
        console.log(result);
    } else {
        console.log("Lỗi không tìm thấy người chơi này");
    }
}
function findPosition(array) {
    let playerName = prompt("Nhập tên cầu thủ cần tìm(Ví dụ: FW, MF, DF, GK):").trim().toLowerCase();
    let result = array.filter(function (element) {
        return element[2].toLowerCase() === playerName;
    });
    console.log(result);
}

function totalGoal(array) {
    const result = array.reduce(function (acc, cur) {
        return acc + cur[1];
    }, 0);
    console.log(`Tổng số bàn thắng hiện tại là: ${result}`);

}

function performance(array) {
    let noGoal = array.some(score => score[1] == 0);
    let allGoal = array.every(score => score[1] > 0);
    if (noGoal) {
        console.log(`Có cầu thủ chưa ghi bàn`);
    }
    if (allGoal) {
        console.log(`tất cả cầu thủ đều đã ghi bàn`);
    }
}





let choice;
function soccerManagement() {
    do {
        choice = +prompt(`
        --- QUẢN LÝ ĐỘI BÓNG ---
        1. Xem danh sách
        2. Tìm kiếm
        3. Lọc vị trí
        4. Tổng bàn thắng
        5. Kiểm tra hiệu suất
        0. Thoát
        `);
        switch (choice) {
            case 0:
                console.log(`Hẹn gặp lại!`);
                break;
            case 1:
                displayPlayer(squad);
                break;
            case 2:
                findPlayer(squad);
                break;
            case 3:
                findPosition(squad);
                break;
            case 4:
                totalGoal(squad);
                break;
            case 5:
                performance(squad);
                break;
            default:
                alert("Lựa chọn không hợp lệ, vui lòng thử lại!");
        }
    } while (choice);
}
soccerManagement();