(function(){
  // عدد الأماكن المتبقية في العرض: عدّل هذا الرقم كلما تغيّر. عند 0 تختفي النافذة تلقائياً.
  var LEFT=6;
  if(LEFT<=0)return;
  var left=LEFT===1?'باقي مكان واحد فقط':LEFT===2?'باقي مكانان فقط':'باقي '+LEFT+' أماكن فقط';
  // نهاية العرض: 1 يناير 2027 (نهاية السنة) بتوقيت جهاز الزائر، أو عند اكتمال أول 10 عملاء أيهما أقرب.
  // إذا اكتمل العدد قبل ذلك: غيّر END إلى تاريخ قديم مثل '2020-01-01' فتختفي النافذة.
  var END=new Date('2027-01-01T00:00:00').getTime();
  if(Date.now()>=END)return;
  var msg='مرحباً، أرغب في الاستفادة من عرض نهاية السنة: الباقة الأساسية لتصميم موقع تعريفي بسعر 199 ر.س بدل 380 ر.س (لأول 10 مشاريع أو مهنيين). أريد حجز مكاني.';
  var el=document.createElement('div');
  el.className='pm';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','pmT');
  el.innerHTML='<div class="pm-box">'+
   '<div class="pm-top">'+
    '<button class="pm-x" type="button" aria-label="إغلاق النافذة">✕</button>'+
    '<span class="pm-tag">🔥 عرض نهاية السنة</span>'+
    '<h2 id="pmT">نبني لك موقع تعريفي <em>يعزز مكانتك في السوق</em></h2>'+
    '<div class="pm-off" aria-label="خصم 47 بالمئة"><span>خصم</span><b>47%</b></div>'+
   '</div>'+
   '<div class="pm-body">'+
    '<div class="pm-pkg">الباقة الأساسية</div>'+
    '<div class="pm-for">تصلح لأصحاب المهن والمشاريع الصغيرة</div>'+
    '<div class="pm-price"><s>380 ر.س</s><b>199</b><span>ر.س فقط</span></div>'+
    '<span class="pm-save">وفّر 181 ر.س</span>'+
    '<div class="pm-feat"><i>4 صفحات</i><i>متوافق مع كل الأجهزة</i><i>ربط واتساب</i><i>فيسبوك + إنستجرام</i></div>'+
    '<div class="pm-first">🎯 لأول 10 مشاريع أو مهنيين فقط</div>'+
    '<div class="pm-end">⏳ ينتهي العرض بنهاية السنة أو باكتمال العدد، أيهما أقرب</div>'+
    '<div class="pm-cd" aria-live="off"><div><b data-u="d">00</b><span>يوم</span></div><div><b data-u="h">00</b><span>ساعة</span></div><div><b data-u="m">00</b><span>دقيقة</span></div><div><b data-u="s">00</b><span>ثانية</span></div></div>'+
    '<a class="pm-go" target="_blank" rel="noopener" href="https://wa.me/967783619421?text='+encodeURIComponent(msg)+'">'+left+'، احجز الآن 👈</a>'+
    '<p class="pm-note">الأسعار لا تشمل قيمة النطاق (الدومين)</p>'+
   '</div></div>';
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
