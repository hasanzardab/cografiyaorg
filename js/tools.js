// Kalkulyatorlar (tools.html)
// ================= CALCULATORS LOGIC =================
function calculateScale() {
    const scale = parseFloat(document.getElementById('scale-input').value);
    const distCm = parseFloat(document.getElementById('map-dist-input').value);

    if (isNaN(scale) || isNaN(distCm) || scale <= 0 || distCm <= 0) {
        document.getElementById('scale-result-val').innerText = "Məlumatı düzgün daxil edin";
        return;
    }

    const realKm = (distCm * scale) / 100000;
    document.getElementById('scale-result-val').innerText = `${realKm.toLocaleString('az-AZ', { maximumFractionDigits: 3 })} km`;
}

function calculateMeridianTime() {
    const out = document.getElementById('time-result-val');
    const m1 = parseFloat(document.getElementById('meridian1-input').value);
    const m2 = parseFloat(document.getElementById('meridian2-input').value);
    if (isNaN(m1) || isNaN(m2) || m1 < 0 || m1 > 180 || m2 < 0 || m2 > 180) {
        out.textContent = "0° - 180° daxil edin";
        return;
    }
    const p1 = document.getElementById('dir1-input').value === 'E' ? m1 : -m1;
    const p2 = document.getElementById('dir2-input').value === 'E' ? m2 : -m2;

    let diffDeg = Math.abs(p1 - p2);
    if (diffDeg > 180) diffDeg = 360 - diffDeg; // ən qısa qövs

    const totalSec = Math.round(diffDeg * 240); // 1° = 4 dəq = 240 san
    const h = Math.floor(totalSec / 3600);
    const mi = Math.floor((totalSec % 3600) / 60);
    const sc = totalSec % 60;
    out.textContent = `${h} saat ${mi} dəq${sc ? ' ' + sc + ' san' : ''} (${+diffDeg.toFixed(2)}°)`;
}

function calculateAzimuth() {
    const deg = parseFloat(document.getElementById('azimuth-input').value);
    if (isNaN(deg) || deg < 0 || deg > 360) {
        document.getElementById('azimuth-result-val').innerText = "0° - 360° daxil edin";
        return;
    }

    let direction = "";
    if (deg === 0 || deg === 360) direction = "Şimal (N)";
    else if (deg > 0 && deg < 90) direction = "Şimal-Şərq (NE)";
    else if (deg === 90) direction = "Şərq (E)";
    else if (deg > 90 && deg < 180) direction = "Cənub-Şərq (SE)";
    else if (deg === 180) direction = "Cənub (S)";
    else if (deg > 180 && deg < 270) direction = "Cənub-Qərb (SW)";
    else if (deg === 270) direction = "Qərb (W)";
    else if (deg > 270 && deg < 360) direction = "Şimal-Qərb (NW)";

    document.getElementById('azimuth-result-val').innerText = direction;
}

document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('scale-input')) return;
    ['scale-input', 'map-dist-input'].forEach(id => document.getElementById(id).addEventListener('input', calculateScale));
    ['meridian1-input', 'dir1-input', 'meridian2-input', 'dir2-input'].forEach(id => document.getElementById(id).addEventListener('input', calculateMeridianTime));
    document.getElementById('azimuth-input').addEventListener('input', calculateAzimuth);
    calculateScale(); calculateMeridianTime(); calculateAzimuth();
});
