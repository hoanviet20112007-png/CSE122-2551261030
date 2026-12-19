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
