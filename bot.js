// MODIFIEZ les réponses ici : [question affichée, mots-clés, réponse]
const FAQ=[
 ["Comment commander ?",/command|chri|talab|كيفاش/i,"Ouvrez Produits, choisissez la taille et la couleur, ajoutez au panier puis remplissez le formulaire."],
 ["Tailles et couleurs",/taille|size|lon|couleur|قياس/i,"Les tailles et couleurs disponibles sont sur la fiche de chaque produit."],
 ["Prix",/prix|taman|ch7al|chhal|ثمن/i,"Le prix est affiché sur chaque produit, en DH."],
 ["Livraison",/livr|tawsil|توصيل/i,"Contactez-nous pour le délai et le prix de livraison dans votre ville."],
 ["Parler à l’équipe",/contact|whats|wtsp|num/i,'<a href="contact.html">Ouvrir la page Contact</a>']
];
(()=>{
  const el=(t,css,html)=>{const e=document.createElement(t);e.style.cssText=css;e.innerHTML=html||"";return e};
  const open=el("button","position:fixed;right:16px;bottom:16px;z-index:5;border:2px solid #fff","Aide");
  const box=el("div","position:fixed;right:16px;bottom:72px;z-index:5;width:min(320px,92vw);background:#fff;color:#000;border:2px solid #000;padding:12px;display:none");
  const log=el("div","max-height:220px;overflow:auto;margin-bottom:8px","<p>Salam 👋 Comment vous aider ?</p>");
  const chips=el("div","display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px");
  const form=el("form","",'<input placeholder="Votre question" maxlength="200" aria-label="Votre question">');
  const say=(q,a)=>{const p=el("p","font-weight:700");p.textContent=q;log.append(p,el("p","",a));log.scrollTop=log.scrollHeight};
  FAQ.forEach(([q,,a])=>{const b=el("button","font-size:13px;padding:4px 10px",q);b.onclick=()=>say(q,a);chips.append(b)});
  form.onsubmit=e=>{e.preventDefault();const i=form.firstChild,q=i.value.trim();if(!q)return;
    const f=FAQ.find(x=>x[1].test(q));say(q,f?f[2]:'Je n’ai pas la réponse. <a href="contact.html">Contactez-nous</a>.');i.value=""};
  open.onclick=()=>box.style.display=box.style.display==="none"?"block":"none";
  box.append(log,chips,form);document.body.append(box,open);
})();
