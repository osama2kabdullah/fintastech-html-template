document.addEventListener("DOMContentLoaded", function () {

  const links = document.querySelectorAll('a[href="#signup"]');
  const popup = document.getElementById("signupPopup");

  if (!popup) return;

  const overlay = popup.querySelector(".signup-overlay");
  const closeBtn = popup.querySelector(".signup-close");

  // -------------------
  // Functions
  // -------------------

  function openPopup(pushHash = true) {
    popup.classList.add("active");
    document.body.style.overflow = "hidden";

    // add #signup to address bar
    if (pushHash && window.location.hash !== "#signup") {
      history.pushState(null, "", "#signup");
    }
  }

  function closePopup(removeHash = true) {
    popup.classList.remove("active");
    document.body.style.overflow = "";

    // remove hash from address bar
    if (removeHash && window.location.hash === "#signup") {
      history.pushState("", document.title, window.location.pathname + window.location.search);
    }
  }

  // -------------------
  // Link clicks
  // -------------------

  links.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      openPopup();
    });
  });

  // -------------------
  // Close events
  // -------------------

  if (overlay) overlay.addEventListener("click", () => closePopup());
  if (closeBtn) closeBtn.addEventListener("click", () => closePopup());

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closePopup();
  });

  // -------------------
  // Handle browser back/forward
  // -------------------

  window.addEventListener("hashchange", function () {
    if (window.location.hash === "#signup") {
      openPopup(false);
    } else {
      closePopup(false);
    }
  });

  // open if page loads with #signup
  if (window.location.hash === "#signup") {
    openPopup(false);
  }

});