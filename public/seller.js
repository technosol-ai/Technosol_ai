const fill=c=>document.querySelectorAll("[data-s]").forEach(e=>e.textContent=c[e.dataset.s]||"To be added by the seller before sales open");
fetch("/api",{method:"POST",headers:{"Content-Type":"application/json"},body:'{"action":"config"}'}).then(r=>r.json()).then(fill).catch(()=>fill({}));
