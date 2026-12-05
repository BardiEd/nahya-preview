import{t as e}from"./api.BzlaOEt-.js";import{d as t,g as n,m as r,p as i,r as a,s as o,t as s,u as c}from"./icons.j0qwN6uG.js";import{o as l,t as u}from"./templates.BdygUQGf.js";import{t as d}from"./toast.BCg7E9vV.js";var f=document.querySelector(`[data-root]`),p=new URLSearchParams(location.search).get(`id`);function m(e){let t=e=>new Date(e).toISOString().replace(/[-:]/g,``).replace(/\.\d{3}/,``);return[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//Nahya Preview//AR`,`BEGIN:VEVENT`,`UID:${e.id}@nahya.preview`,`DTSTAMP:${t(e.createdAt)}`,`DTSTART:${t(e.start)}`,`DTEND:${t(e.end)}`,`SUMMARY:استشارة نحيا مع ${e.consultant.honorific} ${e.consultant.name} (تجريبي)`,`DESCRIPTION:${e.service.name} — رقم الحجز ${e.reference}`,`END:VEVENT`,`END:VCALENDAR`].join(`\r
`)}function h(e){let l=e.consultant;f.innerHTML=`
      <div class="conf__hero">
        <div class="conf__mark" aria-hidden="true"><span></span><span></span><span></span>${s(`check`)}</div>
        <p class="eyebrow">تم تأكيد الحجز</p>
        <h1>موعدك مؤكَّد، ${o(e.participants[0]?.firstName??``)}</h1>
        <p>رقم الحجز <b dir="ltr">${o(e.reference)}</b>. أرسلنا — افتراضيًا في هذه المعاينة — تأكيدًا إلى الجوال <bdi dir="ltr">${o(e.contactMasked)}</bdi>.</p>
      </div>
      <article class="conf__card card">
        <header class="conf__who">${u(l)}<div><h2>${o(l.honorific)} ${o(l.name)}</h2><p>${o(l.title)}</p></div><span class="badge">${s(`check-circle`)}مؤكَّد</span></header>
        <div class="conf__when">
          <div><small>التاريخ</small><b>${a(e.start)}</b></div>
          <div><small>الوقت (الرياض)</small><b>${n(e.start)} – ${n(e.end)}</b></div>
          <div><small>الطريقة</small><b>${c[e.mode]}</b></div>
        </div>
        <dl class="rows">
          <div><dt>الخدمة</dt><dd>${o(e.service.name)} · ${e.service.durationMin} دقيقة</dd></div>
          <div><dt>المشاركون</dt><dd>${e.participants.map(e=>`${o(e.firstName)} (${r[e.relation]})`).join(`، `)}</dd></div>
          <div><dt>طريقة الدفع</dt><dd>${i[e.paymentMethod]} — تجريبي</dd></div>
          <div><dt>سعر الاستشارة</dt><dd>${t(e.price)}</dd></div>
          ${e.discount.amount?`<div class="minus"><dt>الخصم</dt><dd>− ${t(e.discount)}</dd></div>`:``}
          <div><dt>ضريبة القيمة المضافة</dt><dd>${t(e.vat)}</dd></div>
          <div class="total"><dt>الإجمالي (لم يُخصم أي مبلغ)</dt><dd>${t(e.total)}</dd></div>
        </dl>
        <div class="conf__actions">
          <a class="btn" href="/nahya-preview/account/appointments">${s(`calendar`)}مواعيدي</a>
          <button type="button" class="btn btn--ghost" data-ics>${s(`plus`)}أضِف إلى التقويم</button>
          <a class="btn btn--ghost" href="/nahya-preview/consultants/${o(l.slug)}">ملف المستشار</a>
        </div>
      </article>
      <section class="conf__next">
        <h2>ماذا بعد؟</h2>
        <ol class="timeline">
          <li class="is-done"><div><b>تأكيد الموعد</b><p>حُجز الموعد باسمك، ويظهر الآن في «مواعيدي».</p></div></li>
          <li class="is-current"><div><b>تذكير قبل الاستشارة</b><p>تصلك رسالة قبل 24 ساعة وقبل ساعة من الموعد (في النسخة الفعلية).</p></div></li>
          <li><div><b>${e.mode===`online`?`دخول غرفة الاستشارة`:`الحضور إلى المكتب`}</b><p>${e.mode===`online`?`يظهر زر الدخول في «مواعيدي» قبل الموعد بـ 10 دقائق.`:`احرص على الحضور قبل الموعد بـ 10 دقائق.`}</p></div></li>
          <li><div><b>المتابعة بين الاستشارات</b><p>أهداف وتمارين قصيرة يضعها المستشار معك بعد الاستشارة.</p></div></li>
        </ol>
      </section>`,f.querySelector(`[data-ics]`).addEventListener(`click`,()=>{let t=URL.createObjectURL(new Blob([m(e)],{type:`text/calendar`}));Object.assign(document.createElement(`a`),{href:t,download:`nahya-${e.reference}.ics`}).click(),setTimeout(()=>URL.revokeObjectURL(t),1e3),d(`تم تجهيز ملف التقويم`)})}(async()=>{if(!p)f.innerHTML=l(`empty`,`لا يوجد حجز لعرضه`,`افتح هذه الصفحة من رابط تأكيد الحجز، أو راجع مواعيدك.`,`<a class="btn btn--sm" href="/nahya-preview/account/appointments">مواعيدي</a>`);else try{let t=await e.getBooking(p);t?h(t):f.innerHTML=l(`empty`,`لم نعثر على هذا الحجز`,`قد تكون بيانات المعاينة قد مُسحت من هذا المتصفح.`,`<a class="btn btn--sm" href="/nahya-preview/consultants">ابحث عن مستشار</a>`)}catch{f.innerHTML=l(`error`,`تعذّر تحميل الحجز`,`حاول مرة أخرى بعد قليل.`,`<button class="btn btn--sm" onclick="location.reload()">إعادة المحاولة</button>`)}})();