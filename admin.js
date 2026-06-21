const topAddLeadBtn =
    document.getElementById("topAddLeadBtn");
const followUpBtn =
    document.getElementById("followUpBtn");

const followUpsContainer =
    document.getElementById("followUpsContainer");

const exportBtn =
    document.getElementById("exportBtn");

const reportBtn =
    document.getElementById("reportBtn");

const reportModal =
    document.getElementById("reportModal");

const reportContent =
    document.getElementById("reportContent");

const closeModal =
    document.getElementById("closeModal");
const followUpModal =
    document.getElementById("followUpModal");

const followLeadName =
    document.getElementById("followLeadName");

const followDate =
    document.getElementById("followDate");

const followTime =
    document.getElementById("followTime");

const saveFollowBtn =
    document.getElementById("saveFollowBtn");

const cancelFollowBtn =
    document.getElementById("cancelFollowBtn");
const addLeadBtn = document.getElementById("addLeadBtn");
const leadTable = document.getElementById("leadTable");
const totalLeads = document.getElementById("totalLeads");
const leadModal = document.getElementById("leadModal");
const leadName = document.getElementById("leadName");
const leadStatus = document.getElementById("leadStatus");

const saveLeadBtn = document.getElementById("saveLeadBtn");
const cancelLeadBtn = document.getElementById("cancelLeadBtn");


addLeadBtn.addEventListener("click", () => {

    leadModal.style.display = "flex";

});
topAddLeadBtn.addEventListener("click", () => {

    leadModal.style.display = "flex";

});
saveLeadBtn.addEventListener("click", () => {

    const name = leadName.value;

    if(!name) return;

    const status = leadStatus.value;

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>
            <span class="status ${status.toLowerCase()}">
                ${status}
            </span>
        </td>
    `;

    leadTable.appendChild(row);

    totalLeads.textContent =
        parseInt(totalLeads.textContent) + 1;

    leadModal.style.display = "none";

    leadName.value = "";

});
cancelLeadBtn.addEventListener("click", () => {

    leadModal.style.display = "none";

});
followUpBtn.addEventListener("click", () => {

    followUpModal.style.display = "flex";

});
saveFollowBtn.addEventListener("click", () => {

    const name = followLeadName.value;

    const date = followDate.value;

    const time = followTime.value;

    if(!name || !date || !time) return;

    const card =document.createElement("div");

    card.className = "follow-card";

    card.innerHTML = `
        <h3>📞 ${name}</h3>
        <p>${date} • ${time}</p>
    `;

    followUpsContainer.appendChild(card);

    followUpModal.style.display = "none";

    followLeadName.value = "";
    followDate.value = "";
    followTime.value = "";

});
cancelFollowBtn.addEventListener("click", () => {

    followUpModal.style.display = "none";

});
exportBtn.addEventListener("click", () => {

    let csv = "Name,Status\n";

    const rows = leadTable.querySelectorAll("tr");

    rows.forEach((row, index) => {

        if(index === 0) return;

        const cols = row.querySelectorAll("td");

        if(cols.length > 0){

            const name = cols[0].innerText;
            const status = cols[1].innerText;

            csv += `${name},${status}\n`;
        }

    });

    const blob = new Blob([csv], { type: "text/csv" });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = "leads.csv";

    a.click();

    URL.revokeObjectURL(url);

});

reportBtn.addEventListener("click", () => {

    const total = totalLeads.textContent;

    const followUps =
        document.querySelectorAll(".follow-card").length;

    const date =
        new Date().toLocaleDateString();

    reportContent.innerHTML = `
        <p><strong>Total Leads:</strong> ${total}</p>

        <p><strong>Upcoming Follow-Ups:</strong> ${followUps}</p>

        <p><strong>Generated On:</strong> ${date}</p>
    `;

    reportModal.style.display = "flex";

});

closeModal.addEventListener("click", () => {

    reportModal.style.display = "none";

});