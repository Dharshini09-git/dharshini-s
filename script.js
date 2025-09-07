// Function to toggle sections
function showSection(sectionId) {
  // Hide all sections
  const sections = document.querySelectorAll(".card");
  sections.forEach(section => section.classList.remove("active"));

  // Show selected section
  document.getElementById(sectionId).classList.add("active");
}