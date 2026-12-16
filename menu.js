// قائمة الجوال: تفتح وتغلق بشكل مضمون.
// السبب القديم للمشكلة: القائمة كانت داخل الهيدر، والهيدر فيه تمويه (backdrop-filter)،
// فتصبح القائمة محصورة داخل شريط الهيدر بدل أن تغطي الشاشة. هنا ننقلها إلى body.
(function(){
  function init(){
    var ov=document.getElementById('ov');
    if(!ov)return;
    if(ov.parentNode!==document.body)document.body.appendChild(ov);
    var burger=document.getElementById('bg');
    function open(){ov.classList.add('open');document.body.classList.add('menu-open');if(burger)burger.setAttribute('aria-expanded','true');}
    function close(){ov.classList.remove('open');ov.style.cssText='';document.body.classList.remove('menu-open');if(burger)burger.setAttribute('aria-expanded','false');}
    document.addEventListener('click',function(e){
      var t=e.target;
      if(t.closest('#bg')){e.preventDefault();open();}
      else if(t.closest('#bx')){e.preventDefault();close();}
      else if(t.closest('#ov a')){close();}
    });
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
    window.addEventListener('resize',function(){if(window.innerWidth>1023)close();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
