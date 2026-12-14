const ADOPTION_RECORDS_KEY = "pawHavenAdoptionRecords";

function getAdoptionRecords() {
    const storedRecords = localStorage.getItem(ADOPTION_RECORDS_KEY);
    if (!storedRecords) {
        return [];
    }

    const records = JSON.parse(storedRecords);
    if (!Array.isArray(records)) {
        throw new TypeError("Adoption records must be stored as an array.");
    }

    return records;
}

function saveAdoptionRecord(record) {
    const records = getAdoptionRecords();
    records.unshift(record);
    localStorage.setItem(ADOPTION_RECORDS_KEY, JSON.stringify(records));
}

function escapeHtml(value) {
    const element = document.createElement("div");
    element.textContent = value;
    return element.innerHTML;
}

function renderAdminRecords() {
    const container = document.getElementById("admin-records");
    if (!container) {
        return;
    }

    const count = document.getElementById("admin-record-count");
    try {
        const records = getAdoptionRecords();
        if (count) {
            count.textContent = records.length;
        }

        if (records.length === 0) {
            container.innerHTML = "<p class=\"records-empty\">No adoption applications have been submitted yet.</p>";
            return;
        }

        container.innerHTML = `
            <div class="admin-table-wrap">
                <table class="admin-table">
                    <thead>
                        <tr>
                            <th>Applicant</th>
                            <th>Contact</th>
                            <th>Pet</th>
                            <th>Housing</th>
                            <th>Reason</th>
                            <th>Submitted</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${records.map((record) => {
                            const applicant = record && typeof record === "object" ? record : {};
                            const date = new Date(applicant.adoptionDate);
                            const submitted = Number.isNaN(date.getTime())
                                ? "—"
                                : date.toLocaleString();
                            return `
                                <tr>
                                    <td>${escapeHtml(applicant.fullname || "—")}</td>
                                    <td>${escapeHtml(applicant.email || "—")}<br>${escapeHtml(applicant.phone || "")}</td>
                                    <td>${escapeHtml(applicant.pet || "—")}</td>
                                    <td>${escapeHtml(applicant.housing || "—")}</td>
                                    <td>${escapeHtml(applicant.reason || "—")}</td>
                                    <td>${escapeHtml(submitted)}</td>
                                </tr>
                            `;
                        }).join("")}
                    </tbody>
                </table>
            </div>
        `;
    } catch (error) {
        if (count) {
            count.textContent = "—";
        }
        container.innerHTML = "<p class=\"records-empty\">Unable to load applications from this browser.</p>";
    }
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
        const housing = document.getElementById("housing");
        const reason = document.getElementById("reason");
        const adoptionDate = new Date().toISOString();
        const message = document.getElementById("message");

        try {
            saveAdoptionRecord({
                fullname,
                email,
                phone,
                pet,
                housing: housing ? housing.value : "",
                reason: reason ? reason.value.trim() : "",
                adoptionDate
            });
        } catch (error) {
            if (message) {
                message.textContent =
                    "Your application could not be saved in this browser. Please try again.";
                message.style.color = "red";
            }
            return;
        }

        if (message) {
            message.textContent =
                "Thank you, " + fullname +
                "! Your application to adopt " + pet +
                " has been received and recorded.";
            message.style.color = "green";
        }

        adoptionForm.reset();
    });
}

renderAdminRecords();
