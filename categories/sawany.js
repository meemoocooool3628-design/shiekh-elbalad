gsap.from(".hero-content h1", {
  y: 50,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

gsap.from(".hero-content p", {
  y: 50,
  opacity: 0,
  duration: 0.8,
  delay: 0.5,
  ease: "power3.out"
});

gsap.from(".hero-content .whatsapp-btn", {
  scale: 0.8,
  opacity: 1,
  duration: 0.6,
  delay: 0.6,
  ease: "back.out(1.7)"
});

// Animate الصورة
gsap.from(".hero-content img", {
  y: -50,          // تبدأ فوق شوية
  opacity: 0,       // تبدأ مخفية
  scale: 0.8,       // تبدأ صغيرة شوي
  duration: 1.2,
  ease: "power3.out"
});


gsap.from(".menu-item", {
  scrollTrigger: {
    trigger: ".menu-item",
    start: "top 85%",
  },
  y: 50,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".menu-card-horizontal").forEach((card) => {
  gsap.fromTo(
    card,
    { x: 50, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      clearProps: "transform" // 🔥 دي المفتاح
    }
  );
});

/* Navbar animation */
gsap.from(".navbar", {
  y: -80,
  opacity: 0,
  duration: 0.8,
  ease: "power3.out"
});

gsap.from(".logo", {
  scale: 0.5,
  opacity: 0,
  duration: 0.6,
  delay: 0.4,
  ease: "back.out(1.7)"
});

gsap.from(".nav-links li", {
  y: -20,
  opacity: 0,
  duration: 0.5,
  delay: 0.6,
  stagger: 0.15,
  ease: "power3.out"
});





const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links li");

menuToggle.addEventListener("click", () => {
  if (!navLinks.classList.contains("active")) {
    // فتح الكولابس
    navLinks.classList.add("active");

    // أنيميشن لكل لينك واحد واحد
    gsap.to(links, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.15,
      ease: "power3.out"
    });

  } else {
    // غلق الكولابس
    gsap.to(links, {
      opacity: 0,
      y: -20,
      duration: 0.3,
      stagger: 0.1,
      ease: "power3.in",
      onComplete: () => navLinks.classList.remove("active")
    });
  }
});


// Animation for categories
gsap.utils.toArray(".category-card").forEach((card) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 90%",
      toggleActions: "play none none none"
    },
    y: 50,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out"
  });
});



// cards    \\\
// منتجات الصواني
const menuItems = [
  {
    img: "..//images/image-24.jpg",
    title: "صينية  العزايم ",
    desc: "صينية العزايم مليانة طعم وريحة تخلي الكل يندهش 😋🔥 ",
    price: " 2500 جنيه"
  },
  
  {
    img: "..//images/image-25.jpg",
    title: "صينية اللمه ",
    desc: "  صينية اللمة مليانة خيرات وطعم يجمع الناس حواليها 😋🔥",
    price: " 900 جنيه"
  },
 
{
    img: "..//images/image-52.jfif",
    title: "صينية الوحوش",
    desc: "  صينية الوحوش مليانة لحوم وتوابل كل لقمة نار 😋🔥",
    price: " 3000 جنيه"
  },
 
{
    img: "..//images/image-35.jfif",
    title: "صينية المزاجنحي ",
    desc: "  صينية المزاجنجي تشكيلة خرافية على مزاجك طعمها يشبع القلب 😋🔥",
    price: " 3500 جنيه"
  },


{
    img: "..//images/image-16.jpg",
    title: "صينية الكبير",
    desc: "  صينية الكبير مليانة تقيلة وطعمها يسيب أثر لكل اللي يدوقها 😋🔥",
    price: " 2000 جنيه"
  },
 
{
    img: "..//images/image-22.jpg",
    title: "صينية الملوك ",
    desc: "  صينية الملوك مليانة فخامة وطعم يرفع المزاج 😋🔥",
    price: " 3500 جنيه"
  },


];

const menuList = document.getElementById("menu-list");

menuItems.forEach(item => {
  menuList.innerHTML += `
    <div class="menu-card-horizontal">
      <img src="${item.img}" alt="${item.title}">
      <div class="menu-info">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <span class="price">${item.price}</span>
        <a href="#" class="btn whatsapp-btn">اطلب واتساب</a>
      </div>
    </div>
  `;
});

// GSAP animation for fav cards (generated from JS)
gsap.utils.toArray(".menu-card-horizontal").forEach((card) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 90%",
      toggleActions: "play none none none",
    },
    y: 50,
    opacity: 0,
    duration: 0.5,
    ease: "power3.out"
  });
});



