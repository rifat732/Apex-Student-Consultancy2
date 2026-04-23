function updateTime() {
    const options = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
    const zones = { uk: "Europe/London", usa: "America/New_York", canada: "America/Toronto", aus: "Australia/Sydney", ger: "Europe/Berlin", nz: "Pacific/Auckland" };
    for (let id in zones) {
        let el = document.getElementById(id);
        if (el) el.innerText = new Date().toLocaleTimeString('en-US', { ...options, timeZone: zones[id] });
    }
}
setInterval(updateTime, 1000); updateTime();
$(document).ready(function() {
    $("#form").on("submit", function(e) {
        e.preventDefault(); alert("Message Sent!");
    });
});
