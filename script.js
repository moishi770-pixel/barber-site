document.getElementById("sendBtn").addEventListener("click", function () {
  var name = document.getElementById("name").value;
  var phone = document.getElementById("phone").value;
  var service = document.getElementById("service").value;
  var date = document.getElementById("date").value;

  if (name === "" || phone === "" || date === "") {
    alert("נא למלא שם, טלפון ותאריך");
    return;
  }

  var message =
    "שלום, אני " +
    name +
    ". אני רוצה לקבוע תור ל" +
    service +
    " בתאריך " +
    date +
    ". הטלפון שלי: " +
    phone;

  var url = "https://wa.me/972500000000?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
});
