"use client";

import {ShoppingBag,Truck,ShieldCheck,HeartHandshake,ArrowRight,ChevronRight} from "lucide-react";
import Navbar from "@/components/Navbar";\nimport Link from "next/link";\nimport {getProductSlug} from "@/lib/product-slug";
import {useProductCatalog} from "@/lib/useProductCatalog";
import {useCart} from "@/context/CartContext";

export default function Home(){
 const catalog=useProductCatalog();
 const {add,count}=useCart();
 return <>
  <Navbar/>
  <main>
   <section className="hero">
    <div className="container hero-inner">
      <div className="hero-copy">
       <div className="eyebrow"><span className="dot"/> Gustul autentic al Greciei</div>
       <h1>Gustul Egeei <span>la tine acasă.</span></h1>
       <p>Produse grecești alese cu grijă: ulei de măsline, măsline Kalamata, feta, miere, condimente și specialități din Grecia.</p>
       <div className="hero-actions"><a href="#produse" className="btn btn-primary">Vezi produsele <ArrowRight size={17}/></a><a href="#livrare" className="btn btn-secondary">Livrare în România</a></div>
       <div className="hero-trust"><span><b>✓</b> Produse grecești</span><span><b>✓</b> Ambalare atentă</span><span><b>✓</b> Comandă simplă</span></div>
      </div>
      <div className="hero-visual"><img src="/hero-grecia.png" alt="Coș cu produse grecești, ulei de măsline, măsline și brânzeturi"/></div>
    </div>
   </section>

   <section id="despre" className="section intro">
    <div className="container intro-grid">
      <div><div className="kicker">Bine ai venit</div><h2>Gustul Greciei, ales pentru masa ta.</h2></div>
      <p>Descoperă produse inspirate din bucătăria grecească și din tradițiile grecești. Construim treptat un catalog de produse autentice, cu informații clare și comandă simplă.</p>
    </div>
    <div className="container features">
      <div className="feature"><div className="icon">🫒</div><h3>Produse grecești</h3><p>Uleiuri, măsline, brânzeturi, miere și specialități.</p></div>
      <div className="feature"><div className="icon">🇬🇷</div><h3>Inspirație din Grecia</h3><p>Selecții cu specific egeean și gust autentic.</p></div>
      <div className="feature"><div className="icon">📦</div><h3>Ambalare atentă</h3><p>Pregătim produsele cu grijă pentru transport.</p></div>
      <div className="feature"><div className="icon">💬</div><h3>Comandă ușoară</h3><p>Găsești produsele și informațiile esențiale rapid.</p></div>
    </div>
   </section>

   <section id="categorii" className="section alt categories">
    <div className="container"><div className="section-head"><div><div className="kicker">Categorii</div><h2>Arome pentru fiecare masă.</h2></div><p>O structură simplă, construită pentru un magazin alimentar grecesc.</p></div>
     <div className="category-grid">{[["🫒","Ulei de măsline"],["🫙","Măsline"],["🧀","Brânzeturi"],["🍯","Miere"],["🌿","Condimente"],["🍰","Dulciuri & specialități"]].map(([icon,name])=><a href="#produse" className="category" key={name}><span>{icon}</span><div><strong>{name}</strong><small>Descoperă selecția</small></div><ChevronRight size={19}/></a>)}</div>
    </div>
   </section>

   <section id="produse" className="section">
    <div className="container"><div className="section-head"><div><div className="kicker">Produse</div><h2>Preferatele Greciei.</h2></div><p>Selecție inițială de 20 de produse propuse. Prețurile, gramajele, brandurile și fotografiile sunt orientative până la confirmarea furnizorului.</p></div>
     <div className="products">{catalog.map(p=><article className="product" key={p.id}><Link href={`/produs/${getProductSlug(p)}`} aria-label={`Vezi ${p.name}`}><img className="product-img" src={p.image} alt={p.name}/></Link><div className="product-body"><div className="product-cat">{p.category}</div><h3><Link href={`/produs/${getProductSlug(p)}`}>{p.name}</Link></h3><p>{p.description}</p><div className="price">{p.price}</div><Link className="product-details-link" href={`/produs/${getProductSlug(p)}`}>Vezi detalii produs →</Link><button className="product-btn" onClick={()=>add(p.id)}>Adaugă în coș</button></div></article>)}</div>
    </div>
   </section>

   <section id="comanda" className="section order-section"><div className="container split"><div><div className="kicker">Comandă</div><h2>Tu alegi. Noi pregătim.</h2><p>Comanda este gândită să fie simplă: alegi produsele, le adaugi în coș și apoi stabilim detaliile de livrare. În versiunea finală putem conecta plata online și procesarea automată a comenzilor.</p><a className="btn btn-primary" href="#produse">Începe cumpărăturile <ArrowRight size={17}/></a></div><div className="info-card"><h3>Ai nevoie de un produs anume?</h3><p>Trimite-ne denumirea sau fotografia produsului și îl putem adăuga în catalog când avem disponibilitatea furnizorului.</p></div></div></section>

   <section id="livrare" className="section alt"><div className="container"><div className="section-head"><div><div className="kicker">Livrare</div><h2>Din Grecia, până la ușa ta.</h2></div><p>Transport gratuit pentru comenzile de minimum 400 lei. Pentru comenzile sub acest prag, transportul este 69 lei.</p></div><div className="features"><div className="feature"><Truck className="icon" color="var(--blue)"/><h3>Livrare în România</h3><p>Transport gratuit de la 400 lei. Pentru comenzile sub 400 lei, transportul este 69 lei.</p></div><div className="feature"><ShieldCheck className="icon" color="var(--green)"/><h3>Ambalare sigură</h3><p>Produsele sunt pregătite cu atenție pentru transport.</p></div><div className="feature"><HeartHandshake className="icon" color="var(--blue)"/><h3>Suport</h3><p>Te ajutăm cu disponibilitatea și detaliile comenzilor.</p></div></div></div></section>

   <section className="section cosram-partner"><div className="container"><div className="cosram-panel"><div className="cosram-label">Fondatorul proiectului</div><h2>Gustul Egeei este un proiect conceput și fondat de <a href="https://cosram.ro/" target="_blank" rel="noopener noreferrer">COSRAM AUTO SRL</a>.</h2><p>Prin infrastructura logistică și flota proprie COSRAM AUTO SRL, produsele sunt aduse direct din Grecia în România. Descoperă și <a href="https://cosram.ro/" target="_blank" rel="noopener noreferrer">cosram.ro</a>.</p></div></div></section>

   <section id="promotii" className="section promo"><div className="container promo-box"><div><div className="kicker">Promoții</div><h2>Descoperă gusturi noi.</h2><p>Zona este pregătită pentru oferte, pachete și produse sezoniere atunci când catalogul real este disponibil.</p></div><a className="btn btn-secondary" href="#produse">Vezi produsele</a></div></section>

   <section id="recenzii" className="section"><div className="container"><div className="section-head"><div><div className="kicker">Recenzii</div><h2>Părerea clienților contează.</h2></div><p>După lansare, aici vor putea fi afișate recenziile reale ale clienților.</p></div><div className="reviews"><div className="review"><div className="stars">★★★★★</div><p>„Uleiul de măsline a fost foarte aromat și livrarea rapidă.”</p><strong>Client verificat</strong></div><div className="review"><div className="stars">★★★★★</div><p>„Măslinele Kalamata sunt exact genul de produs pe care îl căutam.”</p><strong>Client verificat</strong></div><div className="review"><div className="stars">★★★★★</div><p>„Site simplu, produse interesante și comunicare foarte bună.”</p><strong>Client verificat</strong></div></div></div></section>
  </main>
  <footer className="footer"><div className="container"><div className="footer-grid">
  <div><img src="/logo.png" alt="gustulegeei.ro" className="footer-logo"/><p>Gustul Greciei și al Egeei, cu produse pentru masa de zi cu zi.</p></div>
  <div><h3>Magazin</h3><p><a href="#produse">Produse</a><br/><a href="#categorii">Categorii</a><br/><a href="#livrare">Livrare și plată</a><br/><a href="#comanda">Comandă</a></p></div>
  <div><h3>Informații</h3><p>
    <a href="/despre-noi">Despre noi</a><br/>
    <a href="https://cosram.ro/" target="_blank" rel="noopener noreferrer">Fondator: COSRAM AUTO SRL</a><br/>
    <a href="/contact">Contact</a><br/>
    <a href="/termeni-si-conditii">Termeni și condiții</a><br/>
    <a href="/retragere-si-retur">Retragere și retur</a><br/>
    <a href="/politica-de-confidentialitate">Politica de confidențialitate</a><br/>
    <a href="/politica-cookies">Politica de cookies</a><br/>
    <a href="/anpc-si-sal">ANPC / soluționarea litigiilor</a>
  </p></div>
</div>
<div className="footer-bottom">© 2026 gustulegeei.ro · Proiect fondat de <a href="https://cosram.ro/" target="_blank" rel="noopener noreferrer">COSRAM AUTO SRL</a> · Toate drepturile rezervate. · <a href="/livrare-si-plata">Livrare și plată</a> · <a href="/politica-cookies">Cookies</a></div>
</div></footer>
  <a className="cart" href="/cos" aria-label={`Deschide coșul cu ${count} produse`}><ShoppingBag/><span className="cart-count">{count}</span></a>
 </>
}
