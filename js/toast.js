/*==========================================
    NOVASHOP TOAST NOTIFICATIONS
==========================================*/

function showToast(message, type = "success") {

    let container = document.getElementById("toastContainer");

    if (!container) {

        container = document.createElement("div");
        container.id = "toastContainer";
        document.body.appendChild(container);

    }

    const icons = {

        success: "ri-checkbox-circle-fill",
        error: "ri-error-warning-fill",
        info: "ri-information-fill"

    };

    const toast = document.createElement("div");

    toast.className = "toast " + type;

    toast.innerHTML = `

        <i class="${icons[type] || icons.success}"></i>

        <span>${message}</span>

    `;

    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("show"));

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => toast.remove(), 350);

    }, 3000);

}
