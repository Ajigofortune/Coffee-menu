(function(){
  var WA="2349131201732"; // number that receives the demo orders
  var ITEMS=[
    {id:"espresso",c:"hot",n:"Espresso",d:"A short, bold shot with a rich golden crema.",p:1500},
    {id:"americano",c:"hot",n:"Americano",d:"Espresso stretched with hot water for a smooth, long cup.",p:2000},
    {id:"cappuccino",c:"hot",n:"Cappuccino",d:"Espresso, steamed milk and a thick cloud of foam.",p:2500,t:"Bestseller"},
    {id:"latte",c:"hot",n:"Caffe Latte",d:"Silky steamed milk over espresso with latte art on top.",p:2800,t:"Bestseller"},
    {id:"flatwhite",c:"hot",n:"Flat White",d:"Stronger and creamier than a latte, with velvety milk.",p:2800},
    {id:"mocha",c:"hot",n:"Mocha",d:"Espresso and chocolate topped with steamed milk.",p:3000},
    {id:"icedlatte",c:"cold",n:"Iced Latte",d:"Cold milk and espresso over ice. Refreshing and smooth.",p:3000},
    {id:"coldbrew",c:"cold",n:"Cold Brew",d:"Steeped slowly for 12 hours. Naturally sweet and strong.",p:3200,t:"New"},
    {id:"icedmocha",c:"cold",n:"Iced Mocha",d:"Chocolate, espresso and milk poured over ice.",p:3300},
    {id:"frappe",c:"cold",n:"Caramel Frappe",d:"Blended coffee with caramel, ice and a cream topping.",p:3500},
    {id:"croissant",c:"food",n:"Butter Croissant",d:"Flaky, golden and baked fresh each morning.",p:1800},
    {id:"bananabread",c:"food",n:"Banana Bread",d:"A moist slice with a hint of cinnamon.",p:1500},
    {id:"puff",c:"food",n:"Puff-Puff Box",d:"Soft, warm Nigerian puff-puff, dusted with sugar.",p:1500,t:"Local favourite"},
    {id:"chin",c:"food",n:"Chin Chin Cup",d:"Crunchy, lightly sweet and perfect with black coffee.",p:1000},
    {id:"pie",c:"food",n:"Meat Pie",d:"Buttery pastry with a peppery beef filling.",p:1500}
  ];
  var $=function(i){return document.getElementById(i)};
  var cart={},cat="hot",query="",reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function naira(n){return "₦"+Math.round(n).toLocaleString("en-NG")}
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function toast(m){var t=$("toast");t.textContent=m;t.classList.add("show");setTimeout(function(){t.classList.remove("show")},1800)}
  function find(id){return ITEMS.filter(function(i){return i.id===id})[0]}
  try{var s=JSON.parse(localStorage.getItem("cm.cart"));if(s&&typeof s==="object")cart=s}catch(e){}
  function persist(){try{localStorage.setItem("cm.cart",JSON.stringify(cart))}catch(e){}}

  function renderMenu(){
    var g=$("grid");g.innerHTML="";
    var q=query.trim().toLowerCase();
    var list=ITEMS.filter(function(i){return(cat==="all"||i.c===cat)&&(!q||(i.n+" "+i.d).toLowerCase().indexOf(q)>-1)});
    list.forEach(function(it,k){
      var card=el("article","item");card.style.animationDelay=(reduce?0:k*50)+"ms";
      var h=el("h3",null,it.n);if(it.t)h.appendChild(el("span","tag",it.t));
      card.appendChild(h);card.appendChild(el("p",null,it.d));
      var r=el("div","row");r.appendChild(el("span","price",naira(it.p)));
      var b=el("button","add","Add");b.type="button";b.setAttribute("aria-label","Add "+it.n+" to your order");
      b.onclick=function(){add(it.id)};r.appendChild(b);card.appendChild(r);g.appendChild(card);
    });
    $("none").hidden=list.length>0;
  }
  function count(){return Object.keys(cart).reduce(function(s,k){return s+cart[k]},0)}
  function sum(){return Object.keys(cart).reduce(function(s,k){var i=find(k);return s+(i?i.p*cart[k]:0)},0)}
  function add(id){cart[id]=(cart[id]||0)+1;persist();paint(true);toast("Added "+find(id).n)}
  function change(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];persist();paint(false)}
  function paint(bump){
    var n=count(),b=$("badge");b.textContent=n;
    if(bump&&!reduce){b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump")}
    var L=$("lines");L.innerHTML="";
    Object.keys(cart).forEach(function(id){
      var it=find(id);if(!it){delete cart[id];return}
      var row=el("div","line");var nm=el("div","nm");nm.appendChild(el("b",null,it.n));nm.appendChild(el("span",null,naira(it.p)+" each"));
      var q=el("div","qty");var m=el("button",null,"−");m.onclick=function(){change(id,-1)};
      var p=el("button",null,"+");p.onclick=function(){change(id,1)};
      q.appendChild(m);q.appendChild(el("b",null,String(cart[id])));q.appendChild(p);
      row.appendChild(nm);row.appendChild(q);row.appendChild(el("b",null,naira(it.p*cart[id])));L.appendChild(row);
    });
    $("emptyCart").hidden=n>0;$("checkout").hidden=n===0;$("total").textContent=naira(sum());
  }
  function openCart(){$("scrim").hidden=false;$("drawer").hidden=false;document.body.style.overflow="hidden"}
  function closeCart(){$("scrim").hidden=true;$("drawer").hidden=true;document.body.style.overflow=""}
  $("cartBtn").onclick=openCart;$("closeCart").onclick=closeCart;$("scrim").onclick=closeCart;
  document.addEventListener("keydown",function(e){if(e.key==="Escape")closeCart()});
  $("clear").onclick=function(){if(confirm("Clear your whole basket?")){cart={};persist();paint(false)}};
  $("wa").onclick=function(){
    if(!count())return;
    var name=$("cname").value.trim(),note=$("cnote").value.trim();
    var lines=Object.keys(cart).map(function(id){var i=find(id);return cart[id]+" x "+i.n+" - "+naira(i.p*cart[id])});
    var msg="Hello, I would like to order:\n"+lines.join("\n")+"\n\nTotal: "+naira(sum())+(name?"\nName: "+name:"")+(note?"\nNote: "+note:"");
    window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg),"_blank");
  };
  document.querySelectorAll(".tab").forEach(function(t){t.onclick=function(){
    document.querySelectorAll(".tab").forEach(function(o){o.classList.remove("on")});t.classList.add("on");cat=t.dataset.c;renderMenu()}});
  $("q").addEventListener("input",function(e){query=e.target.value;if(query)document.querySelectorAll(".tab").forEach(function(o){o.classList.toggle("on",o.dataset.c==="all")}),cat="all";renderMenu()});
  $("themeBtn").onclick=function(){var r=document.documentElement,n=r.getAttribute("data-theme")==="dark"?"light":"dark";r.setAttribute("data-theme",n);try{localStorage.setItem("cm.theme",n)}catch(e){}};
  renderMenu();paint(false);
})();
