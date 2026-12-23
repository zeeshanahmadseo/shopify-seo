const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
}
document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Submit the contact form asynchronously so visitors stay on the page
// while FormSubmit processes the enquiry.
const contactForm = document.querySelector('.contact-form:not([data-native-submit="true"])');
if (contactForm) {
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const formStatus = document.getElementById('form-status');

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitButton.disabled) return;

    const originalButtonText = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    if (formStatus) formStatus.textContent = 'Sending your message...';

    try {
      const formData = new FormData(contactForm);
      const payload = Object.fromEntries(formData.entries());
      const endpoint = contactForm.action.replace('https://formsubmit.co/', 'https://formsubmit.co/ajax/');

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (!response.ok || String(result.success) !== 'true') {
        throw new Error(result.message || 'Your message could not be submitted. Please try again.');
      }

      window.location.href = 'thank-you.html';
    } catch (error) {
      if (formStatus) formStatus.textContent = error.message || 'Something went wrong. Please try again.';
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonText;
    }
  });
}
