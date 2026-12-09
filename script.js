
const powerSwitch = document.getElementById("powerSwitch");
const status = document.getElementById("status");

const settingsButton = document.getElementById("settingsButton");
const settingsPanel = document.getElementById("settingsPanel");
const closePanel = document.getElementById("closePanel");

const customColor = document.getElementById("customColor");


// POWER SWITCH

powerSwitch.addEventListener("click", () => {
    const isActive = document.body.classList.toggle("active");

    powerSwitch.setAttribute("aria-pressed", isActive);

    status.textContent = isActive
        ? "SYSTEM ONLINE"
        : "SYSTEM OFFLINE";
});


// OPEN SETTINGS

settingsButton.addEventListener("click", () => {
    settingsPanel.classList.add("open");
});


// CLOSE SETTINGS

closePanel.addEventListener("click", () => {
    settingsPanel.classList.remove("open");
});


// TEXT COLOR SETTINGS

const colorOptions = document.querySelectorAll(
    'input[name="textColor"]'
);

function setTextColor(mode) {
    document.body.classList.remove(
        "color-rgb",
        "color-custom",
        "color-default"
    );

    document.body.classList.add(`color-${mode}`);
}

colorOptions.forEach(option => {
    option.addEventListener("change", () => {
        setTextColor(option.value);
    });
});


// CUSTOM COLOR PICKER

customColor.addEventListener("input", () => {
    document.documentElement.style.setProperty(
        "--custom-color",
        customColor.value
    );

    document.querySelector(
        'input[name="textColor"][value="custom"]'
    ).checked = true;

    setTextColor("custom");
});


// BACKGROUND SETTINGS

const backgroundOptions = document.querySelectorAll(
    'input[name="background"]'
);

backgroundOptions.forEach(option => {
    option.addEventListener("change", () => {
        document.body.classList.remove(
            "bg-dark",
            "bg-gradient",
            "bg-grid"
        );

        document.body.classList.add(`bg-${option.value}`);
    });
});


// DEFAULT SETTINGS

document.body.classList.add("color-rgb", "bg-dark");
