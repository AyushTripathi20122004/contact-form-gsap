const tl= gsap.timeline()

tl.from(".elem",{
    y:'-120%',
    duration:0.3,
    stagger:0.2,
    ease:'power4.easeInOut'
})

tl.from(".Text", {
  opacity: 0,
  filter: "blur(10px)",
  duration: 0.5,
  ease: "power4.easeInOut"
});

window.addEventListener('mousemove',(e)=>{
    console.log(e);
    
    gsap.to('.Cursor',{
        x:e.clientX,
        y:e.clientY
    })
})

const Cursor=document.querySelector('.Cursor');
const heading=document.querySelector('h1');

heading.addEventListener('mouseenter',()=>{
    gsap.to(Cursor,{
        scale:2,
    })
})
heading.addEventListener('mouseleave',()=>{
    gsap.to(Cursor,{
        scale:1,
    })
})