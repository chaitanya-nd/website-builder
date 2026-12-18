document.addEventListener("DOMContentLoaded", function () {

    const popup = document.getElementById("popupForm");
    const btn = document.getElementById("popupbtn");
    const box = document.querySelector(".popup-box");

    if (!popup || !btn) return;

    // OPEN
    btn.addEventListener("click", function (e) {
        e.preventDefault();
        popup.style.display = "flex";
    });

    // CLOSE
    popup.addEventListener("click", function () {
        popup.style.display = "none";
    });

    // prevent close on box click
    if (box) {
        box.addEventListener("click", function (e) {
            e.stopPropagation();
        });
    }

});