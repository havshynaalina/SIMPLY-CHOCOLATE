document.addEventListener("DOMContentLoaded", () => {
    const openButtons = document.querySelectorAll("[data-open-modal]");
    const closeButtons = document.querySelectorAll("[data-close-modal]");
    const dialogs = document.querySelectorAll("dialog");

    openButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const dialog = document.getElementById(button.dataset.openModal);
            if (dialog && !dialog.open) dialog.showModal();
        });
    });

    closeButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const dialog = button.closest("dialog");
            if (dialog?.open) dialog.close();
        });
    });

    dialogs.forEach((dialog) => {
        dialog.addEventListener("click", (event) => {
            if (event.target === dialog) dialog.close();
        });
    });

    document.querySelectorAll(".card-sensation").forEach((card) => {
        const trigger = card.querySelector(".card-sensation-trigger");
        if (!trigger) return;

        trigger.addEventListener("click", () => {
            const flipped = card.classList.toggle("is-flipped");
            trigger.setAttribute("aria-expanded", String(flipped));
        });
    });

    const buyForm = document.getElementById("buy-form");
    const buyFeedback = document.getElementById("buy-feedback");

    if (buyForm && buyFeedback) {
        buyForm.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!buyForm.reportValidity()) return;

            const formData = new FormData(buyForm);
            const size = formData.get("chocolate-size");
            buyFeedback.textContent = `Thank you! Your ${size} selection has been recorded in this demo.`;
            buyForm.reset();
        });
    }

    const reviewDialog = document.getElementById("review-modal");
    const reviewForm = document.getElementById("review-form");
    const thankYouPanel = document.getElementById("review-thank-you");

    if (reviewDialog && reviewForm && thankYouPanel) {
        reviewForm.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!reviewForm.reportValidity()) return;

            reviewForm.hidden = true;
            thankYouPanel.hidden = false;
        });

        reviewDialog.addEventListener("close", () => {
            reviewForm.hidden = false;
            thankYouPanel.hidden = true;
            reviewForm.reset();
        });
    }

    const subscribeForm = document.getElementById("subscribe-form");
    const subscribeFeedback = document.getElementById("subscribe-feedback");

    if (subscribeForm && subscribeFeedback) {
        subscribeForm.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!subscribeForm.reportValidity()) return;

            subscribeFeedback.textContent = "Thank you for subscribing!";
            subscribeForm.reset();
        });
    }
});




