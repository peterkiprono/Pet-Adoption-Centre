// Function for selecting a pet
function adoptPet(petName) {

    alert("You have selected " + petName +
        "! Please complete the adoption application.");

    document.getElementById("pet").value = petName;

    document.getElementById("adoption").scrollIntoView({
        behavior: "smooth"
    });
}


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