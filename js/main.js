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

  // Stills carousel: swipe or scroll sideways; the arrows move it one image at a time.
  var track = document.querySelector("[data-stills-track]");
  if (track) {
    var buttons = document.querySelectorAll("[data-stills]");
    var step = function () { var li = track.querySelector("li"); return li ? li.getBoundingClientRect().width + 16 : track.clientWidth; };
    var sync = function () {
      var max = track.scrollWidth - track.clientWidth - 2;
      buttons.forEach(function (b) { b.disabled = b.getAttribute("data-stills") === "-1" ? track.scrollLeft <= 2 : track.scrollLeft >= max; });
    };
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        var smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        track.scrollBy({ left: Number(b.getAttribute("data-stills")) * step(), behavior: smooth ? "smooth" : "auto" });
      });
    });
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    sync();
  }

  // Only one film plays at a time.
  var films = document.querySelectorAll(".film video");
  films.forEach(function (v) {
    v.addEventListener("play", function () { films.forEach(function (o) { if (o !== v) o.pause(); }); });
  });
})();
