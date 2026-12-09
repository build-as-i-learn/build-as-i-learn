// Opens the next page without sending anything you typed.
// The browser still checks "required" and email format first.
document.querySelectorAll('form').forEach(function (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    window.location.href = form.getAttribute('action');
  });
});
