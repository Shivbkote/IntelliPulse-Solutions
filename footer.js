
document.addEventListener("DOMContentLoaded", function () {

    const yearElement = document.getElementById("footerYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});
