/* Site configuration.
   formEndpoint: the URL that receives every form on the site (enquiries, brochure requests,
   institution and hiring briefs, contact). Fields are sent as application/x-www-form-urlencoded,
   which works with a Google Apps Script web app, Formspree, Getform or a CRM webhook.
   Leave it empty and forms show your phone number and email instead of sending. */
window.CTQ_CONFIG = {
  formEndpoint: "https://api.web3forms.com/submit"
};
