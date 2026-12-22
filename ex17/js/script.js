const formEl = document.getElementById("form-dk");
const hoTenEl = document.getElementById("ho-ten");
const emailEl = document.getElementById("email");
const matKhauEl = document.getElementById("mat-khau");
const xacNhanEl = document.getElementById("xac-nhan");
const tbChungEl = document.getElementById("tb-chung");

const tbEls = {
    hoTen: document.getElementById("tb-ho-ten"),
    email: document.getElementById("tb-email"),
    matKhau: document.getElementById("tb-mat-khau"),
    xacNhan: document.getElementById("tb-xac-nhan")
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const xoaThongBaoChung = () => {
    tbChungEl.textContent = "";
    tbChungEl.classList.remove("loi");
};

const setTrangThai = (inputEl, tbEl, hopLe, lyDo = "") => {
    inputEl.classList.remove("ok", "loi");
    tbEl.classList.remove("ok", "loi");
    inputEl.setAttribute("aria-invalid", hopLe ? "false" : "true");

    if (hopLe) {
        inputEl.classList.add("ok");
        tbEl.classList.add("ok");
        tbEl.textContent = "✓ Hợp lệ";
    } else {
        inputEl.classList.add("loi");
        tbEl.classList.add("loi");
        tbEl.textContent = `✗ ${lyDo}`;
    }
    return hopLe;
};

const kiemTraHoTen = () => {
    const val = hoTenEl.value.trim();
    if (!val) {
        return setTrangThai(hoTenEl, tbEls.hoTen, false, "Họ và tên không được để trống");
    }
    if (val.length < 2) {
        return setTrangThai(hoTenEl, tbEls.hoTen, false, "Họ và tên phải có ít nhất 2 ký tự");
    }
    return setTrangThai(hoTenEl, tbEls.hoTen, true);
};

const kiemTraEmail = () => {
    const val = emailEl.value.trim();
    if (!val) {
        return setTrangThai(emailEl, tbEls.email, false, "Email không được để trống");
    }
    if (!EMAIL_REGEX.test(val)) {
        return setTrangThai(emailEl, tbEls.email, false, "Email không hợp lệ (ví dụ: an.nv@tlu.edu.vn)");
    }
    return setTrangThai(emailEl, tbEls.email, true);
};

const kiemTraMatKhau = () => {
    const val = matKhauEl.value;
    if (val.length < 6) {
        return setTrangThai(matKhauEl, tbEls.matKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return setTrangThai(matKhauEl, tbEls.matKhau, true);
};

const kiemTraXacNhan = () => {
    const val = xacNhanEl.value;
    if (!val) {
        return setTrangThai(xacNhanEl, tbEls.xacNhan, false, "Vui lòng nhập lại mật khẩu");
    }
    if (val !== matKhauEl.value) {
        return setTrangThai(xacNhanEl, tbEls.xacNhan, false, "Mật khẩu xác nhận không khớp");
    }
    return setTrangThai(xacNhanEl, tbEls.xacNhan, true);
};

hoTenEl.addEventListener("input", () => {
    xoaThongBaoChung();
    kiemTraHoTen();
});

emailEl.addEventListener("input", () => {
    xoaThongBaoChung();
    kiemTraEmail();
});

matKhauEl.addEventListener("input", () => {
    xoaThongBaoChung();
    kiemTraMatKhau();
    if (xacNhanEl.value) {
        kiemTraXacNhan();
    }
});

xacNhanEl.addEventListener("input", () => {
    xoaThongBaoChung();
    kiemTraXacNhan();
});

formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok1 = kiemTraHoTen();
    const ok2 = kiemTraEmail();
    const ok3 = kiemTraMatKhau();
    const ok4 = kiemTraXacNhan();

    if (ok1 && ok2 && ok3 && ok4) {
        tbChungEl.classList.remove("loi");
        tbChungEl.textContent = "✓ Đăng ký tài khoản thành công!";
    } else {
        tbChungEl.classList.add("loi");
        tbChungEl.textContent = "✗ Vui lòng kiểm tra lại các trường được đánh dấu đỏ.";
    }
});
