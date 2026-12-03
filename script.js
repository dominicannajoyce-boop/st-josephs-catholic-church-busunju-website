const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
if (menuButton && navigation) {
  // Toggles the mobile navigation menu and updates its accessibility state.
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}
document
  .querySelectorAll(".year")
  // Displays the current year in each footer.
  .forEach((el) => (el.textContent = new Date().getFullYear()));

const recommendButton = document.querySelector("#recommend-btn");
if (recommendButton) {
  // Selects a ministry suggestion based on the visitor's chosen interest.
  recommendButton.addEventListener("click", () => {
    const interest = document.querySelector("#interest").value;
    const output = document.querySelector("#recommendation");
    let suggestion;
    if (interest === "mass") {
      suggestion =
        "Join us for worship, prayer and community at our Sunday Masses.All are welcome to attend and participate in the celebration of the Eucharist..";
    } else if (interest === "baptism") {
      suggestion =
        "Prepare for the sacrament of baptism with guidance, support and resources for parents and godparents.";
    } else if (interest === "confessions") {
      suggestion =
        "A time for reflection, repentance, and receiving God's forgiveness.";
    } else if (interest === "weddings") {
      suggestion =
        "Prepare for your special day with guidance, support and resources for couples.";
    } else if (interest === "funeral") {
      suggestion =
        "A time for reflection, repentance, and receiving God's forgiveness.";
    } else if (interest === "prayer") {
      suggestion =
        "Share your prayer requests with our community and receive support and intercession from fellow parishioners.";
    } else if (interest === "donation") {
      suggestion =
        "Support the mission and ministries of St. Joseph's Catholic Church Busunju through your generous contributions.";
    } else if (interest === "Online") {
      suggestion =
        " Join us for live-streamed Masses and other spiritual gatherings.";
    } else if (interest === "children") {
      suggestion =
        "Start with Kids & Families. Send us a message and we will connect you with the ministry leader.";
    } else if (interest === "youth") {
      suggestion =
        "Youth Community could be a great first step. Ask us about the next youth gathering.";
    } else if (interest === "helping") {
      suggestion =
        "Community Care is a meaningful place to serve. Tell us what skills or time you can offer.";
    } else if (interest === "music") {
      suggestion =
        "Explore Music & Worship. Let us know whether you sing, play an instrument or enjoy technical support.";
    } else {
      suggestion =
        "Please choose an interest first so we can suggest a useful next step.";
    }
    output.textContent = suggestion;
  });
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const status = document.querySelector("#form-status");
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const recipientEmail = "info@stjosephchurch.com";
  // Sends the contact form and displays the submission result.
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    submitButton.disabled = true;
    status.textContent = "Sending your message…";
    const formData = new FormData(contactForm);
    formData.append(
      "_subject",
      "New message from St. Joseph's Catholic Church Busunju website",
    );
    formData.append("_template", "table");
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`,
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        },
      );
      const result = await response.json();
      if (response.ok && result.success) {
        contactForm.reset();
        status.textContent =
          "Thank you! Your message has been sent. The church will be in touch.";
      } else {
        status.textContent =
          "Sorry, the message could not be sent. Please try again or contact the church directly.";
      }
    } catch (error) {
      status.textContent =
        "There was a connection problem. Please check your internet and try again.";
    } finally {
      submitButton.disabled = false;
    }
  });
}

const topicSelect = document.querySelector("#topic");
if (topicSelect) {
  const params = new URLSearchParams(window.location.search);
  if (params.has("interest")) topicSelect.value = "Joining a ministry";
}
