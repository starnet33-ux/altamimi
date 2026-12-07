(function(){
  // نهاية العرض: 1 يناير 2027 بتوقيت الجهاز. عدّل التاريخ لتمديد العرض.
  var END=new Date('2027-01-01T00:00:00').getTime();
  if(Date.now()>=END)return;
  var msg='مرحبًا، أرغب في الاستفادة من عرض نهاية السنة لتصميم الموقع التعريفي بـ 550 ر.س';
  var el=document.createElement('div');
  el.className='pm';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','pmT');
  el.innerHTML='<div class="pm-box">'+
   '<button class="pm-x" type="button" aria-label="إغلاق النافذة">✕</button>'+
   '<span class="pm-tag">عرض نهاية السنة – لفترة محدودة</span>'+
   '<h2 id="pmT">صمّم موقعك التعريفي الآن</h2>'+
   '<p>موقع تعريفي احترافي لنشاطك أو محلك، يشمل <strong>دومين خاص وبريد إلكتروني احترافي</strong>.</p>'+
   '<div class="pm-price"><div><s>800 ر.س</s><b>550 ر.س</b></div><small>وفّر 250 ريالًا وابدأ حضورك الرقمي</small></div>'+
   '<div class="pm-cd" aria-live="off"><div><b data-u="d">00</b><span>يوم</span></div><div><b data-u="h">00</b><span>ساعة</span></div><div><b data-u="m">00</b><span>دقيقة</span></div><div><b data-u="s">00</b><span>ثانية</span></div></div>'+
   '<a class="btn-whatsapp w-full" target="_blank" rel="noopener" href="https://wa.me/967783619421?text='+encodeURIComponent(msg)+'">احجز العرض عبر واتساب الآن</a>'+
   '</div>';
  document.body.appendChild(el);
  var closeBtn=el.querySelector('.pm-x'),last=null,timer;
  var f=function(n){return String(n).padStart(2,'0')};
  function tick(){
    var t=END-Date.now();
    if(t<=0){close();return}
    var v={d:Math.floor(t/864e5),h:Math.floor(t%864e5/36e5),m:Math.floor(t%36e5/6e4),s:Math.floor(t%6e4/1e3)};
    for(var k in v)el.querySelector('[data-u='+k+']').textContent=f(v[k]);
  }
  function open(){last=document.activeElement;el.classList.add('show');tick();timer=setInterval(tick,1000);closeBtn.focus();}
  function close(){el.classList.remove('show');clearInterval(timer);try{sessionStorage.setItem('promoSeen','1')}catch(e){}if(last&&last.focus)last.focus();}
  closeBtn.addEventListener('click',close);
  el.addEventListener('click',function(e){if(e.target===el)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&el.classList.contains('show'))close()});
  var seen=false;try{seen=sessionStorage.getItem('promoSeen')==='1'}catch(e){}
  if(!seen)setTimeout(open,2500);
})();
