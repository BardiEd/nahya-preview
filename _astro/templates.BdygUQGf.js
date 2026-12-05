import{c as e,d as t,h as n,l as r,s as i,t as a,u as o}from"./icons.j0qwN6uG.js";var s=[`linear-gradient(150deg,#5bc9a0,#18697e)`,`linear-gradient(150deg,#288f85,#103f3b)`,`linear-gradient(150deg,#55c6a0,#288f85)`,`linear-gradient(150deg,#16566a,#0a2a27)`,`linear-gradient(150deg,#36a594,#16566a)`,`linear-gradient(150deg,#1d7068,#103f3b)`,`linear-gradient(150deg,#48b89a,#1b7281)`,`linear-gradient(150deg,#0f3f4f,#288f85)`,`linear-gradient(150deg,#6fcfaa,#288f85)`,`linear-gradient(150deg,#1b5b55,#16566a)`,`linear-gradient(150deg,#3aa38d,#103f3b)`,`linear-gradient(150deg,#16566a,#55c6a0)`,`linear-gradient(150deg,#27938d,#0f3f4f)`,`linear-gradient(150deg,#164c47,#36a594)`,`linear-gradient(150deg,#5bc9a0,#16566a)`],c=e=>s[e%s.length];function l(e,t=``){return`<span class="avatar${t?` avatar--${t}`:``}" style="--av:${c(e.avatarTone)}" role="img" aria-label="${i(e.name)} (صورة رمزية)">${i(e.initials)}</span>`}function u(s,c,u={}){let d=s.nextAvailable?n(s.nextAvailable):`لا مواعيد خلال 3 أسابيع`,f=s.kinds.map(t=>e[t]).join(` · `),p=s.modes.map(e=>o[e]).join(` · `),m=s.verified?`<span class="badge" title="تمت مراجعة الهوية والمؤهلات (بيانات تجريبية)">${a(`verified`)}موثّق</span>`:`<span class="badge badge--ivory" title="الوثائق قيد المراجعة">${a(`clock`)}قيد التوثيق</span>`,h=u.reasons?.length?`<ul class="cc__reasons">${u.reasons.map(e=>`<li>${a(`check`)}${i(e)}</li>`).join(``)}</ul>`:``,g=u.score===void 0?``:`<span class="cc__score" aria-label="توافق مع تفضيلاتك ${u.score}٪" title="نسبة توافق المستشار مع التفضيلات التي اخترتها — ليست حكمًا على وضعك"><b>${u.score}%</b> توافق</span>`;return`
<article class="cc card card--hover" data-id="${i(s.id)}">
  <a class="cc__link" href="/nahya-preview/consultants/${i(s.slug)}" aria-label="عرض ملف ${i(s.honorific)} ${i(s.name)}"></a>
  <header class="cc__head">
    ${l(s)}
    <div class="cc__who">
      <h3 class="cc__name">${i(s.honorific)} ${i(s.name)}</h3>
      <p class="cc__title">${i(s.title)}</p>
      <div class="cc__badges">${m}<span class="badge badge--petrol">${s.yearsExperience} سنة خبرة</span></div>
    </div>
    ${g}
  </header>
  <ul class="cc__focus">${s.domains.map(e=>`<li>${i(c[e]??e)}</li>`).join(``)}</ul>
  <p class="cc__helps"><span>يساعد في:</span> ${s.focus.map(i).join(`، `)}</p>
  ${h}
  <dl class="cc__meta">
    <div><dt>${a(`users`)}<span class="sr-only">أنواع الاستشارات</span></dt><dd>${i(f)}</dd></div>
    <div><dt>${a(`video`)}<span class="sr-only">طريقة الاستشارة</span></dt><dd>${i(p)}${s.modes.includes(`inperson`)?` — ${i(s.city)}`:``}</dd></div>
    <div><dt>${a(`language`)}<span class="sr-only">اللغات</span></dt><dd>${s.languages.map(e=>r[e]).join(`، `)}</dd></div>
  </dl>
  <footer class="cc__foot">
    <div class="cc__next">
      <span class="cc__label">أقرب موعد</span>
      <strong>${i(d)}</strong>
    </div>
    <div class="cc__price"><span class="cc__label">يبدأ من</span><strong>${t(s.priceFrom)}</strong><small>${s.durationFrom} دقيقة</small></div>
  </footer>
  <div class="cc__actions">
    <a class="btn btn--ghost btn--sm" href="/nahya-preview/consultants/${i(s.slug)}">عرض الملف</a>
    <a class="btn btn--sm" href="/nahya-preview/booking/${i(s.slug)}">احجز الآن ${a(`arrow-left`)}</a>
  </div>
</article>`}function d(e=3){return Array.from({length:e},()=>`
<div class="cc card cc--skeleton" aria-hidden="true">
  <div style="display:flex;gap:14px;align-items:center"><div class="skeleton" style="width:64px;height:64px;border-radius:38% 12% 38% 12%"></div>
  <div style="flex:1;display:grid;gap:8px"><div class="skeleton" style="height:18px;width:60%"></div><div class="skeleton" style="height:14px;width:80%"></div></div></div>
  <div class="skeleton" style="height:14px;width:90%;margin-top:18px"></div><div class="skeleton" style="height:14px;width:70%;margin-top:10px"></div>
  <div class="skeleton" style="height:56px;margin-top:22px"></div>
</div>`).join(``)}function f(e){return Object.fromEntries(e.map(e=>[e.slug,e.name]))}function p(e,t){return u(e.consultant,t,{reasons:e.reasons,score:e.score})}function m(e,t,n,r=``){return`<div class="state" role="${e===`error`?`alert`:`status`}">${a(e===`error`?`alert`:`search`)}<h3>${i(t)}</h3><p>${i(n)}</p>${r}</div>`}export{p as a,f as i,u as n,m as o,d as r,l as t};