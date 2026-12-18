$(document).ready(function () {
  // Escape text so anything typed in the form is shown safely
  function esc(v) {
    return $("<div>").text(v || "").html();
  }

  function makeId() {
    return "NTA" + new Date().getFullYear() + Math.random().toString(36).substring(2, 10).toUpperCase();
  }

  $("#examForm").on("submit", function (e) {
    e.preventDefault();

    if (!$("#declaration").is(":checked")) {
      alert("Please accept the declaration before submitting.");
      return;
    }

    const mobile = $("#mobile").val().trim();
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      alert("Please enter a valid 10-digit Indian mobile number starting with 6-9.");
      return;
    }

    const data = {
      applicationId: makeId(),
      fullName: $("#fullName").val().trim(),
      dob: $("#dob").val(),
      gender: $("#gender").val(),
      mobile: mobile,
      email: $("#email").val().trim(),
      city: $("#city").val().trim(),
      exam: $("#exam").val(),
      submittedAt: new Date().toLocaleString("en-IN")
    };

    showSuccess(data);
    $("#examForm")[0].reset();
    $("html, body").animate({ scrollTop: $("#result").offset().top - 40 }, 600);
  });

  function showSuccess(data) {
    const html = `
      <h2>Application Submitted Successfully!</h2>
      <div class="application-id">Application ID : ${esc(data.applicationId)}</div>

      <table class="result-table">
        <tr><th>Full Name</th><td>${esc(data.fullName)}</td></tr>
        <tr><th>Date of Birth</th><td>${esc(data.dob)}</td></tr>
        <tr><th>Gender</th><td>${esc(data.gender)}</td></tr>
        <tr><th>Mobile</th><td>${esc(data.mobile)}</td></tr>
        <tr><th>Email</th><td>${esc(data.email)}</td></tr>
        <tr><th>City</th><td>${esc(data.city)}</td></tr>
        <tr><th>Exam Applied</th><td><strong>${esc(data.exam)}</strong></td></tr>
        <tr><th>Submitted On</th><td>${esc(data.submittedAt)}</td></tr>
      </table>

      <p class="success-note">Please note down your Application ID for future reference.</p>
    `;
    $("#result").html(html).slideDown();
  }
});
