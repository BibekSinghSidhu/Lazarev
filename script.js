function LocomotiveAnimation(){
  gsap.registerPlugin(ScrollTrigger);

  const scrollContainer = document.querySelector("#main");

  const locoScroll = new LocomotiveScroll({
    el: scrollContainer,
    smooth: true,
    tablet: { smooth: true },
    smartphone: { smooth: true }
  });

  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight
      };
    },
    pinType: scrollContainer.style.transform ? "transform" : "fixed"
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  ScrollTrigger.refresh();
}



function navAnimaton() {
  let nav = document.querySelector("nav");
  nav.addEventListener("mouseenter", () => {
    let tl = gsap.timeline();
    tl.to(".nav-bottom", {
      height: "24vh",
    });
    tl.to(".nav-part-2 h5", {
      display: "block",
      duration: 0.2,
    });
    tl.to(".nav-part-2 h5 span", {
      y: 0,
      stagger: {
        amount: 0.4,
      },
    });
  });
  nav.addEventListener("mouseleave", () => {
    let tl = gsap.timeline();
    tl.to(".nav-part-2 h5 span", {
      y: 25,
      stagger: {
        amount: 0.2,
      },
    });
    tl.to(".nav-part-2 h5", {
      display: "none",
      duration: 0.1,
    });
    tl.to(".nav-bottom", {
      height: 0,
      duration: 0.2,
    });
  });
}

function page2Animation() {
  let elems = document.querySelectorAll(".right-elem");
  elems.forEach((elem) => {
    elem.addEventListener("mouseenter", () => {
      gsap.to(elem.childNodes[3], {
        opacity: 1,
        scale: 1,
      });
    });
    elem.addEventListener("mouseleave", () => {
      gsap.to(elem.childNodes[3], {
        opacity: 0,
        scale: 0,
      });
    });
    elem.addEventListener("mousemove", (dets) => {
      gsap.to(elem.childNodes[3], {
        x: dets.x - elem.getBoundingClientRect().x - 50,
        y: dets.y - elem.getBoundingClientRect().y - 150,
      });
    });
  });
}

function page3VideoAnimation() {
  let page3Center = document.querySelector(".page3-center");
  let video = document.querySelector(".page3 video");

  page3Center.addEventListener("click", () => {
    video.play();
    gsap.to(video, {
      opacity: 1,
      transform: "scaleX(1) scaleY(1)",
    });
  });
  video.addEventListener("click", () => {
    video.pause();
    gsap.to(video, {
      opacity: 0,
      transform: "scaleX(0.7) scaleY(0)",
    });
  });
}

function Page4videoAnimation(){
  let section = document.querySelectorAll(".sec-right");
  
  section.forEach((elem) => {
    elem.addEventListener("mouseenter", () => {
      elem.childNodes[3].style.opacity = 1;
      elem.childNodes[3].play()
    });
    elem.addEventListener("mouseleave", () => {
      elem.childNodes[3].style.opacity = 0;
      elem.childNodes[3].load()
    });
  });
}


function page6Animation(){
  gsap.from("#btm6-part2 h4",{
    x: 0,
    duration: 1,
    scrollTrigger: {
      trigger: "#btm6-part2",
      scroller: "#main",
      scrub: true,
      top: "80%",
      end: "10%"
    }
  })
  gsap.from("#btm6-part3 h4",{
    x: 0,
    duration: 1,
    scrollTrigger: {
      trigger: "#btm6-part2",
      scroller: "#main",
      scrub: true,
      top: "80%",
      end: "10%"
    }
  })
  gsap.from("#btm6-part4 h4",{
    x: 0,
    duration: 1,
    scrollTrigger: {
      trigger: "#btm6-part2",
      scroller: "#main",
      scrub: true,
      top: "80%",
      end: "10%"
    }
  })
}

function loadingAimation(){
  var tl = gsap.timeline()
    tl.from(".page1", {
        opacity: 0,
        duration: 0.2,
        delay: 0.2
    })
    tl.from(".page1", {
        transform: "scaleX(0.7) scaleY(0.2) translateY(80%)",
        borderRadius: "150px",
        duration: 2,
        ease: "expo.out"
    })
    tl.from("nav", {
        opacity: 0,
        delay: -0.2
    })
    tl.from(".page1 h1, .page1 p, .page1 div", {
        opacity: 0,
        duration: 0.5, 
    })
}
function downArrow(){
  let downArrows = document.querySelectorAll(".heading-arrow i")
  
  downArrows.forEach((downArrow) => {
    let flag = 0
    
    downArrow.addEventListener("click", () => {
      if(flag === 0){
        downArrow.style.transform = "rotate(180deg)"
        flag++
      } else {
        downArrow.style.transform = "rotate(360deg)"
        flag = 0
      }
    })
  })
}

LocomotiveAnimation()
navAnimaton();
page2Animation()
page3VideoAnimation()
page6Animation()
Page4videoAnimation()
loadingAimation()
downArrow()