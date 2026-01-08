/* ========================================
   EmailJS Configuration for EasyTech
   ======================================== */

"use strict";

// ========== EmailJS Configuration ==========
const EmailJSConfig = {
  // TODO: Replace these with your actual EmailJS credentials
  // Get them from https://dashboard.emailjs.com/

  publicKey: "Bi68EXRE9gVooKpX2", // Your EmailJS Public Key
  serviceId: "service_6e3a95l", // Your EmailJS Service ID
  templateId: "template_z2t9ume", // Your EmailJS Template ID

  // Initialize EmailJS
  init() {
    if (typeof emailjs !== "undefined") {
      emailjs.init(this.publicKey);
      console.log("%cEmailJS initialized successfully", "color: #28a745; font-weight: bold;");
    } else {
      console.error("EmailJS library not loaded");
    }
  },

  // Send email using EmailJS
  sendEmail(formData) {
    return new Promise((resolve, reject) => {
      if (typeof emailjs === "undefined") {
        reject(new Error("EmailJS library not loaded"));
        return;
      }

      // Template parameters - these should match your EmailJS template variables
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        subject: formData.subject || "رسالة من موقع EasyTech",
        message: formData.message,
        to_email: "sa.zizo123sa@gmail.com", // Your receiving email
        reply_to: formData.email,
      };

      emailjs
        .send(this.serviceId, this.templateId, templateParams)
        .then((response) => {
          console.log("Email sent successfully!", response);
          resolve(response);
        })
        .catch((error) => {
          console.error("Failed to send email:", error);
          reject(error);
        });
    });
  },
};

// Initialize EmailJS when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  EmailJSConfig.init();
});

// Export for use in other files
window.EmailJSConfig = EmailJSConfig;
