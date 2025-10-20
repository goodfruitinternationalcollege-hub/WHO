// UI script for static site: renders products, cart, featured, tabs, cart modal
(function(){
  function el(id){ return document.getElementById(id); }
  // Render featured grid on index
  function renderFeatured(){
    const grid = el('featured-grid'); if(!grid) return;
    const products = WPStatic.getProducts().slice(0,6);
    grid.innerHTML = products.map(p=>`<article class="product"><img src="${p.image}" alt="${p.title}"/><div class="title">${p.title}</div><div class="muted">${p.short}</div><div class="actions"><div class="price">${p.price? '₦'+p.price:'Free'}</div><div style="margin-left:auto"><button class="btn" data-id="${p.id}" data-action="preview">Preview</button> <button class="btn primary" data-id="${p.id}" data-action="add">Add</button></div></div></article>`).join('');
  }
  function renderShop(zone){
    const grid = document.getElementById('shop-grid'); if(!grid) return;
    const products = zone && zone!=='all' ? WPStatic.getProductsByZone(zone) : WPStatic.getProducts();
    grid.innerHTML = products.map(p=>`<article class="product"><img src="${p.image}" alt="${p.title}"/><div class="title">${p.title}</div><div class="muted">${p.short}</div><div class="actions"><div class="price">${p.price? '₦'+p.price:'Free'}</div><div style="margin-left:auto"><button class="btn" data-id="${p.id}" data-action="preview">Preview</button> <button class="btn primary" data-id="${p.id}" data-action="add">Add</button></div></div></article>`).join('');
  }
  function formatPrice(v){ return v? '₦'+v : 'Free'; }
  // Cart helpers
  function getCart(){ return JSON.parse(localStorage.getItem('wp_cart')||'{"items":[]}'); }
  function saveCart(c){ localStorage.setItem('wp_cart',JSON.stringify(c)); updateCartCount(); }
  function updateCartCount(){ const cnt = getCart().items.reduce((s,i)=>s+i.qty,0); const elc = document.getElementById('cart-count'); if(elc) elc.textContent=cnt; const ec = document.getElementById('cart-count-idx'); if(ec) ec.textContent=cnt; }
  function openCartModal(){ const cm = document.getElementById('cart-modal'); if(!cm) return; const cart=getCart(); if(cart.items.length===0){ cm.hidden=false; cm.innerHTML='<div class="card"><p>Your cart is empty</p><button onclick="document.getElementById(\'cart-modal\').hidden=true" class="btn">Close</button></div>'; return; } const items=cart.items.map(i=>{ const p=WPStatic.getProduct(i.id); return `<div style="display:flex;gap:0.5rem;align-items:center;padding:0.4rem 0"><img src="${p.image}" style="width:64px;height:64px;border-radius:8px"/><div><strong>${p.title}</strong><div class="muted">${formatPrice(p.price)} x ${i.qty}</div></div><div style="margin-left:auto"><button class="btn" data-action="remove" data-id="${i.id}">Remove</button></div></div>`; }).join(''); cm.hidden=false; cm.innerHTML=`<div class="card">${items}<div style="text-align:right;margin-top:0.5rem"><strong>Total: ₦${cart.items.reduce((s,i)=>s + (WPStatic.getProduct(i.id).price||0)*i.qty,0)}</strong><div style="margin-top:0.5rem"><button id="checkout-btn" class="btn primary">Checkout</button> <button onclick="document.getElementById('cart-modal').hidden=true" class="btn">Close</button></div></div></div>`; }
  // Event delegation for add/preview etc
  document.body.addEventListener('click', function(e){
    const b = e.target.closest('button');
    if(!b) return;
    const action = b.dataset.action; const id = b.dataset.id;
    if(action==='add'){ const cart = getCart(); const idx = cart.items.findIndex(x=>x.id===id); if(idx>-1) cart.items[idx].qty +=1; else cart.items.push({id:id,qty:1}); saveCart(cart); alert('Added to cart'); return; }
    if(action==='preview'){ const p=WPStatic.getProduct(id); alert(p.title + "\n\n" + p.short + "\n\n" + (p.price? '₦'+p.price:'Free')); return; }
    if(action==='remove'){ const cart=getCart(); cart.items = cart.items.filter(x=>x.id!==id); saveCart(cart); openCartModal(); return; }
  });
  // Tabs on shop page
  document.addEventListener('DOMContentLoaded', function(){
    renderFeatured();
    updateCartCount();
    // shop tab buttons
    const tabs = document.querySelectorAll('.tab'); tabs.forEach(t=> t.addEventListener('click', function(){ tabs.forEach(x=>x.classList.remove('active')); this.classList.add('active'); const zone=this.dataset.tab; renderShop(zone); }));
    // initial shop render
    renderShop('all');
    // open cart link
    const oc = document.getElementById('open-cart'); if(oc) oc.addEventListener('click', openCartModal);
    // checkout handler inside modal (delegated)
    document.body.addEventListener('click', function(e){
      if(e.target && e.target.id==='checkout-btn'){ // simulate checkout & order creation
        const cart=getCart(); if(cart.items.length===0){ alert('Cart empty'); return; }
        const order = { id:'o'+Date.now(), items: cart.items, total: cart.items.reduce((s,i)=> s + (WPStatic.getProduct(i.id).price||0)*i.qty,0), createdAt:new Date().toISOString() };
        WPStatic.addOrder(order); localStorage.removeItem('wp_cart'); updateCartCount(); document.getElementById('cart-modal').innerHTML='<div class="card"><h3>Payment simulated</h3><p>Order reference: '+order.id+'</p><p>We will send an email confirmation (demo)</p><button onclick="document.getElementById(\'cart-modal\').hidden=true" class="btn">Close</button></div>'; alert('Order placed (demo).'); }
    });
  });
})();