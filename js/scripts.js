// File: js/scripts.js
// Tiny interactions: mobile nav toggle and lazy ad placeholders

document.addEventListener('DOMContentLoaded', function(){
  // Mobile nav toggle
  const t1 = document.getElementById('nav-toggle');
  const nav1 = document.getElementById('main-nav');
  if(t1 && nav1){
    t1.addEventListener('click', ()=> nav1.classList.toggle('show'));
  }
  const t2 = document.getElementById('nav-toggle-2');
  const nav2 = document.getElementById('main-nav-2');
  if(t2 && nav2){
    t2.addEventListener('click', ()=> nav2.classList.toggle('show'));
  }

  // Lazy placeholder for ads — replace with real ad code on load if needed
  const adSlots = document.querySelectorAll('.ad-slot');
  adSlots.forEach(slot=>{
    // If you want real ads, insert the AdSense code here when approved.
    // Example (not active): slot.innerHTML = '<ins class="adsbygoogle" style="display:block"></ins>';
  });
});
