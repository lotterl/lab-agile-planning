/* Deployment settings. Edit this file when the app is installed inside the Immersive Learning LMS.
   Nothing secret belongs here: the learner's session token arrives in the launch link, not in this file. */
window.PEAK_READER_CONFIG = {
  appId: 'peak-reader',
  lms: {
    // Full URL the app should POST progress events to. Leave empty to run stand-alone (progress stays on the device).
    endpoint: '',
    // Origin of the LMS page when the app is embedded in an iframe, e.g. 'https://lms.example.co.za'.
    // When set, every event is also sent to the parent page with postMessage. Leave empty to switch this off.
    parentOrigin: '',
    // Hide the built-in teacher dashboard and the learner picker when learners always arrive from the LMS.
    lmsOnly: false
  }
};
