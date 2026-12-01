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
  var items=[].slice.call(document.querySelectorAll("main > section:not(.hero), footer"));
  function show(el){el.classList.add("in")}
  if(!("IntersectionObserver" in window)){items.forEach(show);return}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})
  },{threshold:.12,rootMargin:"0px 0px -8% 0px"});
  items.forEach(function(el){io.observe(el)});
})();