/* ═══════════ KWASANS DIJITAL — App JS ═══════════ */

/* ── Traductions multilingues : FR / EN / ES / HT ── */
const I18N = {
  fr: {
    nav_home:"Accueil", nav_services:"Services", nav_shop:"Boutique", nav_about:"À propos", nav_contact:"Contact",
    btn_cta:"Commencer",
    hero_pill:"⚡ Plateforme digitale premium",
    hero_title:'Le numérique haïtien, <span class="grad">réinventé</span>.',
    hero_sub:"KWASANS DIJITAL est une plateforme e-commerce nouvelle génération : paiements en ligne, gestion des utilisateurs, espace administrateur sécurisé et interface multilingue — français, anglais, espagnol et créole haïtien.",
    hero_btn1:"Découvrir la boutique", hero_btn2:"Nos services",
    stat1:"Produits", stat2:"Langues", stat3:"Support", stat4:"Sécurisé",
    gc_live:"Paiement confirmé", gc_progress:"Progression du panier", gc_secu:"API paiement sécurisée",
    services_title:'Nos <span class="grad">services</span>', services_sub:"Une solution complète, du catalogue à la livraison.",
    s1_t:"E-commerce", s1_d:"Boutique en ligne fluide avec catalogue dynamique, panier et commandes optimisées.",
    s2_t:"Paiements API", s2_d:"Intégration d'API de paiement locales et internationales, transactions chiffrées.",
    s3_t:"Sécurité avancée", s3_d:"Authentification robuste, protection des données et espace administrateur cloisonné.",
    s4_t:"Gestion utilisateurs", s4_d:"Comptes clients, profils, historiques et rôles gérés depuis un dashboard moderne.",
    shop_title:'La <span class="grad">boutique</span>', shop_sub:"Produits sélectionnés, ajoutés au panier en un clic.",
    about_title:'À propos de <span class="grad">nous</span>',
    about_p1:"KWASANS DIJITAL (« pas vers le numérique » en créole haïtien) accompagne la transformation digitale avec une plateforme pensée pour Haïti et la diaspora : frontend moderne, backend PHP, base de données MySQL.",
    about_li1:"Interface multilingue : FR, EN, ES, HT", about_li2:"Espace administrateur complet",
    about_li3:"Paiements via API, sécurisés et traçables", about_li4:"Architecture évolutive et performante",
    contact_title:'Parlons de votre <span class="grad">projet</span>', contact_sub:"Écrivez-nous, nous répondons sous 24 h.",
    f_name:"Nom", f_email:"Email", f_msg:"Message", f_send:"Envoyer", f_ok:"✅ Message envoyé ! Merci.",
    foot_tag:"Le digital, sans frontières.", foot_copy:"© 2026 KWASANS DIJITAL — Tous droits réservés.",
    cart_title:"Votre panier", cart_total:"Total", cart_pay:"Passer au paiement", cart_empty:"Votre panier est vide.", add:"Ajouter"
  },
  en: {
    nav_home:"Home", nav_services:"Services", nav_shop:"Shop", nav_about:"About", nav_contact:"Contact",
    btn_cta:"Get started",
    hero_pill:"⚡ Premium digital platform",
    hero_title:'Haitian digital, <span class="grad">reinvented</span>.',
    hero_sub:"KWASANS DIJITAL is a next-generation e-commerce platform: online payments, user management, a secure admin area and a multilingual interface — French, English, Spanish and Haitian Creole.",
    hero_btn1:"Explore the shop", hero_btn2:"Our services",
    stat1:"Products", stat2:"Languages", stat3:"Support", stat4:"Secure",
    gc_live:"Payment confirmed", gc_progress:"Cart progress", gc_secu:"Secure payment API",
    services_title:'Our <span class="grad">services</span>', services_sub:"A complete solution, from catalog to delivery.",
    s1_t:"E-commerce", s1_d:"Smooth online store with dynamic catalog, cart and optimized checkout.",
    s2_t:"Payment APIs", s2_d:"Local and international payment API integration, encrypted transactions.",
    s3_t:"Advanced security", s3_d:"Robust authentication, data protection and isolated admin space.",
    s4_t:"User management", s4_d:"Customer accounts, profiles, history and roles in a modern dashboard.",
    shop_title:'The <span class="grad">shop</span>', shop_sub:"Handpicked products, added to cart in one click.",
    about_title:'About <span class="grad">us</span>',
    about_p1:"KWASANS DIJITAL (\"steps toward the digital\" in Haitian Creole) drives digital transformation with a platform built for Haiti and the diaspora: modern frontend, PHP backend, MySQL database.",
    about_li1:"Multilingual interface: FR, EN, ES, HT", about_li2:"Complete admin area",
    about_li3:"Secure, traceable API payments", about_li4:"Scalable, high-performance architecture",
    contact_title:"Let's talk about your <span class=\"grad\">project</span>", contact_sub:"Write to us, we reply within 24 h.",
    f_name:"Name", f_email:"Email", f_msg:"Message", f_send:"Send", f_ok:"✅ Message sent! Thank you.",
    foot_tag:"Digital, without borders.", foot_copy:"© 2026 KWASANS DIJITAL — All rights reserved.",
    cart_title:"Your cart", cart_total:"Total", cart_pay:"Checkout", cart_empty:"Your cart is empty.", add:"Add"
  },
  es: {
    nav_home:"Inicio", nav_services:"Servicios", nav_shop:"Tienda", nav_about:"Nosotros", nav_contact:"Contacto",
    btn_cta:"Empezar",
    hero_pill:"⚡ Plataforma digital premium",
    hero_title:'Lo digital haitiano, <span class="grad">reinventado</span>.',
    hero_sub:"KWASANS DIJITAL es una plataforma de comercio electrónico de nueva generación: pagos en línea, gestión de usuarios, área de administración segura e interfaz multilingüe — francés, inglés, español y criollo haitiano.",
    hero_btn1:"Descubrir la tienda", hero_btn2:"Nuestros servicios",
    stat1:"Productos", stat2:"Idiomas", stat3:"Soporte", stat4:"Seguro",
    gc_live:"Pago confirmado", gc_progress:"Progreso del carrito", gc_secu:"API de pago segura",
    services_title:'Nuestros <span class="grad">servicios</span>', services_sub:"Una solución completa, del catálogo a la entrega.",
    s1_t:"Comercio electrónico", s1_d:"Tienda en línea fluida con catálogo dinámico, carrito y pedidos optimizados.",
    s2_t:"Pagos API", s2_d:"Integración de API de pago locales e internacionales, transacciones cifradas.",
    s3_t:"Seguridad avanzada", s3_d:"Autenticación robusta, protección de datos y panel de administración aislado.",
    s4_t:"Gestión de usuarios", s4_d:"Cuentas, perfiles, historiales y roles en un panel moderno.",
    shop_title:'La <span class="grad">tienda</span>', shop_sub:"Productos seleccionados, añadidos al carrito en un clic.",
    about_title:'Sobre <span class="grad">nosotros</span>',
    about_p1:"KWASANS DIJITAL («pasos hacia lo digital» en criollo haitiano) impulsa la transformación digital con una plataforma pensada para Haití y la diáspora: frontend moderno, backend PHP, base de datos MySQL.",
    about_li1:"Interfaz multilingüe: FR, EN, ES, HT", about_li2:"Panel de administración completo",
    about_li3:"Pagos por API, seguros y trazables", about_li4:"Arquitectura escalable y eficiente",
    contact_title:'Hablemos de su <span class="grad">proyecto</span>', contact_sub:"Escríbanos, respondemos en 24 h.",
    f_name:"Nombre", f_email:"Correo", f_msg:"Mensaje", f_send:"Enviar", f_ok:"✅ ¡Mensaje enviado! Gracias.",
    foot_tag:"Lo digital, sin fronteras.", foot_copy:"© 2026 KWASANS DIJITAL — Todos los derechos reservados.",
    cart_title:"Tu carrito", cart_total:"Total", cart_pay:"Pagar", cart_empty:"Tu carrito está vacío.", add:"Añadir"
  },
  ht: {
    nav_home:"Akèy", nav_services:"Sèvis", nav_shop:"Boutik", nav_about:"Sou nou", nav_contact:"Kontak",
    btn_cta:"Kòmanse",
    hero_pill:"⚡ Yon platfòm dijital primium",
    hero_title:'Nimerik ayisyen an, <span class="grad">renouvele</span>.',
    hero_sub:"KWASANS DIJITAL se yon platfòm komès elektwonik nouvo jenerasyon: peman an liy, jesyon itilizatè, yon zòn administratè sekirize ak yon entèfas plizyè lang — franse, angle, panyòl ak kreyòl ayisyen.",
    hero_btn1:"Dekouvri boutik la", hero_btn2:"Sèvis nou yo",
    stat1:"Pwodwi", stat2:"Lang", stat3:"Sipò", stat4:"Sekirize",
    gc_live:"Peman konfime", gc_progress:"Pwogrè panye a", gc_secu:"API peman sekirize",
    services_title:'Sèvis <span class="grad">nou yo</span>', services_sub:"Yon solisyon konplè, depi katalo a jouk nan livrezon an.",
    s1_t:"Komès elektwonik", s1_d:"Yon boutik an liy ki fluid ak katalo dinamik, panye ak kòmand optimize.",
    s2_t:"Peman API", s2_d:"Entegrasyon API peman lokal ak entènasyonal, tranzaksyon chifre.",
    s3_t:"Sekirite avanse", s3_d:"Otantifikasyon solid, pwoteksyon done ak zòn administratè separe.",
    s4_t:"Jesyon itilizatè", s4_d:"Kont kliyan, pwofil, istwa ak wòl nan yon tablo bò dimansyon modèn.",
    shop_title:'<span class="grad">Boutik</span> la', shop_sub:"Pwodwi chwazi, ajoute nan panye a nan yon klik.",
    about_title:'Sou <span class="grad">nou</span>',
    about_p1:"KWASANS DIJITAL akonpaye transfòmasyon dijital la ak yon platfòm ki fèt pou Ayiti ak dyaspora a: frontend modèn, backend PHP, baz done MySQL.",
    about_li1:"Entèfas plizyè lang: FR, EN, ES, HT", about_li2:"Zòn administratè konplè",
    about_li3:"Peman via API, sekirize ak traçab", about_li4:"Achitekti evolutif ak pèfòman",
    contact_title:'Ann pale de <span class="grad">pwojè</span> ou', contact_sub:"Ekri nou, n ap reponn nan 24 èdtan.",
    f_name:"Non", f_email:"Imèl", f_msg:"Mesaj", f_send:"Voye", f_ok:"✅ Mesaj la voye! Mèsi.",
    foot_tag:"Dijital la, san fwontyè.", foot_copy:"© 2026 KWASANS DIJITAL — Tout dwa rezève.",
    cart_title:"Panye ou", cart_total:"Total", cart_pay:"Peye", cart_empty:"Panye ou vid.", add:"Ajoute"
  }
};

