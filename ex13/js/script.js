const els = {
    gioChuc: document.getElementById("gio-chuc"),
    gioDonVi: document.getElementById("gio-don-vi"),
    phutChuc: document.getElementById("phut-chuc"),
    phutDonVi: document.getElementById("phut-don-vi"),
    giayChuc: document.getElementById("giay-chuc"),
    giayDonVi: document.getElementById("giay-don-vi"),
    loiChao: document.getElementById("loi-chao")
};

const anhSo = (so) => `images/0${so}.gif`;

const capNhatSo = (el, so) => {
    el.src = anhSo(so);
    el.alt = String(so);
};

const layLoiChao = (gio) => {
    if (gio < 12) {
        return "Chào buổi sáng!";
    }
    if (gio < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
};

const capNhat = () => {
    const now = new Date();
    const gio = now.getHours();
    const phut = now.getMinutes();
    const giay = now.getSeconds();

    capNhatSo(els.gioChuc, Math.floor(gio / 10));
    capNhatSo(els.gioDonVi, gio % 10);
    capNhatSo(els.phutChuc, Math.floor(phut / 10));
    capNhatSo(els.phutDonVi, phut % 10);
    capNhatSo(els.giayChuc, Math.floor(giay / 10));
    capNhatSo(els.giayDonVi, giay % 10);

    els.loiChao.textContent = layLoiChao(gio);
};

capNhat();
setInterval(capNhat, 1000);
