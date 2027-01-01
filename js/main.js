// FrameLease: fills in the contact settings from js/config.js.
(function () {
  var S = window.SITE_SETTINGS || {};
  var isSet = function (v) { return typeof v === "string" && v.trim() !== ""; };

  document.querySelectorAll("[data-setting]").forEach(function (el) {
    var v = S[el.getAttribute("data-setting")];
    if (isSet(v)) el.textContent = v;
  });
  if (isSet(S.phoneDial)) {
    document.querySelectorAll('[data-link="tel"]').forEach(function (a) { a.href = "tel:" + S.phoneDial.replace(/\s+/g, ""); });
  }
  if (isSet(S.enquiryEmail)) {
    document.querySelectorAll('[data-link="enquiryEmail"]').forEach(function (a) {
      a.href = a.getAttribute("href").replace("ENQUIRY_EMAIL", S.enquiryEmail);
    });
  }
  // Details that aren't set yet stay hidden, so no placeholders show on the live site.
  document.querySelectorAll("[data-needs]").forEach(function (el) {
    if (isSet(S[el.getAttribute("data-needs")])) el.hidden = false;
  });
  var anyContact = isSet(S.phoneDial) || isSet(S.enquiryEmail);
  document.querySelectorAll("[data-contact-soon]").forEach(function (el) { el.hidden = anyContact; });
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
