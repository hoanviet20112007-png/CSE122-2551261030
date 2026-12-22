const formEl = document.getElementById("form-viec");
const inputEl = document.getElementById("nhap-viec");
const listEl = document.getElementById("danh-sach");
const thongKeEl = document.getElementById("thong-ke");

let danhSachViec = [
    { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, ten: "Làm bài tập CSS Grid", done: false },
    { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

let nextId = 4;

const capNhatThongKe = () => {
    const chuaXong = danhSachViec.filter((v) => !v.done).length;
    thongKeEl.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
};

const renderDanhSach = () => {
    listEl.innerHTML = "";
    danhSachViec.forEach((viec) => {
        const li = document.createElement("li");
        li.dataset.id = String(viec.id);
        if (viec.done) {
            li.classList.add("done");
        }

        const oKiem = document.createElement("span");
        oKiem.className = "o-kiem";
        oKiem.setAttribute("role", "checkbox");
        oKiem.setAttribute("tabindex", "0");
        oKiem.setAttribute("aria-checked", viec.done ? "true" : "false");
        oKiem.setAttribute("aria-label", `Đánh dấu hoàn thành: ${viec.ten}`);

        const tenViec = document.createElement("span");
        tenViec.className = "ten-viec";
        tenViec.textContent = viec.ten;

        const nutXoa = document.createElement("button");
        nutXoa.type = "button";
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";

        li.append(oKiem, tenViec, nutXoa);
        listEl.appendChild(li);
    });
    capNhatThongKe();
};

formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const ten = inputEl.value.trim();
    if (!ten) {
        return;
    }
    danhSachViec.push({ id: nextId++, ten, done: false });
    inputEl.value = "";
    renderDanhSach();
});

listEl.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) {
        return;
    }
    const id = Number(li.dataset.id);
    if (e.target.closest(".nut-xoa")) {
        danhSachViec = danhSachViec.filter((v) => v.id !== id);
    } else {
        const item = danhSachViec.find((v) => v.id === id);
        if (item) {
            item.done = !item.done;
        }
    }
    renderDanhSach();
});

listEl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") {
        return;
    }
    const oKiem = e.target.closest(".o-kiem");
    if (!oKiem) {
        return;
    }
    e.preventDefault();
    const li = oKiem.closest("li");
    if (!li) {
        return;
    }
    const id = Number(li.dataset.id);
    const item = danhSachViec.find((v) => v.id === id);
    if (item) {
        item.done = !item.done;
        renderDanhSach();
    }
});

renderDanhSach();
