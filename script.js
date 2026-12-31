function monthlyTotal(price, months) {
    return price * months;
}
function yearlyTotal(price, discountPercent = 20) {
    return Math.round(price * 12 * (1 - discountPercent / 100));
}
function formatRupees(amount) {
    return "₹" + amount.toLocaleString("en-IN");
}
const starterPrice = 299;
const businessPrice = 499;
const proPrice = 899;
const monthlyBtn = document.querySelector("#monthlyBtn");
const yearlyBtn = document.querySelector("#yearlyBtn");
function showPricing(type) {
    const plans = ["starter", "business", "pro"];
    plans.forEach(plan => {
        const monthly = document.getElementById(plan + "-monthly");
        const yearly = document.getElementById(plan + "-yearly");
        if (type === "monthly") {
            monthly.classList.remove("hidden");
            yearly.classList.add("hidden");
        } else {
            monthly.classList.add("hidden");
            yearly.classList.remove("hidden");
        }
    });
}
monthlyBtn.addEventListener("click", () => {
    showPricing("monthly");
});
yearlyBtn.addEventListener("click", () => {
    showPricing("yearly");
});
const form = document.querySelector("#salesForm");
const fields = [
    "name",
    "company",
    "email",
    "phone",
    "plan",
    "message"
];
function validateField(field) {
    const input = document.querySelector(`#${field}`);
    const error = document.querySelector(`#${field}-error`);
    const value = input.value.trim();
    let errorMessage = "";
    if (value === "") {
        errorMessage = "This field is required";
    }
    else if (field === "email") {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value)) {
            errorMessage = "Please enter a valid email address";
        }
    }
    else if (field === "phone") {
        const phonePattern = /^\d{10}$/;
        if (!phonePattern.test(value)) {
            errorMessage = "Phone number must contain exactly 10 digits";
        }
    }
    error.textContent = errorMessage;
    if (errorMessage !== "") {
        input.classList.add("border-red-500", "border-2");
        return false;
    } else {
        input.classList.remove("border-red-500", "border-2");
        return true;
    }
}
fields.forEach(field => {
    const input = document.querySelector(`#${field}`);
    input.addEventListener("input", () => {
        validateField(field);
    });
    input.addEventListener("change", () => {
        validateField(field);
    });
});
form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;
    fields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    const status = document.querySelector("#status");
    if (isValid) {
        status.textContent =
            "Thank you! Your message has been submitted successfully.";
        status.className = "mt-4 text-center font-semibold text-green-600";
        form.reset();
        fields.forEach(field => {
            document.querySelector(`#${field}`).classList.remove(
                "border-red-500",
                "border-2"
            );
            document.querySelector(`#${field}-error`).textContent = "";
        });
    } else {
        status.textContent =
            "Please correct the errors before submitting.";
        status.className = "mt-4 text-center font-semibold text-red-600";
    }
});