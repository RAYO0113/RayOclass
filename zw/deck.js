/* 作文檢討講義共用程式（zw/<代號>.html 都用這份）：翻頁、點一下出一條、自動捲動、章節選單、全螢幕、字級、手機講稿鏡像。 */
window.addEventListener('message',function(e){var d=e.data;if(d&&d.mkZoom)document.documentElement.style.setProperty('--z',Math.max(.6,Math.min(3,+d.mkZoom)));});
(function(){
  var root=document.getElementById('mwb'),stage=document.getElementById('mwbStage'),
      pages=[].slice.call(root.querySelectorAll('.mwb-page')),
      bar=document.getElementById('mwbBar'),num=document.getElementById('mwbNum'),
      hint=document.getElementById('mwbHint'),toc=document.getElementById('mwbToc'),
      prevB=document.getElementById('mwbPrev'),nextB=document.getElementById('mwbNext'),cur=0;
  /* 12/9（老師：「作文沒掛到講稿裡去」）：嵌在網站時每次翻頁／出一條，送 zwStep {d:代號, p:第幾頁, n:總頁數, s:這頁出到第幾條, sec:章節} 給網站，網站轉給手機講稿。
     ?mirror=1＝手機講稿上半的鏡像：不能點、不送；收到 {zwCmd:'go', p, s} 就翻到那頁，已出的條目正常顯示、還沒出的淡淡的、剛出的那條框紅 */
  var MIR=/[?&]mirror=1/.test(location.search),CODE=(location.pathname.split('/').pop()||'').replace(/\.html$/,'');
  if(MIR)document.body.classList.add('mir');
  pages.forEach(function(p,i){
    if(p.dataset.sec){var o=document.createElement('option');o.value=i;o.textContent=p.dataset.sec;toc.appendChild(o);}
  });
  function steps(){return [].slice.call(pages[cur].querySelectorAll('.s'));}
  function hidden(){return steps().filter(function(e){return !e.classList.contains('on');});}
  function ui(){
    num.textContent=(cur+1)+' / '+pages.length;
    bar.style.width=((cur+1)/pages.length*100)+'%';
    prevB.disabled=cur===0;
    nextB.disabled=cur===pages.length-1&&hidden().length===0;
    hint.classList.toggle('off',hidden().length===0);
    var sec=0;[].slice.call(toc.options).forEach(function(o){if(+o.value<=cur)sec=o.value;});toc.value=sec;
    if(!MIR&&window.parent!==window){var so=toc.options[toc.selectedIndex];window.parent.postMessage({zwStep:{d:CODE,p:cur+1,n:pages.length,s:steps().length-hidden().length,sec:so?so.textContent:''}},'*');}
  }
  function show(i,back){
    pages[cur].classList.remove('act','back');
    cur=Math.max(0,Math.min(pages.length-1,i));
    var p=pages[cur];void p.offsetWidth;
    p.classList.add('act');if(back)p.classList.add('back');
    steps().forEach(function(e){e.classList.toggle('on',!!back);});
    try{(document.scrollingElement||document.documentElement).scrollTop=0;}catch(er){}
    if(history.replaceState)history.replaceState(null,'','#p'+(cur+1));
    ui();
  }
  /* 12/17 濃縮版一頁比較長：新出的那條在畫面外，就只捲講義自己（不動外層網站） */
  function seeIt(el){try{var hd=el.previousElementSibling;if(hd&&hd.matches('h3.sub')){window.scrollBy(0,hd.getBoundingClientRect().top-12);return;}var r=el.getBoundingClientRect(),over=r.bottom+30-innerHeight;if(over>0)window.scrollBy(0,over+10);else if(r.top<0)window.scrollBy(0,r.top-10);}catch(er){}}
  function next(){if(MIR)return;var h=hidden();if(h.length){h[0].classList.add('on');ui();seeIt(h[0].closest('.card,tr,li')||h[0]);}else if(cur<pages.length-1)show(cur+1);}
  function prev(){if(MIR)return;if(cur>0)show(cur-1,true);}
  stage.addEventListener('click',next);
  nextB.addEventListener('click',function(e){e.stopPropagation();if(MIR)return;if(cur<pages.length-1)show(cur+1);else next();});
  prevB.addEventListener('click',function(e){e.stopPropagation();prev();});
  toc.addEventListener('change',function(){show(+toc.value);});
  document.addEventListener('keydown',function(e){
    if(MIR||e.target.tagName==='SELECT')return;
    if(['ArrowRight',' ','Enter','PageDown'].indexOf(e.key)>=0){e.preventDefault();next();}
    else if(['ArrowLeft','PageUp'].indexOf(e.key)>=0){e.preventDefault();prev();}
  });
  var sx=null;
  stage.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
  stage.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(MIR)return;if(dx>60){prev();}else if(dx<-60&&cur<pages.length-1){show(cur+1);}});
  /* 嵌在國文教學網（蓋版 iframe）時：顯示「✕ 回網站」，按了或按 Esc 送 lbClose 讓網站關掉 */
  if(MIR){
    window.addEventListener('message',function(e){var d=e.data;if(!d||d.zwCmd!=='go')return;
      if(+d.p-1!==cur)show(+d.p-1);var st=steps(),n=Math.max(0,Math.min(st.length,+d.s||0));
      st.forEach(function(x,i){x.classList.toggle('on',i<n);x.classList.toggle('zwcur',i===n-1);});
      if(st[n-1])try{st[n-1].scrollIntoView({block:'nearest'});}catch(er){}});
    show(0);window.parent.postMessage({zwReady:1,n:pages.length},'*');return;
  }
  /* 12/17（老師：「沒有全螢幕按鈕」）：同 mk114-3，嵌在網站時請網站把講義蓋滿視窗（211 setFs，回 mkFsState）；單獨開這頁時自己全螢幕。Esc 先退出全螢幕 */
  var FS=false,fsB=document.getElementById('mwbFs');
  function fsLabel(){fsB.textContent=FS?'⛶ 退出全螢幕':'⛶ 全螢幕';}
  fsB.addEventListener('click',function(e){e.stopPropagation();if(window.parent!==window){window.parent.postMessage({mkFs:!FS},'*');return;}
    if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(function(){});});
  document.addEventListener('fullscreenchange',function(){if(window.parent===window){FS=!!document.fullscreenElement;fsLabel();}});
  window.addEventListener('message',function(e){if(e.data&&'mkFsState' in e.data){FS=!!e.data.mkFsState;fsLabel();}});
  if(window.parent!==window){
    var cb=document.getElementById('mwbClose');cb.hidden=false;
    var bye=function(){window.parent.postMessage({lbClose:1},'*');};
    cb.addEventListener('click',function(e){e.stopPropagation();bye();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(FS)window.parent.postMessage({mkFs:false},'*');else bye();}});
    document.body.style.padding='10px';
  }
  var m=location.hash.match(/^#p(\d+)$/);
  show(m?(+m[1]-1):0);
})();
