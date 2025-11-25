const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});




/* ============================================
   SWIPER SLIDERS
============================================ */
var img = new Swiper(".imageSwiper", {
    loop: true,
    autoplay: { delay: 2500 },
    speed: 900,
});

var txt = new Swiper(".textSwiper", {
    loop: true,
    autoplay: { delay: 2500 },
    speed: 900,
});

img.controller.control = txt;
txt.controller.control = img;



/* ============================================
   DARK MODE
============================================ */
const icon = document.getElementById("darkIcon");

function setDark(mode){
    if(mode === "dark"){
        document.body.classList.add("dark-mode");
        icon.classList.replace("fa-moon","fa-sun");
    } else {
        document.body.classList.remove("dark-mode");
        icon.classList.replace("fa-sun","fa-moon");
    }
}

setDark(localStorage.getItem("theme"));

document.getElementById("darkBtn").onclick = () => {
    let dark = document.body.classList.contains("dark-mode");
    localStorage.setItem("theme", dark ? "light" : "dark");
    setDark(dark ? "light" : "dark");
};



/* ============================================
   GET PATIENTS (LOCAL STORAGE)
============================================ */
function getPatients() {
    return JSON.parse(localStorage.getItem("patients")) || [];
}

function savePatients(data) {
    localStorage.setItem("patients", JSON.stringify(data));
}



/* ============================================
   ADD PATIENT FORM
============================================ */
document.getElementById("patientForm").addEventListener("submit", e => {
    e.preventDefault();

    let name = document.getElementById("pname").value.trim();
    let age = document.getElementById("page").value.trim();
    let dob = document.getElementById("pdob").value;
    let gender = document.getElementById("pgender").value;
    let disease = document.getElementById("pdisease").value.trim();
    let status = document.getElementById("pstatus").value;

    let msg = document.getElementById("msg");

    if(!name || !age || !dob || !gender || !disease || !status){
        msg.style.color = "red";
        msg.innerHTML = "⚠ Please fill all fields!";
        return;
    }

    let patients = getPatients();

    let newId = "P" + String(patients.length + 1).padStart(3, "0");

    let newPatient = {
        id: newId,
        name,
        age,
        dob,
        gender,
        disease,
        status
    };

    patients.push(newPatient);
    savePatients(patients);

    msg.style.color = "lime";
    msg.innerHTML = "✔ Patient Added Successfully!";

    e.target.reset();

    setTimeout(() => msg.innerHTML = "", 2500);

    displayResults(patients);
});



/* ============================================
   ADMIT / DISCHARGE (SEPARATE)
============================================ */
document.getElementById("admitForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("psearch").value;
    let status = document.getElementById("pstatus").value;
    let msg = document.getElementById("admitMsg");

    msg.innerHTML = `Patient <b>${name}</b> has been <b>${status}</b> successfully!`;

    setTimeout(() => msg.innerHTML = "", 3000);
});



/* ============================================
   APPOINTMENT BOOKING
============================================ */
document.getElementById("appointForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("aname").value;
    let doctor = document.getElementById("adoctor").value;
    let date = document.getElementById("adate").value;

    let msg = document.getElementById("appointMsg");

    msg.innerHTML = `Appointment booked for <b>${name}</b> with <b>${doctor}</b> on <b>${date}</b>`;
    msg.style.opacity = "1";

    setTimeout(() => { msg.style.opacity = "0"; }, 4000);
});


const fadeUpElements = document.querySelectorAll('.fade-up');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.3 });

fadeUpElements.forEach(el => observer.observe(el));




/* ============================================
   BILL GENERATION
============================================ */
document.getElementById("billForm").addEventListener("submit", e => {
    e.preventDefault();

    let name = document.getElementById("bname").value;
    let room = Number(document.getElementById("broom").value);
    let doctor = Number(document.getElementById("bdoctor").value);
    let med = Number(document.getElementById("bmedicine").value);

    if (!name || !room || !doctor || !med) {
        billMsg.style.color = "red";
        billMsg.innerHTML = "Please fill all fields!";
        return;
    }

    let total = room + doctor + med;

    billOutput.style.display = "block";
    billOutput.innerHTML = `
        <h2>Bill Details</h2>
        <p><b>Patient Name:</b> ${name}</p>
        <p><b>Room Charges:</b> ₹${room}</p>
        <p><b>Doctor Fees:</b> ₹${doctor}</p>
        <p><b>Medicine Cost:</b> ₹${med}</p>
        <hr>
        <p><b>Total Amount:</b> ₹${total}</p>
    `;

    billMsg.style.color = "lime";
    billMsg.innerHTML = "✔ Bill Generated!";

    setTimeout(() => (billMsg.innerHTML = ""), 2000);
});



/* ============================================
   SEARCH PATIENTS
============================================ */
function searchPatients() {
    let patients = getPatients();
    const searchValue = document.getElementById("searchInput").value.toLowerCase();
    const filter = document.getElementById("filterType").value;

    const results = patients.filter(p => {
        const match =
            p.name.toLowerCase().includes(searchValue) ||
            p.id.toLowerCase().includes(searchValue) ||
            p.disease.toLowerCase().includes(searchValue);

        const filterMatch =
            filter === "all" ? true : p.status.toLowerCase() === filter;

        return match && filterMatch;
    });

    displayResults(results);
}



function displayResults(data) {
    const body = document.getElementById("resultsBody");
    body.innerHTML = "";

    if (data.length === 0) {
        body.innerHTML = `<tr><td colspan="5">No Records Found</td></tr>`;
        return;
    }

    data.forEach(p => {
        body.innerHTML += `
            <tr>
                <td>${p.id}</td>
                <td>${p.name}</td>
                <td>${p.dob}</td>
                <td>${p.disease}</td>
                <td>${p.status}</td>
            </tr>
        `;
    });
}

// Load saved patients on page start
displayResults(getPatients());
// RESET all old patient records on startup
localStorage.removeItem("patients");
