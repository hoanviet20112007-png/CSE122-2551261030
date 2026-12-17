function anhSo(so) {
    return "images/0" + so + ".gif";
}

function layLoiChao(gio) {
    if (gio < 12) {
        return "Chào buổi sáng";
    }
    if (gio < 18) {
        return "Chào buổi chiều";
    }
    return "Chào buổi tối";
}

function capNhat() {
    var now = new Date();
    var gio = now.getHours();
    var phut = now.getMinutes();
    var giay = now.getSeconds();

    var gioChuc = Math.floor(gio / 10);
    var gioDonVi = gio % 10;
    var phutChuc = Math.floor(phut / 10);
    var phutDonVi = phut % 10;
    var giayChuc = Math.floor(giay / 10);
    var giayDonVi = giay % 10;

    document.getElementById("gio-chuc").src = anhSo(gioChuc);
    document.getElementById("gio-don-vi").src = anhSo(gioDonVi);
    document.getElementById("phut-chuc").src = anhSo(phutChuc);
    document.getElementById("phut-don-vi").src = anhSo(phutDonVi);
    document.getElementById("giay-chuc").src = anhSo(giayChuc);
    document.getElementById("giay-don-vi").src = anhSo(giayDonVi);

    document.getElementById("loi-chao").textContent = layLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);
