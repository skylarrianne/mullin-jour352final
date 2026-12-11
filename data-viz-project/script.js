
// Find the photograph
const image = document.getElementById("comparison-image");

// Find the buttons
const beforeButton = document.getElementById("before-button");
const afterButton = document.getElementById("after-button");

// Find the caption
const caption = document.getElementById("comparison-caption");

// Function to change the photograph
function changeImage(photo, description, altText, button) {

    // Start the fade out
    image.classList.add("fade");

    // Change the photograph after fading out
    setTimeout(function() {

        image.src = photo;
        image.alt = altText;
        caption.textContent = description;

        // Fade the new photograph in
        image.classList.remove("fade");

    }, 500);

    // Update which button is selected
    beforeButton.classList.remove("active");
    afterButton.classList.remove("active");

    button.classList.add("active");
}

// Before button
beforeButton.addEventListener("click", function() {

    changeImage(
        "before.jpg",
        "Elijah's General Store before flooding.",
        "Earlier photo of Elijah's General Store.",
        beforeButton
    );

});

// After button
afterButton.addEventListener("click", function() {

    changeImage(
        "after.jfif",
        "Elijah's General Store after Thanksgiving flooding.",
        "More recent photo of Elijah's General Store.",
        afterButton
    );

});
