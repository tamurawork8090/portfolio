(function(){
  var d=document.createElement("dialog");
  d.innerHTML='<div class="box"><img alt=""><button type="button">閉じる</button></div>';
  document.body.appendChild(d);
  var im=d.querySelector("img");
  d.addEventListener("click",function(){d.close();});
  document.querySelectorAll("button.zoom").forEach(function(b){
    b.addEventListener("click",function(){
      var s=b.querySelector("img");
      im.src=s.getAttribute("data-full")||s.getAttribute("src");im.alt=s.alt;
      if(d.showModal)d.showModal();
    });
  });
})();
