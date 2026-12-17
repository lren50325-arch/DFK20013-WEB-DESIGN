// 1. Select HTML elements from the page
const contactForm = document.getElementById("contactForm");
const messageBox = document.getElementById("formMessage");
const resetBtn = document.querySelector(".btn-reset");

// 2. Listen for when the user clicks "Send Message"
contactForm.addEventListener("submit", function (event) {
// Prevent the browser from reloading the page
event.preventDefault();

// Read and trim extra spaces from input values
const fullname = document.getElementById("fullname").value.trim();
const email = document.getElementById("email").value.trim();
const purposeSelect = document.getElementById("purpose");
const purposeText = purposeSelect.options[purposeSelect.selectedIndex].text;
const message = document.getElementById("message").value.trim();
const phone = document.getElementById("phone").value.trim();

 // Clear previous message styling
messageBox.className = "";

 // Check 1: Required fields must not be empty
if (fullname === "" || email === "" || message === "" || phone === "") {
messageBox.textContent = "Please fill in your full name, email, phone and message.";
messageBox.className = "msg-error";
return;
}

 // Check 2: Basic email format validation
if (!email.includes("@") || !email.includes(".")) {
messageBox.textContent = "Please enter a valid email address (e.g.,name@email.com).";
messageBox.className = "msg-error";
return;
}

// Check 3: Minimum message length
if (message.length < 10) {
messageBox.textContent = "Your message must be at least 10 characters long.";
messageBox.className = "msg-error";
return;
}

// Check 4: Phone number validation

if (phone !== "") {
  const digitsOnly = phone.replace(/-/g, "");
  if (!/^[0-9-]+$/.test(phone) || digitsOnly.length < 9 || digitsOnly.length > 12) {
    messageBox.textContent = "Please enter a valid phone number (9-12 digits).";
    messageBox.className = "msg-error";
    return;
  }
}

// Success: Show confirmation message and clear the form
messageBox.textContent = `Thank you, ${fullname}! Your "${purposeText}" message has been received.`;
messageBox.className = "msg-success";
contactForm.reset();
})

// 3. Clear the feedback message when clicking "Clear Form"
resetBtn.addEventListener("click",function() {
messageBox.textContent = "";
messageBox.className = "";
});

// Live Character Counter
const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");

messageInput.addEventListener("input", function () {
  charCount.textContent = `${messageInput.value.length} / 300 characters`;
});
