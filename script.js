const card=document.querySelector('.hero-card');
if(card){addEventListener('pointermove',e=>{const x=(e.clientX/innerWidth-.5)*10;const y=(e.clientY/innerHeight-.5)*-10;card.style.transform=`perspective(900px) rotateY(${x}deg) rotateX(${y}deg)`});}
document.querySelectorAll('.cards article,.case,.process li').forEach((el,i)=>{el.style.opacity=0;el.style.transform='translateY(24px)';setTimeout(()=>{el.style.transition='1s cubic-bezier(.2,.8,.2,1)';el.style.opacity=1;el.style.transform='none'},150+i*80)});
