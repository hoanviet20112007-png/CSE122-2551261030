const WONDERS = [
    {
        so: 1,
        ten: "Vịnh Hạ Long",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        anh: "images/1-vinh-ha-long.jpg"
    },
    {
        so: 2,
        ten: "Hang Sơn Đoòng",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        anh: "images/2-son-doong.jpg"
    },
    {
        so: 3,
        ten: "Thác Bản Giốc",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        anh: "images/3-thac-ban-gioc.jpg"
    },
    {
        so: 4,
        ten: "Fansipan",
        moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
        anh: "images/4-fansipan.jpg"
    },
    {
        so: 5,
        ten: "Đồng bằng sông Cửu Long",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        anh: "images/5-mekong.jpg"
    },
    {
        so: 6,
        ten: "Động Phong Nha",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        anh: "images/6-phong-nha.jpeg"
    }
];

const luoi = document.getElementById("luoi-ky-quan");

try {
    if (!Array.isArray(WONDERS) || WONDERS.length === 0) {
        throw new Error("Không có dữ liệu kỳ quan.");
    }

    luoi.innerHTML = WONDERS
        .map(
            (item) => `
            <article class="the">
                <img src="${item.anh}" alt="${item.ten}" width="300" height="150">
                <div class="the-noi-dung">
                    <h2>${item.so}. ${item.ten}</h2>
                    <p>${item.moTa}</p>
                </div>
            </article>`
        )
        .join("");
} catch (err) {
    luoi.innerHTML = `<p class="thong-bao-loi">Không thể hiển thị danh sách kỳ quan. Vui lòng thử tải lại trang.</p>`;
}
