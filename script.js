const adForm = document.getElementById("adForm");
const title = document.getElementById("title");
const agreement = document.getElementById("agreement");
const submitButton = document.getElementById("submitButton");
const imageInput = document.getElementById("imageInput");
const previewImage = document.getElementById("previewImage");

function checkForm() {
    if (title.value.trim() !== "" && agreement.checked) {
        submitButton.disabled = false;
    }
    else {
        submitButton.disabled = true;
    }
}

title.addEventListener("input", checkForm);
agreement.addEventListener("change", checkForm);

imageInput.addEventListener("change", function () {
    const file = imageInput.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function (event) {
            previewImage.src = event.target.result;
            previewImage.style.display = "block";
        };

        reader.readAsDataURL(file);
    }
});

adForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(adForm);

    if (formData.get("type") === "Urgent") {
        formData.append("timestamp", new Date().toISOString());
    }
    for (const item of formData.entries()) {
        console.log(item[0], item[1]);
    }
});

adForm.addEventListener("reset", function () {
    previewImage.src = "";
    previewImage.style.display = "none";
    submitButton.disabled = true;
});