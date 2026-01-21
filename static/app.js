async function fetchResidents() {
  const response = await fetch("/residents");
  const residents = await response.json();
  renderResidents(residents);
}

function renderResidents(residents) {
  const tbody = document.getElementById("residentsTableBody");
  tbody.innerHTML = "";

  for (const r of residents) {
    const tr = document.createElement("tr");

    const notesText =
      (r.notes === null || r.notes === undefined || r.notes === "") ? "—" : r.notes;

    tr.innerHTML = `
      <td>${r.id}</td>
      <td>${r.firstName} ${r.lastName}</td>
      <td>${r.hall}</td>
      <td>${r.roomNumber}</td>
      <td class="row-note">${notesText}</td>
      <td>
        <button data-id="${r.id}" class="delete-btn">Delete</button>
      </td>
    `;

    tbody.appendChild(tr);
  }

  const deleteButtons = document.querySelectorAll(".delete-btn");
  for (const btn of deleteButtons) {
    btn.addEventListener("click", async (event) => {
      const id = event.target.getAttribute("data-id");
      await deleteResident(id);
    });
  }
}


function setMessage(text, type) {
  const messageDiv = document.getElementById("message");
  messageDiv.textContent = text;

  messageDiv.className = "";
  if (type === "error") messageDiv.classList.add("error");
  if (type === "success") messageDiv.classList.add("success");
}

async function handleFormSubmit(event) {
  event.preventDefault(); // stops the page from refreshing

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const hall = document.getElementById("hall").value.trim();
  const roomNumber = document.getElementById("roomNumber").value.trim();
  const notes = document.getElementById("notes").value.trim();

  const payload = {
    firstName,
    lastName,
    hall,
    roomNumber,
    notes: notes === "" ? null : notes
  };

  const response = await fetch("/residents", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    setMessage(err.error || "Something went wrong adding the resident.", "error");
    return;
  }

  // If POST worked:
  setMessage("Resident added!", "success");

  // Clear the form
  document.getElementById("residentForm").reset();

  // Refresh list
  await fetchResidents();
}

document.getElementById("residentForm").addEventListener("submit", handleFormSubmit);

async function deleteResident(id) {
  const ok = confirm(`Are you sure you want to delete resident #${id}?`);
  if (!ok) return;

  const response = await fetch(`/residents/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    setMessage(err.error || "Failed to delete resident.", "error");
    return;
  }

  setMessage(`Resident #${id} deleted.`, "success");
  await fetchResidents();
}


// Load residents on page load
fetchResidents();
