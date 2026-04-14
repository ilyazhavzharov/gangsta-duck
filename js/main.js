/* ================= PRELOADER ================= */

let percent = 0;

const percentEl = document.getElementById("preloaderPercent");
const needle = document.getElementById("needle");
const preloader = document.getElementById("preloader");

const startAngle = -120;
const endAngle = 120;

const loading = setInterval(() => {
  percent += Math.floor(Math.random() * 4) + 1;
  if (percent > 100) percent = 100;

  if (percentEl) percentEl.textContent = percent + "%";

  const angle = startAngle + (percent / 100) * (endAngle - startAngle);
  if (needle) {
    needle.style.transform = `translate(-50%, -100%) rotate(${angle}deg)`;
  }

  if (percent === 100) {
    clearInterval(loading);
    setTimeout(() => {
      if (preloader) {
        preloader.style.opacity = "0";
        preloader.style.transition = "0.4s";
        setTimeout(() => preloader.remove(), 400);
      }
    }, 300);
  }
}, 70);

window.addEventListener("load", () => {
  percent = 100;
});

/* ================= BURGER MENU ================= */

const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");

if (burger && mobileMenu) {
  burger.addEventListener("click", (e) => {
    e.preventDefault();
    burger.classList.toggle("active");
    mobileMenu.classList.toggle("active");
    document.body.classList.toggle("menu-open");
  });

  document.querySelectorAll(".mobile-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      burger.classList.remove("active");
      mobileMenu.classList.remove("active");
      document.body.classList.remove("menu-open");
    });
  });

  mobileMenu.addEventListener("click", (e) => {
    if (e.target === mobileMenu) {
      burger.classList.remove("active");
      mobileMenu.classList.remove("active");
      document.body.classList.remove("menu-open");
    }
  });
}

/* ================= FAQ ================= */

document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    if (item) item.classList.toggle("active");
  });
});

/* ================= SLIDERS (🔥 ГЛАВНОЕ) ================= */

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".slider").forEach((slider) => {
    const track = slider.querySelector(".slider__track");
    const items = slider.querySelectorAll(".slider__item");
    const prev = slider.querySelector(".slider__btn--prev");
    const next = slider.querySelector(".slider__btn--next");
    const viewport = slider.querySelector(".slider__viewport");

    if (!track || !items.length || !prev || !next || !viewport) return;

    let offset = 0;

    const getGap = () => {
      const styles = window.getComputedStyle(track);
      return parseInt(styles.columnGap || styles.gap || 0);
    };

    const getStep = () => {
      return items[0].offsetWidth + getGap();
    };

    const getMaxOffset = () => {
      return track.scrollWidth - viewport.offsetWidth;
    };

    const updateButtons = () => {
      prev.classList.toggle("disabled", offset <= 0);
      next.classList.toggle("disabled", offset >= getMaxOffset() - 1);
    };

    next.addEventListener("click", () => {
      if (next.classList.contains("disabled")) return;
      offset = Math.min(offset + getStep(), getMaxOffset());
      track.style.transform = `translateX(-${offset}px)`;
      updateButtons();
    });

    prev.addEventListener("click", () => {
      if (prev.classList.contains("disabled")) return;
      offset = Math.max(offset - getStep(), 0);
      track.style.transform = `translateX(-${offset}px)`;
      updateButtons();
    });

    window.addEventListener("resize", () => {
      offset = Math.min(offset, getMaxOffset());
      track.style.transform = `translateX(-${offset}px)`;
      updateButtons();
    });

    updateButtons();
  });
});

/* ================= TELEGRAM FORM ================= */

document.addEventListener("DOMContentLoaded", () => {
  const TOKEN = "8354474008:AAHFcOsun6hvifhXJlb7KFnJM8ME8L2EUBM";
  const CHAT_ID = "769201469";
  const URL = `https://api.telegram.org/bot${TOKEN}/sendMessage`;

  const form = document.getElementById("tg-form");
  if (!form) return;

  const modal = document.getElementById("thanksModal");
  const closeBtn = document.getElementById("thanksClose");

  const nameInput = form.querySelector('[name="name"]');
  const phoneInput = form.querySelector('[name="phone"]');

  nameInput.addEventListener("input", () => {
    nameInput.value = nameInput.value.replace(/[^A-Za-zА-Яа-яЁёІіЇїЄє\s]/g, "");
  });

  phoneInput.addEventListener("input", () => {
    phoneInput.value = phoneInput.value.replace(/[^0-9+()\-]/g, "");
  });

  const openModal = () => {
    modal.classList.add("active");
    document.body.classList.add("no-scroll");
  };

  const closeModal = () => {
    modal.classList.remove("active");
    document.body.classList.remove("no-scroll");
  };

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const message = form.message.value.trim();

    if (!isPhoneValid(phone)) return;

    const text = `📩 Новая заявка
👤 ${name}
📞 ${phone}
💬 ${message || "—"}`;

    fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text }),
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        form.reset();
        openModal();
      })
      .catch(() => alert("Ошибка отправки"));
  });
});

const isPhoneValid = (phone) => {
  return phone.replace(/\D/g, "").length === 10;
};

/* ================= SECTION ANIMATION ================= */

const sections = document.querySelectorAll(".section__animation");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("section__animation--visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    rootMargin: "0px 0px -150px 0px",
    threshold: 0,
  },
);

document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".reviews-slider");
  if (!slider) return;

  const track = slider.querySelector(".reviews-track");
  const items = slider.querySelectorAll(".reviews-item");
  const prev = slider.querySelector(".reviews-btn--prev");
  const next = slider.querySelector(".reviews-btn--next");

  let offset = 0;

  const getStep = () => {
    return items[0].offsetWidth + 20;
  };

  const updateButtons = () => {
    const maxOffset =
      track.scrollWidth - slider.querySelector(".reviews-viewport").offsetWidth;
    prev.classList.toggle("disabled", offset <= 0);
    next.classList.toggle("disabled", offset >= maxOffset);
  };

  next.addEventListener("click", () => {
    const maxOffset =
      track.scrollWidth - slider.querySelector(".reviews-viewport").offsetWidth;
    offset = Math.min(offset + getStep(), maxOffset);
    track.style.transform = `translateX(-${offset}px)`;
    updateButtons();
  });

  prev.addEventListener("click", () => {
    offset = Math.max(offset - getStep(), 0);
    track.style.transform = `translateX(-${offset}px)`;
    updateButtons();
  });

  updateButtons();
});

sections.forEach((section) => observer.observe(section));
