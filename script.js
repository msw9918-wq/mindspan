
// =========================================
// MINDSPAN — JAVASCRIPT INTERACTION
// Website created by Maggie Wu
// =========================================


// 1. DOM QUERIES
// Select the three buttons and the content
// elements that will change when clicked.

const accessibilityButton = document.querySelector("#accessibility-button");

const personalizationButton = document.querySelector("#personalization-button");

const trustButton = document.querySelector("#trust-button");

const principleTitle = document.querySelector("#principle-title");

const principleDescription = document.querySelector("#principle-description");

const principleButtons = document.querySelectorAll(".principle-button");


// 2. FUNCTION TO UPDATE PAGE CONTENT
// This function receives a title, description,
// and the button selected by the visitor.

function updatePrinciple(title, description, selectedButton) {

    // Change the heading and paragraph content.
    principleTitle.textContent = title;
    principleDescription.textContent = description;

    // Remove the selected class from every button.
    for (let button of principleButtons) {
        button.classList.remove("selected");
        button.setAttribute("aria-pressed", "false");
    }

    // Highlight the button that was clicked.
    selectedButton.classList.add("selected");
    selectedButton.setAttribute("aria-pressed", "true");

}


// 3. EVENT FUNCTIONS
// Each function supplies different content
// to the updatePrinciple function.

function showAccessibility() {

    updatePrinciple(
        "Accessibility",
        "Psychological support should be easier to access, regardless of financial circumstances, location or familiarity with traditional mental healthcare.",
        accessibilityButton
    );

}

function showPersonalization() {

    updatePrinciple(
        "Personalization",
        "Technology should adapt to the individual, recognizing that every person's experiences, communication preferences and psychological needs are different. Mindspan explores how AI could develop a more meaningful understanding of each individual over time.",
        personalizationButton
    );

}

function showTrust() {

    updatePrinciple(
        "Trust",
        "Privacy, informed consent, transparency and appropriate safeguards should be foundational to any AI system designed for mental healthcare. Trust must be earned through responsible development, not assumed simply because a technology is innovative.",
        trustButton
    );

}


// 4. EVENT LISTENERS
// Check that the interactive elements exist before
// adding listeners because this script is shared
// across all three HTML pages.

if (accessibilityButton && personalizationButton &&
    trustButton && principleTitle && principleDescription) {

    accessibilityButton.addEventListener("click", showAccessibility);

    personalizationButton.addEventListener("click", showPersonalization);

    trustButton.addEventListener("click", showTrust);

}
