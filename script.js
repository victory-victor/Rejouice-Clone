const lenis = new Lenis()

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

var swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: true,
  },
});

var playReel = document.querySelector('#page2 #video-content #content')
var video1 = document.querySelector('#page2 #video-content')
var page2 = document.querySelector('#page2')

video1.addEventListener('mousemove', (e) => {
  gsap.to(playReel, {
    opacity: 1,
    x: e.clientX,
    y: e.clientY,
    ease: 'power.inOut',
    duration: 0.3,
    delay: 0.1
  })
})
page2.addEventListener('mouseleave', (dets) => {
  gsap.to(playReel, {
    opacity: 0,
    ease: 'power.inOut',
    duration: 0.3,
    delay: 0.1
  })
})

var carImage = document.querySelector('#page4 #page4-image #page4-transparent');
var carVideo = document.querySelector('#page4 #video-container');
var caeImageContainer = document.querySelector('#page4 #page4-image')

carImage.addEventListener('mousemove', (e) => {
  const bounds = carImage.getBoundingClientRect();
  const x = e.clientX - bounds.left;
  const y = e.clientY - bounds.top;

  gsap.to(carVideo, {
    opacity: 1,
    scale: 1,
    x: x,
    y: y,
    duration: 0.3,
    delay: 0.1
  });
  gsap.to(caeImageContainer, {
    filter: "brightness(0.7)",
    duration: 0.3,
    delay: 0.1
  })
});

carImage.addEventListener('mouseleave', () => {
  gsap.to(carVideo, {
    opacity: 0,
    scale: 0,
    duration: 0.3,
    delay: 0.1
  });
  gsap.to(caeImageContainer, {
    filter: "brightness(1)",
    duration: 0.3,
    delay: 0.1
  })
});

var wireImage = document.querySelector('#page5 #page5-img1 img')
var wireVideo = document.querySelector('#page5 #page5-img1 video')
wireImage.addEventListener('mousemove', (e) => {
  const bounds = wireImage.getBoundingClientRect();
  const x = e.clientX - bounds.left;
  const y = e.clientY - bounds.top;

  gsap.to(wireVideo, {
    opacity: 1,
    scale: 1,
    x: x,
    y: y,
    filter: "brightness(1.2)",
    duration: 0.3,
    delay: 0.1
  });
  gsap.to(wireImage, {
    filter: "brightness(0.7)",
    duration: 0.3,
    delay: 0.1
  })
});

wireImage.addEventListener('mouseleave', () => {
  gsap.to(wireVideo, {
    opacity: 0,
    scale: 0,
    duration: 0.3,
    delay: 0.1
  });
  gsap.to(wireImage, {
    filter: "brightness(1)",
    duration: 0.3,
    delay: 0.1
  })
});

var truckImage = document.querySelector('#page5 #page5-img2 img')
var truckVideo = document.querySelector('#page5 #page5-img2 video')
truckImage.addEventListener('mousemove', (e) => {
  const bounds = truckImage.getBoundingClientRect();
  const x = e.clientX - bounds.left;
  const y = e.clientY - bounds.top;

  gsap.to(truckVideo, {
    opacity: 1,
    scale: 1,
    x: x,
    y: y,
    filter: "brightness(1.2)",
    duration: 0.3,
    delay: 0.1
  });
  gsap.to(truckImage, {
    filter: "brightness(0.7)",
    duration: 0.3,
    delay: 0.1
  })
});

truckImage.addEventListener('mouseleave', () => {
  gsap.to(truckVideo, {
    opacity: 0,
    scale: 0,
    duration: 0.3,
    delay: 0.1
  });
  gsap.to(truckImage, {
    filter: "brightness(1)",
    duration: 0.3,
    delay: 0.1
  })
});

gsap.to("#page9 .transparent", {
  scale: 1.55,
  scrollTrigger: {
    trigger: "#page9",
    scroller: "body",
    start: "top 90%",
    end: "top 20%",
    scrub: 1,
    // markers: true
  }
});

gsap.from('footer .letter', {
  y: -100,
  stagger: { each: 0.05, from: 'end' },
  duration: 0.8,
  delay: 0.3,
  ease: 'power2.out',
  opacity: 0,
  scrollTrigger: {
    trigger: "footer",
    scroller: "body",
    start: "top 10%",
    // markers: true
  }
})

