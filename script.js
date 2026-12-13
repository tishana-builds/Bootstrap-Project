document.getElementById('tripForm').addEventListener('submit', function(event) {
  event.preventDefault();
  const name = document.getElementById('fullName').value.trim();
  document.getElementById('formMessage').textContent =
    `Thank you${name ? ', ' + name : ''}! Your sample enquiry has been recorded on this page. This demo does not send emails.`;
  this.reset();
});