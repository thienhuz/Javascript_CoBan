
const tinhTrungBinh = (toan, van, anh) => {
    return (toan + van + anh) / 3;
}

const xepLoai = (diemTB) => {
    if (diemTB >= 9) {
        return "Xuất sắc";
    }
    else if (diemTB >= 8) {
        return "Giỏi";
    }
    else if (diemTB >= 6.5) {
        return "Khá";
    }
    else {
        return "Trung bình";
    }
}
console.log("Trung bình 3 môn=", tinhTrungBinh(9, 8, 7));
console.log(xepLoai(tinhTrungBinh(9, 8, 7)));