gsap.from('#page3 #text1 h3 .page3-span1', {
  y: 100,
  duration: 0.3,
  delay: 0.1,
  scrollTrigger: {
    trigger: "#page3",
    scroller: "body",
    start: "top 65%",
    // markers: true,
  }
})
gsap.from('#page3 #text1 h3 .page3-span2', {
  y: 100,
  duration: 0.3,
  delay: 0.15,
  scrollTrigger: {
    trigger: "#page3",
    scroller: "body",
    start: "top 65%",
    // markers: true,
  }
})
gsap.from('#page3 #text1 h3 .page3-span3', {
  y: 100,
  duration: 0.3,
  delay: 0.2,
  scrollTrigger: {
    trigger: "#page3",
    scroller: "body",
    start: "top 65%",
    // markers: true,
  }
})
gsap.from('#page3 #text1 h3 .page3-span4', {
  y: 100,
  opacity: 0,
  duration: 0.3,
  delay: 0.25,
  scrollTrigger: {
    trigger: "#page3",
    scroller: "body",
    start: "top 65%",
    // markers: true,
  }
})
gsap.from('#page3 #text2 h4 p span', {
  y: 100,
  duration: 0.3,
  delay: 0.1,
  opacity: 0,
  scrollTrigger: {
    trigger: "#page3",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from('#page3 #text2 .para-container .para-span1', {
  y: 100,
  duration: 0.3,
  delay: 0.2,
  scrollTrigger: {
    trigger: "#page3",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from('#page3 #text2 .para-container .para-span2', {
  y: 100,
  duration: 0.3,
  delay: 0.25,
  scrollTrigger: {
    trigger: "#page3",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from('#page3 #text2 .para-container .para-span3', {
  y: 100,
  duration: 0.3,
  delay: 0.3,
  scrollTrigger: {
    trigger: "#page3",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from('#page3 #text2 .para-container .para-span4', {
  y: 100,
  duration: 0.3,
  delay: 0.35,
  scrollTrigger: {
    trigger: "#page3",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from('#page3 #text2 .para-container .para-span5', {
  y: 100,
  duration: 0.3,
  delay: 0.4,
  scrollTrigger: {
    trigger: "#page3",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from('#page3 #text2 .para-container .para-span6', {
  y: 100,
  duration: 0.3,
  delay: 0.45,
  scrollTrigger: {
    trigger: "#page3",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from("#page3 svg line", {
  duration: 0.8,
  attr: { x2: "100%" },
  ease: "power1.inOut",
  scrollTrigger: {
    trigger: "#page3",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
});

gsap.from('#page8 #text2 .para1 .span1', {
  y: 100,
  duration: 0.3,
  delay: 0.1,
  scrollTrigger: {
    trigger: "#page8",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from('#page8 #text2 .para1 .span2', {
  y: 100,
  duration: 0.3,
  delay: 0.15,
  scrollTrigger: {
    trigger: "#page8",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from('#page8 #text2 .para .span3', {
  y: 100,
  duration: 0.3,
  delay: 0.2,
  scrollTrigger: {
    trigger: "#page8",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from('#page8 #text2 .para .span4', {
  y: 100,
  duration: 0.3,
  delay: 0.25,
  scrollTrigger: {
    trigger: "#page8",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from('#page8 #text2 .para .span5', {
  y: 100,
  duration: 0.3,
  delay: 0.3,
  scrollTrigger: {
    trigger: "#page8",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from('#page8 #text2 .para .span6', {
  y: 100,
  duration: 0.3,
  delay: 0.35,
  scrollTrigger: {
    trigger: "#page8",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from('#page8 #text2 .para .span7', {
  y: 100,
  duration: 0.3,
  delay: 0.4,
  scrollTrigger: {
    trigger: "#page8",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from('#page8 #text2 .para .span8', {
  y: 100,
  duration: 0.3,
  delay: 0.45,
  scrollTrigger: {
    trigger: "#page8",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from('#page8 #text2 .para .span9', {
  y: 100,
  duration: 0.3,
  delay: 0.5,
  scrollTrigger: {
    trigger: "#page8",
    scroller: "body",
    start: "top 40%",
    // markers: true,
  }
})
gsap.from("#page7 img", {
    scrollTrigger: {
      trigger: "#page7",
      start: "top 40%",
    },
    y: 100,
    opacity: 0,
    scale: 0.8,
    rotateX: 15,
    transformOrigin: "center center",
    duration: 1.2,
    ease: "power2.out",
    stagger: {
      each: 0.15,
      from: "center"
    }
  });

const page10h4 = document.querySelector('#page10 h4')
const page10Text = document.querySelector('#page10 h4').textContent
// console.log(page10Text)
const list = page10Text.split("");
// console.log(list)
var clutter = ""
list.forEach((e, index) => {
  if (index == 2 || index == 5 || index == 10) {
    clutter += `<span style="margin-right: 1vw;" class="page10-span">${e}</span>`
  }
  else {
    clutter += `<span class="page10-span">${e}</span>`
  }
})
page10h4.innerHTML = clutter

document.querySelector('#page10 div').addEventListener('mouseenter', () => {
  gsap.to('#page10 h4', {
    y: -100,
    duration: 0.5,
    ease: 'power.out',
    scrollTrigger: {
      trigger: "#page10",
      scroller: "body",
      start: "top 40%",
      // markers: true
    }
  })
})
document.querySelector('#page10 div').addEventListener('mouseleave', () => {
  gsap.to('#page10 h4 ', {
    y: 0,
    duration: 0.5,
    ease: 'power.out',
    scrollTrigger: {
      trigger: "#page10",
      scroller: "body",
      start: "top 40%",
      // markers: true
    }
  })
})
gsap.from('#page10 div h4 .page10-span', {
    y: -100,
    duration: 0.5,
    stagger: 0.05,
    ease: 'bounce.out',
    scrollTrigger: {
      trigger: "#page10",
      scroller: "body",
      start: "top 40%",
      // markers: true
    }
  })

let tl = gsap.timeline()
tl.from('#loader h3',{
  opacity: 0,
  duration: 0.8,
  stagger: 0.1,
})
tl.to('#loader h3',{
  opacity: 0,
  duration: 0.8,
  stagger: 0.1,
})
tl.to('#loader',{
  y: '100%',
  duration: 1,
  ease: 'power2.out',
})
tl.from('#page1 .letter', {
  y: -100,
  stagger: { each: 0.05, from: 'end' },
  duration: 0.8,
  delay: 0.3,
  ease: 'power2.out',
  opacity: 0
}, "-=1.1")
tl.to('#loader',{
  display: "none",
})

document.querySelectorAll("[data-speed]").forEach(el => {
  const speed = el.getAttribute("data-speed");
  console.log(speed);
});
