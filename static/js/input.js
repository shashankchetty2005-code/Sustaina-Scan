const scanBtn = document.getElementById('scanBtn');
const modal = document.getElementById('cameraModal');
const closeModalBtn = document.getElementById('closeModal');
const viewport = document.getElementById('interactive');

let isScanning = false;
let detectedOnce = false;   // 🔥 Prevent duplicate detections

function startScanner() {
    modal.style.display = 'block';
    detectedOnce = false;   // Reset every time scanner starts

    // Remove old listeners
    Quagga.offDetected();

    Quagga.init({
        inputStream: {
            type: "LiveStream",
            target: viewport,
            constraints: { facingMode: "environment" }
        },
        decoder: {
            readers: [
                "code_128_reader",
                "ean_reader",
                "ean_8_reader",
                "upc_e_reader",
                "code_39_reader"
            ]
        }
    }, (err) => {
        if (err) {
            console.error(err);
            alert("Camera error.");
            stopScanner();
            return;
        }

        Quagga.start();
        isScanning = true;
    });

    Quagga.onDetected((data) => {
        if (detectedOnce) return;   // ⚡ BLOCK next duplicate trigger
        detectedOnce = true;

        const barcode = data.codeResult.code;

        // beep sound
        new Audio("/static/beep.mp3").play();

        fetch("/scan", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ barcode })
        })
        .then(res => res.json())
        .then(response => {
            stopScanner();

            if (response.redirect) {
                window.location.href = response.redirect;
            } else {
                alert("Product not found!");
            }
        })
        .catch(err => {
            console.error(err);
            alert("Backend error.");
            stopScanner();
        });
    });
}

function stopScanner() {
    if (isScanning) {
        Quagga.stop();
        isScanning = false;
    }
    modal.style.display = 'none';
}

scanBtn.addEventListener('click', startScanner);
closeModalBtn.addEventListener('click', stopScanner);

window.addEventListener('click', (e) => {
    if (e.target === modal) stopScanner();
});
