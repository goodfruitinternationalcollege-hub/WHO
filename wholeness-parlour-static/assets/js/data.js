(function(window){
  const KEY='wp_static_v1';
  const defaultData={
    products:[
      {id:'p1',zone:'fiction',title:'The Wandering Psalm',short:'A poetic novel of hope',price:1200,image:'assets/images/book1.svg'},
      {id:'p2',zone:'fiction',title:'First Light',short:'Romance & redemption',price:800,image:'assets/images/book2.svg'},
      {id:'e1',zone:'epamphlet',title:'Faith & Purpose — Mini',short:'Quick guide to purpose',price:0,image:'assets/images/ep1.svg'}
    ],
    orders:[],
    users:[],
    settings:{adminCode:'MASTER-ADMIN-2025'}
  };
  function load(){ const raw=localStorage.getItem(KEY); if(!raw){ localStorage.setItem(KEY,JSON.stringify(defaultData)); return JSON.parse(JSON.stringify(defaultData)); } return JSON.parse(raw); }
  function save(data){ localStorage.setItem(KEY,JSON.stringify(data)); }
  function getProducts(){ return load().products; }
  function getProductsByZone(z){ return getProducts().filter(p=>p.zone===z); }
  function getProduct(id){ return getProducts().find(p=>p.id===id); }
  function addProduct(p){ const d=load(); d.products.unshift(p); save(d); }
  function updateProduct(id,ch){ const d=load(); const i=d.products.findIndex(x=>x.id===id); if(i>-1){ d.products[i]=Object.assign({},d.products[i],ch); save(d); } }
  function deleteProduct(id){ const d=load(); d.products=d.products.filter(x=>x.id!==id); save(d); }
  function addOrder(o){ const d=load(); d.orders.push(o); save(d); }
  function getOrders(){ return load().orders; }
  function addUser(u){ const d=load(); d.users.push(u); save(d); }
  function findUserByEmail(email){ return load().users.find(u=>u.email===email); }
  function getSettings(){ return load().settings; }
  window.WPStatic={load,save,getProducts,getProductsByZone,getProduct,addProduct,updateProduct,deleteProduct,addOrder,getOrders,addUser,findUserByEmail,getSettings};
})(window);