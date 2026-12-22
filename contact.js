// The support email shown on the support page and privacy policy.
// To change it, edit this one line.
var SUPPORT_EMAIL = "craig@royalcityfitness.com";

document.querySelectorAll(".support-email").forEach(function (a) {
  a.href = "mailto:" + SUPPORT_EMAIL;
  a.textContent = SUPPORT_EMAIL;
});
