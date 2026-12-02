$(document).ready(function () {
  // Show or hide the navigation menu on smaller screens.
  $(".menu-toggle").click(function () {
    $(".nav-links").toggleClass("open");
  });

  // Automatically display the current year in the footer.
  $("#year").text(new Date().getFullYear());
});
