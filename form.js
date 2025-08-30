function validateForm() {
  const nameInput = document.getElementById('name');
  const errorMessage = document.getElementById('error-message');
  
  if (nameInput.value.trim() === "") {
    errorMessage.textContent = "Name is required!";
    errorMessage.style.color = "red";
    return false;
  } else {
    errorMessage.textContent = "";
    return true;
  }
}