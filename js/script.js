const ADOPTION_RECORDS_KEY = "pawHavenAdoptionRecords";

function getAdoptionRecords() {
    try {
        const records = JSON.parse(localStorage.getItem(ADOPTION_RECORDS_KEY));
        return Array.isArray(records) ? records : [];
    } catch (error) {
        return [];
    }
}

function saveAdoptionRecord(record) {
    const records = getAdoptionRecords();
    records.unshift(record);
    try {
        localStorage.setItem(ADOPTION_RECORDS_KEY, JSON.stringify(records));
    } catch (error) {
        // Storage can be unavailable when browser privacy settings block it.
        return;
    }
}

function escapeHtml(value) {
    const element = document.createElement("div");
    element.textContent = value;
    return element.innerHTML;
}

function renderAdoptionRecords() {
    const container = document.getElementById("adoption-records");
    if (!container) {
        return;
    }

    const records = getAdoptionRecords();
    if (records.length === 0) {
        container.innerHTML = "<p class=\"records-empty\">No pets have been recorded as adopted yet.</p>";
        return;
    }

    container.innerHTML = `
        <div class="records-list">
            ${records.map((record) => `
                <article class="record-card">
                    <strong>${escapeHtml(record.pet)}</strong>
                    <p>Adopter: ${escapeHtml(record.fullname)}</p>
                    <p>Date: ${escapeHtml(new Date(record.adoptionDate).toLocaleString())}</p>
                </article>
            `).join("")}
        </div>
    `;
}

function adoptPet(petName) {
    alert("You have selected " + petName +
        "! Please complete the adoption application.");

    const petSelect = document.getElementById("pet");
    if (petSelect) {
        petSelect.value = petName;
    }

    const adoptionSection = document.getElementById("adoption");
    if (adoptionSection) {
        adoptionSection.scrollIntoView({ behavior: "smooth" });
    }
}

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
            } else if (status) {
                status.textContent = "Submission failed. Please try again.";
            }
        } catch (error) {
            if (status) {
                status.textContent = "Network error. Please try again.";
            }
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Send message";
        }
    });
}

const adoptionForm = document.getElementById("adoptionForm");

if (adoptionForm) {
    adoptionForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const pet = document.getElementById("pet").value;
        const adoptionDate = new Date().toISOString();

        saveAdoptionRecord({
            fullname,
            email,
            phone,
            pet,
            adoptionDate
        });

        const message = document.getElementById("message");
        if (message) {
            message.textContent =
                "Thank you, " + fullname +
                "! Your application to adopt " + pet +
                " has been received and recorded.";
            message.style.color = "green";
        }

        adoptionForm.reset();
        renderAdoptionRecords();
    });
}

renderAdoptionRecords();
