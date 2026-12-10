/* Site configuration.
   formEndpoint: the URL that receives every form on the site (enquiries, brochure requests,
   institution and hiring briefs, contact). Fields are sent as application/x-www-form-urlencoded,
   which works with a Google Apps Script web app, Formspree, Getform or a CRM webhook.
   Leave it empty and forms show your phone number and email instead of sending. */
window.CTQ_CONFIG = {
  formEndpoint: "https://api.web3forms.com/submit",
  // Google Analytics 4 measurement ID (Admin > Data streams > your web stream), e.g. "G-ABC123XYZ". Empty = no analytics.
  ga4: "G-0VCNGH0ZZ2"
};
