// 1. Find the elements in the HTML page by their ID
const openModalButton = document.getElementById("open-modal-btn");
const closeModalButton = document.getElementById("close-modal-btn");
const contactModal = document.getElementById("contact-modal");

// 2. Open the modal when the user clicks the "Contattaci" button
openModalButton.addEventListener("click", function () {
  contactModal.classList.add("is-open");
});

// 3. Close the modal when the user clicks the "Chiudi" button
closeModalButton.addEventListener("click", function () {
  contactModal.classList.remove("is-open");
});
