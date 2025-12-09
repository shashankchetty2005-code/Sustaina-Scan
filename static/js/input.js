const scanBtn = document.getElementById('scanBtn');
const modal = document.getElementById('cameraModal');
const closeModalBtn = document.getElementById('closeModal');
const viewport = document.getElementById('interactive');

let isScanning = false;

// Start scanner
function startScanner() {
    modal.style.display = 'block';

    // Remove any old detection listeners (avoid duplicate triggers)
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

    // Barcode Detection + Redirect
    Quagga.onDetected((data) => {
        const barcode = data.codeResult.code;

        // 🔔 Play beep sound
        const beep = new Audio("/static/beep.mp3");
        beep.play();

        // Call backend
        fetch("/scan", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ barcode })
        })
        .then(res => res.json())
        .then(response => {
            stopScanner();    // Stop camera immediately

            if (response.redirect) {
                window.location.href = response.redirect;  // go to output.html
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


// Stop scanner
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
