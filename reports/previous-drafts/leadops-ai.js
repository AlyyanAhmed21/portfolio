document.addEventListener('DOMContentLoaded',()=>{
  const menu=document.querySelector('.mobile-menu');
  if(menu){menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));let panel=document.querySelector('.mobile-nav-panel');if(!panel){panel=document.createElement('div');panel.className='mobile-nav-panel';panel.innerHTML='<a href="index.html#projects">All projects</a><a href="#demos">Demo videos</a><a href="#architecture">Architecture</a><a href="index.html#contact">Contact</a>';document.body.appendChild(panel)}panel.classList.toggle('open',!open);menu.innerHTML=open?'<i class="fa-solid fa-bars"></i>':'<i class="fa-solid fa-xmark"></i>'})}
});
