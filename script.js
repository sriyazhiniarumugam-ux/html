let scale = 1;

function zoomIn() {
    if (scale < 3) {
        scale += 0.2;
        document.getElementById("photo")
        .style.transform = "scale(" + scale + ")";
    }
}

function zoomOut() {
    if (scale > 0.4) {
        scale -= 0.2;
        document.getElementById("photo")
        .style.transform = "scale(" + scale + ")";
    }
}
