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


/////////


const endDate = new Date("2026-12-31T23:59:59");

const daysElement = document.querySelector('[data-unit="days"]');
const hoursElement = document.querySelector('[data-unit="hours"]');
const minutesElement = document.querySelector('[data-unit="minutes"]');
const secondsElement = document.querySelector('[data-unit="seconds"]');

const countdownMessage = document.querySelector("#countdown-message");
const buyButton = document.querySelector(".btn-limited");


function updateCountdown() {
    const now = new Date();
    const difference = endDate - now;

    if (difference <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        countdownMessage.hidden = false;
        buyButton.disabled = true;
        clearInterval(countdownInterval);
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
const countdownInterval = setInterval(updateCountdown, 1000);



const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");
const mobileNavLinks = document.querySelectorAll(
    ".header .nav .nav-link"
);

if (header && menuToggle) {
    const setMenuState = (isOpen) => {
        header.classList.toggle("is-open", isOpen);
        document.body.classList.toggle("menu-open", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setMenuState(!isOpen);
    });

    mobileNavLinks.forEach((link) => {
        link.addEventListener("click", () => {
            setMenuState(false);
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setMenuState(false);
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 767) {
            setMenuState(false);
        }
    });
}




