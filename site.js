(function(){
  var lb=document.getElementById("lb"),im=document.getElementById("lbi"),last=null;
  if(lb&&im){
    function close_(){lb.hidden=true;if(last)last.focus()}
    document.addEventListener("click",function(e){
      var b=e.target.closest&&e.target.closest(".zb");
      if(b){var t=b.querySelector("img");if(!t)return;last=b;im.src=t.src;im.alt=t.alt||"";lb.hidden=false;return}
      if(e.target===lb||e.target===im)close_();
    });
    document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!lb.hidden)close_()});
  }
})();
(function(){
  var root=document.documentElement;
  if(!root.classList||!root.classList.contains("rv"))return;
  var sel=[".eyebrow","h1","h2",".about-wrap>div>p",".skills-row",".me",".skc",".pr",".plist button",".pcard",".xp",".cert",".gal figure",".gal-empty",".fact",".fwrap>div"].join(",");
  var items=[].slice.call(document.querySelectorAll(sel));
  items.forEach(function(el){
    var sibs=el.parentElement?[].slice.call(el.parentElement.children).filter(function(x){return x.matches(sel)}):[];
    el.style.transitionDelay=Math.min(Math.max(0,sibs.indexOf(el)),8)*70+"ms";
  });
  function show(el){el.classList.add("rv-in")}
  if(!("IntersectionObserver" in window)){items.forEach(show);return}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})
  },{threshold:.1,rootMargin:"0px 0px -6% 0px"});
  items.forEach(function(el){io.observe(el)});
})();