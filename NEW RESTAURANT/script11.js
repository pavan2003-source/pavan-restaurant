// Scroll to Reservation Section
function scrollToReservation() {
  document.getElementById("reservation").scrollIntoView({ behavior: "smooth" });
}

// Handle Reservation Form
document.getElementById("reservationForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("confirmation").textContent = "✅ Your table has been reserved! We’ll contact you soon.";
  this.reset();
});