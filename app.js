"use strict";

var MENU=[
 {id:1,cat:'Plants',em:'🌲',name:'Plant a Tree',desc:'We plant one native tree in your name.',price:5},
 {id:2,cat:'Plants',em:'🌻',name:'Wildflower Seeds',desc:'A packet that feeds bees and butterflies.',price:3},
 {id:3,cat:'Plants',em:'🌿',name:'Herb Garden Kit',desc:'Grow basil, mint and parsley at home.',price:12},
 {id:4,cat:'Animals',em:'🐯',name:'Wildlife Support',desc:'Fund habitat protection for big cats.',price:10},
 {id:5,cat:'Animals',em:'🐝',name:'Bee Hotel',desc:'A cozy shelter for pollinators.',price:8},
 {id:6,cat:'Animals',em:'🐢',name:'Sea Turtle Rescue',desc:'Help protect nesting beaches.',price:7},
 {id:7,cat:'Places',em:'🏞️',name:'Waterfall Day Trail',desc:'A guided walk to a hidden waterfall.',price:15},
 {id:8,cat:'Places',em:'🏔️',name:'Mountain Sunrise Hike',desc:'Watch the sun rise above the clouds.',price:20},
 {id:9,cat:'Places',em:'🌲',name:'Forest Bathing Walk',desc:'A slow, calming walk among the trees.',price:9},
 {id:10,cat:'Act',em:'♻️',name:'Beach Clean-Up',desc:'Join a volunteer clean-up crew.',price:0},
 {id:11,cat:'Act',em:'💧',name:'Water Saver Pack',desc:'Aerators and a guide to save water.',price:6},
 {id:12,cat:'Act',em:'🌍',name:'Earth Donation',desc:'A general gift to conservation work.',price:25}
];
var cats=['All','Plants','Animals','Places','Act'],names={Act:'Activities'},cur='All',cart={};
function $(i){return document.getElementById(i)}
function money(n){return n===0?'Free':'$'+n.toFixed(2)}
function toast(t){var e=$('toast');e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(function(){e.style.display='none'},2600)}
function renderTabs(){
  $('tabs').innerHTML=cats.map(function(c){return '<button class="tab'+(c===cur?' on':'')+'" data-c="'+c+'">'+(names[c]||c)+'</button>'}).join('');
  document.querySelectorAll('.tab').forEach(function(b){b.onclick=function(){cur=b.dataset.c;renderTabs();renderMenu()}});
}
function renderMenu(){
  var q=$('search').value.toLowerCase();
  var list=MENU.filter(function(m){return (cur==='All'||m.cat===cur)&&(m.name+m.desc).toLowerCase().indexOf(q)>-1});
  $('grid').innerHTML=list.length?list.map(function(m){
    return '<div class="item"><div class="pic c-'+m.cat+'">'+m.em+'</div><div class="body"><h3>'+m.name+'</h3><p>'+m.desc+'</p><div class="row"><span class="price">'+money(m.price)+'</span><button class="add" data-id="'+m.id+'">+ Add</button></div></div></div>';
  }).join(''):'<p class="empty">Nothing found.</p>';
  document.querySelectorAll('.add').forEach(function(b){b.onclick=function(){add(+b.dataset.id)}});
}
function add(id){cart[id]=(cart[id]||0)+1;renderCart();toast('Added to your pledge')}
function change(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];renderCart()}
function renderCart(){
  var ids=Object.keys(cart),sub=0,n=0;
  $('lines').innerHTML=ids.length?ids.map(function(id){
    var m=MENU.filter(function(x){return x.id==id})[0],q=cart[id];sub+=m.price*q;n+=q;
    return '<div class="line"><span>'+m.em+' '+m.name+'</span><span class="qty"><button data-id="'+id+'" data-d="-1">−</button>'+q+'<button data-id="'+id+'" data-d="1">+</button></span><span>'+money(m.price*q)+'</span></div>';
  }).join(''):'<p class="empty">Your pledge is empty.</p>';
  document.querySelectorAll('.qty button').forEach(function(b){b.onclick=function(){change(+b.dataset.id,+b.dataset.d)}});
  $('items').textContent=n;$('sub').textContent='$'+sub.toFixed(2);$('tot').textContent='$'+sub.toFixed(2);$('count').textContent=n;
}
function openCart(o){$('cart').classList.toggle('show',o);$('overlay').classList.toggle('show',o)}
$('openCart').onclick=function(){openCart(true);$('nav').classList.remove('open')};
$('close').onclick=$('overlay').onclick=function(){openCart(false)};
$('burger').onclick=function(){$('nav').classList.toggle('open')};
document.querySelectorAll('#nav a').forEach(function(a){a.onclick=function(){$('nav').classList.remove('open')}});
$('search').oninput=renderMenu;
$('place').onclick=function(){
  if(!Object.keys(cart).length){toast('Your pledge is empty');return}
  var name=$('cname').value.trim(),email=$('cemail').value.trim();
  if(!name||email.indexOf('@')<1){toast('Please enter your name and a valid email');return}
  var no='#'+Math.floor(1000+Math.random()*9000);
  cart={};renderCart();$('cname').value='';$('cemail').value='';openCart(false);
  toast('Thank you, '+name+'! Pledge '+no+' received 🌍');
};
renderTabs();renderMenu();renderCart();
