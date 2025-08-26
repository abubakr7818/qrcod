let qr;


function generateQR() {
    const text = document.getElementById("qrText").value || "https://google.com";
    const colorDark = document.getElementById("qrColor").value;
    const colorLight = document.getElementById("qrBgColor").value;


    document.getElementById("qrcode").innerHTML = "";


    qr = new QRCode(document.getElementById("qrcode"), {
        text: text,
        width: 200,
        height: 200,
        colorDark: colorDark,
        colorLight: colorLight,
        correctLevel: QRCode.CorrectLevel.H
    });
}

document.getElementById("generateBtn").addEventListener("click", generateQR);


document.getElementById("qrColor").addEventListener("input", generateQR);
document.getElementById("qrBgColor").addEventListener("input", generateQR);
