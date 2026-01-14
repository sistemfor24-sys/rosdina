function login() {
    const u = document.getElementById("username").value;
    const p = document.getElementById("password").value;
    const e = document.getElementById("error");

    if (u === "rosdina" && p === "12345") {
        window.location.href = "biodata.html";
    } else {
        e.textContent = "Login gagal!";
    }
}

function lanjutMateri() {
    localStorage.setItem("nama", "Rosdina");
    localStorage.setItem("prodi", "Sistem Informasi");
    localStorage.setItem("fakultas", "Ilmu Komputer");
    localStorage.setItem("universitas", "Universitas Al Asyariah Mandar");
    window.location.href = "materi.html";
}

window.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("tNama")) {
        tNama.textContent = localStorage.getItem("nama");
        tProdi.textContent = localStorage.getItem("prodi");
        tFakultas.textContent = localStorage.getItem("fakultas");
        tUniv.textContent = localStorage.getItem("universitas");
    }
});
