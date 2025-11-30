// ----------- DONOR REGISTER ------------
document.addEventListener("DOMContentLoaded", () => {

    const donorForm = document.getElementById("donorForm");
    const requestForm = document.getElementById("requestForm");

    // SAVE DONOR
    if (donorForm) {
        donorForm.addEventListener("submit", e => {
            e.preventDefault();

            let donor = {
                name: name.value,
                age: age.value,
                blood: blood.value,
                phone: phone.value,
                city: city.value
            };

            let donors = JSON.parse(localStorage.getItem("donors")) || [];
            donors.push(donor);

            localStorage.setItem("donors", JSON.stringify(donors));

            alert("Donor Registered Successfully!");
            donorForm.reset();
        });
    }

    // SAVE BLOOD REQUEST
    if (requestForm) {
        requestForm.addEventListener("submit", e => {
            e.preventDefault();

            let request = {
                name: rname.value,
                city: rcity.value,
                blood: rblood.value
            };

            let requests = JSON.parse(localStorage.getItem("requests")) || [];
            requests.push(request);

            localStorage.setItem("requests", JSON.stringify(requests));

            alert("Blood Request Submitted!");
            requestForm.reset();
        });
    }

    // ----------- ADMIN DISPLAY ------------
    if (document.getElementById("donorTable")) {
        loadAdminData();
    }
});

function loadAdminData() {
    let donors = JSON.parse(localStorage.getItem("donors")) || [];
    let requests = JSON.parse(localStorage.getItem("requests")) || [];

    let dTable = document.querySelector("#donorTable tbody");
    let rTable = document.querySelector("#requestTable tbody");

    // Donors
    donors.forEach((d, i) => {
        dTable.innerHTML += `
            <tr>
                <td>${d.name}</td>
                <td>${d.age}</td>
                <td>${d.blood}</td>
                <td>${d.phone}</td>
                <td>${d.city}</td>
                <td><button onclick="deleteDonor(${i})">❌</button></td>
            </tr>`;
    });

    // Requests
    requests.forEach((r, i) => {
        rTable.innerHTML += `
            <tr>
                <td>${r.name}</td>
                <td>${r.city}</td>
                <td>${r.blood}</td>
                <td><button onclick="deleteRequest(${i})">❌</button></td>
            </tr>`;
    });
}

function deleteDonor(i) {
    let donors = JSON.parse(localStorage.getItem("donors"));
    donors.splice(i, 1);
    localStorage.setItem("donors", JSON.stringify(donors));
    location.reload();
}

function deleteRequest(i) {
    let requests = JSON.parse(localStorage.getItem("requests"));
    requests.splice(i, 1);
    localStorage.setItem("requests", JSON.stringify(requests));
    location.reload();
}