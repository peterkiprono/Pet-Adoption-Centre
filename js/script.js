// Function for selecting a pet
function adoptPet(petName) {

    alert("You have selected " + petName +
        "! Please complete the adoption application.");

    document.getElementById("pet").value = petName;

    document.getElementById("adoption").scrollIntoView({
        behavior: "smooth"
    });
}


<<<<<<< HEAD
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const status = contactForm.querySelector(".form-status");
        const submitButton = contactForm.querySelector('button[type="submit"]');

        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                if (status) {
                    status.textContent =
                        "Thank you! Your application has been received.";
                }

                contactForm.reset();
            } else {
                if (status) {
                    status.textContent =
                        "Submission failed. Please try again.";
                }
            }
        } catch (error) {
            if (status) {
                status.textContent =
                    "Network error. Please try again.";
            }
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Send message";
        }
    });
}
=======
// Function for submitting the adoption form
document.getElementById("adoptionForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let fullname = document.getElementById("fullname").value;
    let pet = document.getElementById("pet").value;

    document.getElementById("message").textContent =
        "Thank you, " + fullname +
        "! Your application to adopt " + pet +
        " has been received.";

    document.getElementById("message").style.color = "green";

    document.getElementById("adoptionForm").reset();

});
>>>>>>> 6ecdd46fa82eeb00f0e548a49a58909fed19e713
