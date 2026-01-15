document.addEventListener('DOMContentLoaded', () => {
  const skillApps = document.querySelectorAll('.skill-app');
  const skillDetailsSections = document.querySelectorAll('.skill-details');
  const closeButtons = document.querySelectorAll('.close-details');

  skillApps.forEach((app) => {
    app.addEventListener('click', function () {
      const skillCategory = this.dataset.skillCategory; // Gets the value from data-skill-category

      // Hide all skill detail sections first
      skillDetailsSections.forEach((detail) => {
        detail.classList.add('hidden'); // Use Tailwind's hidden utility
        detail.classList.remove('active'); // Remove the active class for animation
      });

      // Show the relevant skill detail section and animate it
      const targetDetails = document.querySelector(`.skill-details.${skillCategory}-details`);
      if (targetDetails) {
        targetDetails.classList.remove('hidden'); // Make it visible
        // Small delay to allow the `display: block` to apply before transition
        setTimeout(() => {
          targetDetails.classList.add('active'); // Trigger the animation
        }, 10);
      }
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener('click', function () {
      const parentDetails = this.closest('.skill-details');
      parentDetails.classList.remove('active'); // Start the reverse animation
      // Wait for the animation to finish before hiding completely
      setTimeout(() => {
        parentDetails.classList.add('hidden');
      }, 500); // This duration should match the Tailwind transition duration (duration-500)
    });
  });
});