/* ── Produits de démonstration ── */
const PRODUCTS = [
  {id:1, emoji:"📱", fr:"Smartphone Nova X",   en:"Nova X Smartphone", es:"Smartphone Nova X",   ht:"Telefon Nova X",   price:299,
   d:{fr:"Écran AMOLED 6,7\", 128 Go, batterie 5000 mAh.", en:"6.7\" AMOLED, 128 GB, 5000 mAh battery.", es:"Pantalla AMOLED 6,7\", 128 GB, 5000 mAh.", ht:"Ekran AMOLED 6,7\", 128 Go, batri 5000 mAh."}},
  {id:2, emoji:"🎧", fr:"Casque Audio Pro",    en:"Audio Pro Headset", es:"Auriculares Pro",     ht:"Kask Odyo Pro",    price:89,
   d:{fr:"Réduction de bruit active, 40 h d'autonomie.", en:"Active noise cancelling, 40 h battery.", es:"Cancelación de ruido, 40 h de batería.", ht:"Reduksyon bri aktif, 40 èdtan otonomi."}},
  {id:3, emoji:"⌚", fr:"Montre Connectée",     en:"Smart Watch",       es:"Reloj Inteligente",   ht:"Mont Konekte",     price:149,
   d:{fr:"Cardiaque, GPS et notifications intelligentes.", en:"Heart rate, GPS and smart alerts.", es:"Cardíaco, GPS y notificaciones inteligentes.", ht:"Kadyak, GPS ak notifikasyon entelijan."}},
  {id:4, emoji:"💻", fr:"Laptop UltraBook 14", en:"UltraBook 14 Laptop", es:"Laptop UltraBook 14",ht:"Ultrapòtab 14",   price:749,
   d:{fr:"Intel i7, 16 Go RAM, SSD 512 Go, 1,2 kg.", en:"Intel i7, 16 GB RAM, 512 GB SSD, 1.2 kg.", es:"Intel i7, 16 GB RAM, SSD 512 GB, 1,2 kg.", ht:"Intel i7, 16 Go RAM, SSD 512 Go, 1,2 kg."}},
  {id:5, emoji:"📸", fr:"Appareil Photo Z20",  en:"Z20 Camera",        es:"Cámara Z20",          ht:"Kamera Z20",       price:499,
   d:{fr:"24 Mpx, vidéo 4K, stabilisation optique.", en:"24 MP, 4K video, optical stabilization.", es:"24 MP, vídeo 4K, estabilización óptica.", ht:"24 Mpx, videyo 4K, estabilizasyon optik."}},
  {id:6, emoji:"🔌", fr:"Chargeur Rapide 65W", en:"65W Fast Charger",  es:"Cargador Rápido 65W", ht:"Chajè Rapid 65W",  price:29,
   d:{fr:"USB-C Power Delivery, charge 0→80% en 30 min.", en:"USB-C Power Delivery, 0→80% in 30 min.", es:"USB-C Power Delivery, 0→80% en 30 min.", ht:"USB-C Power Delivery, 0→80% nan 30 min."}}
];

