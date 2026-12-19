const MAX_EXPRESSION_LENGTH = 60;

const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const banPhimEl = document.getElementById("ban-phim");

let bieuThuc = "";

const tokenize = (expr) => {
    const tokens = [];
    let i = 0;
    while (i < expr.length) {
        const ch = expr[i];
        if (ch === " ") {
            i += 1;
            continue;
        }
        if ((ch >= "0" && ch <= "9") || ch === ".") {
            let numStr = "";
            let dotCount = 0;
            while (i < expr.length && ((expr[i] >= "0" && expr[i] <= "9") || expr[i] === ".")) {
                if (expr[i] === ".") {
                    dotCount += 1;
                    if (dotCount > 1) {
                        throw new Error("Số không hợp lệ");
                    }
                }
                numStr += expr[i];
                i += 1;
            }
            if (numStr === ".") {
                throw new Error("Số không hợp lệ");
            }
            tokens.push({ type: "num", value: Number(numStr) });
            continue;
        }
        if ("+-*/%()".includes(ch)) {
            tokens.push({ type: "op", value: ch });
            i += 1;
            continue;
        }
        throw new Error("Ký tự không hợp lệ");
    }
    return tokens;
};

const evaluateExpression = (raw) => {
    const normalized = raw
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");

    const tokens = tokenize(normalized);
    if (tokens.length === 0) {
        return 0;
    }

    let pos = 0;
    const peek = () => tokens[pos];
    const consume = () => tokens[pos++];

    const parsePrimary = () => {
        const tok = peek();
        if (!tok) {
            throw new Error("Thiếu toán hạng");
        }
        if (tok.type === "num") {
            consume();
            return tok.value;
        }
        if (tok.value === "(") {
            consume();
            const val = parseAddSub();
            const closing = consume();
            if (!closing || closing.value !== ")") {
                throw new Error("Thiếu dấu ngoặc đóng");
            }
            return val;
        }
        if (tok.value === "-" || tok.value === "+") {
            consume();
            const val = parsePrimary();
            return tok.value === "-" ? -val : val;
        }
        throw new Error("Biểu thức không hợp lệ");
    };

    const parseMulDiv = () => {
        let left = parsePrimary();
        while (peek() && (peek().value === "*" || peek().value === "/" || peek().value === "%")) {
            const op = consume().value;
            const right = parsePrimary();
            if ((op === "/" || op === "%") && right === 0) {
                throw new Error("Chia cho 0");
            }
            if (op === "*") {
                left *= right;
            } else if (op === "/") {
                left /= right;
            } else {
                left %= right;
            }
            if (!Number.isFinite(left)) {
                throw new Error("Tràn số");
            }
        }
        return left;
    };

    const parseAddSub = () => {
        let left = parseMulDiv();
        while (peek() && (peek().value === "+" || peek().value === "-")) {
            const op = consume().value;
            const right = parseMulDiv();
            left = op === "+" ? left + right : left - right;
            if (!Number.isFinite(left)) {
                throw new Error("Tràn số");
            }
        }
        return left;
    };

    const result = parseAddSub();
    if (pos < tokens.length) {
        throw new Error("Biểu thức dư thừa");
    }
    if (!Number.isFinite(result)) {
        throw new Error("Tràn số");
    }
    return Math.round(result * 1e10) / 1e10;
};

const capNhatManHinh = (ketQuaText) => {
    phepTinhEl.textContent = bieuThuc;
    if (ketQuaText !== undefined) {
        ketQuaEl.textContent = ketQuaText;
    }
};

const xoaTatCa = () => {
    bieuThuc = "";
    capNhatManHinh("0");
};

const tinhKetQua = () => {
    if (!bieuThuc) {
        return;
    }
    try {
        const kq = evaluateExpression(bieuThuc);
        capNhatManHinh(String(kq));
    } catch {
        capNhatManHinh("Lỗi");
    }
};

const themKyTu = (ch) => {
    if (bieuThuc.length >= MAX_EXPRESSION_LENGTH) {
        return;
    }
    bieuThuc += ch;
    capNhatManHinh();
};

banPhimEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) {
        return;
    }
    const { action, value } = btn.dataset;
    if (action === "clear") {
        xoaTatCa();
    } else if (action === "equals") {
        tinhKetQua();
    } else if (value) {
        themKyTu(value);
    }
});

document.addEventListener("keydown", (e) => {
    const key = e.key;
    if ((key >= "0" && key <= "9") || key === "." || key === "(" || key === ")" || key === "+" || key === "%") {
        themKyTu(key);
    } else if (key === "-") {
        themKyTu("−");
    } else if (key === "*") {
        themKyTu("×");
    } else if (key === "/") {
        e.preventDefault();
        themKyTu("÷");
    } else if (key === "Enter" || key === "=") {
        e.preventDefault();
        tinhKetQua();
    } else if (key === "Backspace") {
        bieuThuc = bieuThuc.slice(0, -1);
        capNhatManHinh(bieuThuc ? undefined : "0");
    } else if (key === "Delete" || key === "Escape") {
        xoaTatCa();
    }
});
