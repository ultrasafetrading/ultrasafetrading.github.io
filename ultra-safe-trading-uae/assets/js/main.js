window.addEventListener('load',()=>{
  const loader=document.getElementById('site-preloader');
  if(loader) setTimeout(()=>loader.classList.add('is-hidden'),350);
});
document.addEventListener('DOMContentLoaded',()=>{
  const popup=document.getElementById('globalEnquiryModal');
  if(popup && !sessionStorage.getItem('ustEnquiryPopupShown')){
    setTimeout(()=>{
      if(!sessionStorage.getItem('ustEnquiryPopupShown') && window.bootstrap){
        bootstrap.Modal.getOrCreateInstance(popup).show();
        sessionStorage.setItem('ustEnquiryPopupShown','1');
      }
    },9000);
  }
  if(popup) popup.addEventListener('show.bs.modal',()=>sessionStorage.setItem('ustEnquiryPopupShown','1'));
  const loader=document.getElementById('site-preloader');
  if(loader) setTimeout(()=>loader.classList.add('is-hidden'),7000);
  document.querySelectorAll('.year').forEach(x=>x.textContent=new Date().getFullYear());
  const top=document.querySelector('.backtop');
  if(top) top.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});});
});