let LANG = localStorage.getItem("kd_lang") || "fr";
let CART = JSON.parse(localStorage.getItem("kd_cart") || "[]");

const $ = (s) => document.querySelector(s);

/* ── Appliquer la langue ── */
function applyLang(lang){
  LANG = lang;
  localStorage.setItem("kd_lang", lang);
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.dataset.i18n;
    if (I18N[lang][key]) el.innerHTML = I18N[lang][key];
  });
  renderProducts();
  renderCart();
}

/* ── Rendu produits ── */
function renderProducts(){
  $("#productGrid").innerHTML = PRODUCTS.map(p=>`
    <article class="card product reveal visible">
      <div class="product__img">${p.emoji}</div>
      <div class="product__body">
        <h3>${p[LANG]}</h3>
        <p class="product__desc">${p.d[LANG]}</p>
        <div class="product__foot">
          <span class="price">$${p.price.toFixed(2)}</span>
          <button class="btn btn--primary" onclick="addToCart(${p.id})">＋ ${I18N[LANG].add}</button>
        </div>
      </div>
    </article>`).join("");
}

/* ── Panier ── */
function addToCart(id){
  const item = CART.find(i=>i.id===id);
  item ? item.qty++ : CART.push({id, qty:1});
  saveCart(); openCart();
}
function removeFromCart(id){ CART = CART.filter(i=>i.id!==id); saveCart(); }
function saveCart(){
  localStorage.setItem("kd_cart", JSON.stringify(CART));
  renderCart();
}
function renderCart(){
  const count = CART.reduce((s,i)=>s+i.qty,0);
  $("#cartCount").textContent = count;
  const list = $("#cartList");
  if (!CART.length){
    list.innerHTML = `<li class="cart-empty">${I18N[LANG].cart_empty}</li>`;
    $("#cartTotal").textContent = "$0.00";
    return;
  }
  let total = 0;
  list.innerHTML = CART.map(i=>{
    const p = PRODUCTS.find(x=>x.id===i.id);
    total += p.price * i.qty;
    return `<li class="cart-item">
      <span>${p.emoji} ${p[LANG]} × ${i.qty}</span>
      <span><strong class="price">$${(p.price*i.qty).toFixed(2)}</strong>
      <button onclick="removeFromCart(${i.id})" aria-label="Retirer">✕</button></span>
    </li>`;
  }).join("");
  $("#cartTotal").textContent = "$" + total.toFixed(2);
}
function openCart(){ $("#cartDrawer").classList.add("open"); }
function closeCart(){ $("#cartDrawer").classList.remove("open"); }

/* ── Événements ── */
document.addEventListener("DOMContentLoaded", ()=>{
  applyLang(LANG);
  $("#langSelect").value = LANG;

  $("#langSelect").addEventListener("change", e => applyLang(e.target.value));
  $("#cartBtn").addEventListener("click", openCart);
  $("#closeCart").addEventListener("click", closeCart);
  $("#cartDrawer").addEventListener("click", e => { if (e.target.id==="cartDrawer") closeCart(); });
  $("#burger").addEventListener("click", ()=> $("#nav").classList.toggle("open"));
  document.querySelectorAll(".nav a").forEach(a=>
    a.addEventListener("click", ()=> $("#nav").classList.remove("open")));

  $("#contactForm").addEventListener("submit", e=>{
    e.preventDefault();
    $("#formOk").hidden = false;
    e.target.querySelectorAll("input,textarea").forEach(f=>f.value="");
    setTimeout(()=> $("#formOk").hidden = true, 4000);
  });

  /* Animations au défilement */
  const io = new IntersectionObserver(entries=>{
    entries.forEach(en=> en.isIntersecting && en.target.classList.add("visible"));
  },{threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=> io.observe(el));
});
