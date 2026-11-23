var navItems = document.querySelectorAll("ul li");
var navList = document.getElementById("myList");
var modal = document.getElementById("modal-container");
var modal2Content = document.getElementById("modal-content");
var modal2 = document.getElementById("modal-container2");
var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var nameErrorMsg = document.getElementById("nameError");
var emailErrorMsg = document.getElementById("emailError");
var getStartedBtn = document.querySelectorAll(".getStarted-btn");
var successMsg = document.getElementById("success-msg");
var formView = document.getElementById("form-view");
var modalTitle = document.getElementById("modal-title");
var explorBtn = document.getElementById("explore-btn");
var modalDescription = document.getElementById("modal-description");
const video = document.querySelector("video");
const form = document.querySelector("form");
var closeModalIcon = document.getElementById("modal-close");
var closeModal2Icon = document.getElementById("modal2-close");
var planButtons = document.querySelectorAll("[data-plan]");
const secondBtn = document.querySelectorAll(".watch-btn");
const defaultTitle = "Start with SkyTrack";
const defaultDescription = "Get a preview of a more organized workflow.";

var menuIcon = document.getElementsByClassName("menu-icon");
var closeIcon = document.getElementsByClassName("x-icon");
navItems.forEach((e) => {
  e.addEventListener("click", () => {
    navItems.forEach((ele) => {
      ele.classList.remove("active");
    });
    e.classList.add("active");
    if (window.innerWidth <= 768) {
      navList.classList.add("is-closed");
      closeIcon[0].classList.remove("x-icon-show");
      menuIcon[0].classList.remove("is-hidden");
    }
  });
});

menuIcon[0].addEventListener("click", () => {
  navList.classList.remove("is-closed");
  menuIcon[0].classList.add("is-hidden");
  closeIcon[0].classList.add("x-icon-show");

  navList.classList.add("is-open");
});
closeIcon[0].addEventListener("click", () => {
  navList.classList.add("is-closed");
  closeIcon[0].classList.remove("x-icon-show");
  menuIcon[0].classList.remove("is-hidden");
});

function closeModal(videoModal) {
  document.body.classList.remove("modal-open");

  if (videoModal) {
    modal.classList.remove("slide-down");

    video.pause();
    video.currentTime = 0;
  } else {
    modal2.classList.remove("slide-down");
    ResetForm();
  }
}

secondBtn.forEach((e) =>
  e.addEventListener("click", () => {
    document.body.classList.add("modal-open");
    modal.classList.add("slide-down");
    video.play();
  }),
);
getStartedBtn.forEach((e) =>
  e.addEventListener("click", () => {
    document.body.classList.add("modal-open");
    modal2.classList.add("slide-down");
    modalTitle.textContent = defaultTitle;
    modalDescription.textContent = defaultDescription;
  }),
);

closeModalIcon.addEventListener("click", () => closeModal(true));
closeModal2Icon.addEventListener("click", () => closeModal(false));

[modal, modal2].forEach((ele) => {
  ele.addEventListener("click", (e) => {
    if (e.target === ele) {
      closeModal(ele === modal);
    }
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (modal.classList.contains("slide-down")) {
      closeModal(true);
    }
    if (modal2.classList.contains("slide-down")) {
      closeModal(false);
    }
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (nameInput.value.trim().length < 3) {
    nameErrorMsg.textContent = "Name should be at least 3 characters.";
    nameErrorMsg.classList.add("show");
    nameInput.style.borderColor = "#ff4d4d";
  } else {
    nameErrorMsg.textContent = "";
    nameErrorMsg.classList.remove("show");
    nameInput.style.borderColor = "#245B47";
  }
  if (!emailInput.validity.valid) {
    emailErrorMsg.textContent = "Please enter a valid email address.";
    emailErrorMsg.classList.add("show");
    emailInput.style.borderColor = "#ff4d4d";
  } else {
    emailErrorMsg.textContent = "";
    emailErrorMsg.classList.remove("show");
    emailInput.style.borderColor = "#245B47";
  }
  if (emailInput.validity.valid && nameInput.value.trim().length > 2) {
    successMsg.removeAttribute("hidden");
    form.setAttribute("hidden", true);
    formView.hidden = true;
  }
});

explorBtn.addEventListener("click", () => {
  closeModal(false);
  document.querySelector("#Features").scrollIntoView({ behavior: "smooth" });
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navList.classList.remove("is-closed");
    navList.classList.remove("is-open");
    closeIcon[0].classList.remove("x-icon-show");
    menuIcon[0].classList.remove("is-hidden");
  }
});
function ResetForm() {
  form.hidden = false;
  formView.hidden = false;
  successMsg.hidden = true;
  nameErrorMsg.textContent = "";
  nameErrorMsg.classList.remove("show");
  nameInput.style.borderColor = "";
  nameInput.value = "";
  emailErrorMsg.textContent = "";
  emailErrorMsg.classList.remove("show");
  emailInput.style.borderColor = "";
  emailInput.value = "";
  successMsg.setAttribute("hidden", true);
}

planButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const newTitle = btn.dataset.plan;
    const newDescription = btn.dataset.description;
    modalTitle.textContent = `Start With ${newTitle}`;
    modalDescription.textContent = newDescription;
    document.body.classList.add("modal-open");
    modal2.classList.add("slide-down");
  });
});
