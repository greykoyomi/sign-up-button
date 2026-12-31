const form = document.querySelector("form");

function handleSubmit(event) {
  // Stops the page from refreshing when submitted
  event.preventDefault();

  
  // Grab the values from the input fields
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const phone = document.getElementById("phone").value;

  // Do something with the data
  console.log("Form Submitted!");
  console.log("Name:", name);
  console.log("Age:", age);
  console.log("Phone:", phone);

  alert(`Thank you, ${name}! Your form has been submitted.`);
  
  // Optional: clears the form fields after submitting
  form.reset();
}

// Listen for the form submission and trigger the function
form.addEventListener("submit", handleSubmit);
