document.getElementById("leaveForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    document.getElementById("showId").textContent =
        document.getElementById("employeeId").value;

    document.getElementById("showName").textContent =
        document.getElementById("employeeName").value;

    document.getElementById("showDate").textContent =
        document.getElementById("leaveDate").value;

    document.getElementById("showReason").textContent =
        document.getElementById("leaveReason").value;

    document.getElementById("showStatus").textContent =
        document.getElementById("status").value;

    document.getElementById("resultBox").style.display =
        "block";
});