(function(){
  var btn=document.getElementById('listenBtn'), stop=document.getElementById('listenStop'),
      rate=document.getElementById('listenRate'), status=document.getElementById('listenStatus');
  if(!btn)return;
  if(!('speechSynthesis' in window)){btn.disabled=true;status.textContent='Narration is not supported in this browser.';return;}
  var chunks=[], idx=0, playing=false;
  function build(){
    var nodes=document.querySelectorAll('.article h1, .article h2, .article p, .article li');
    chunks=[];
    nodes.forEach(function(n){
      if(n.closest('.listen-bar'))return;
      var text=n.innerText.trim();
      if(!text)return;
      text.split(/(?<=[.!?])\s+/).forEach(function(s){if(s.trim())chunks.push(s.trim());});
    });
  }
  function speakNext(){
    if(idx>=chunks.length){reset();status.textContent='Finished.';return;}
    var u=new SpeechSynthesisUtterance(chunks[idx]);
    u.rate=parseFloat(rate.value);
    u.onend=function(){if(playing){idx++;speakNext();}};
    u.onerror=function(){if(playing){idx++;speakNext();}};
    speechSynthesis.speak(u);
  }
  function reset(){playing=false;idx=0;btn.textContent='▶ Listen to this article';stop.hidden=true;}
  btn.addEventListener('click',function(){
    if(playing && !speechSynthesis.paused){speechSynthesis.pause();btn.textContent='▶ Resume';status.textContent='Paused.';return;}
    if(playing && speechSynthesis.paused){speechSynthesis.resume();btn.textContent='❚❚ Pause';status.textContent='Playing…';return;}
    build();playing=true;idx=0;stop.hidden=false;btn.textContent='❚❚ Pause';status.textContent='Playing…';
    speechSynthesis.cancel();speakNext();
  });
  stop.addEventListener('click',function(){playing=false;speechSynthesis.cancel();reset();status.textContent='';});
  window.addEventListener('beforeunload',function(){speechSynthesis.cancel();});
})();
