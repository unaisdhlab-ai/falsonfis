(() => {
  'use strict';

  const APP_KEY = 'falcon_v29_admin_workflow_correction';
  const LEGACY_KEYS = [
    'falcon_v11_school_portal','falcon_v13_school_portal','falcon_v14_school_portal','falcon_v19_school_portal','falcon_v21_school_portal','falcon_v25_drive_storage_portal','falcon_v26_public_mobile_polish','falcon_v28_receipt_download_fix'
  ];
  try { LEGACY_KEYS.forEach(k => localStorage.removeItem(k)); } catch (_) {}

  const app = document.getElementById('app');
  const toastEl = document.getElementById('toast');

  const SCHOOL_INSTAGRAM = 'https://www.instagram.com/falconschoolnuh?igsh=MWJxcTZtenh3enVpMQ==';
  const SCHOOL_WHATSAPP_NUMBER = '919813181910';
  const SCHOOL_WHATSAPP = 'https://wa.me/' + SCHOOL_WHATSAPP_NUMBER + '?text=' + encodeURIComponent('Hello Falcon Alif International School, I need assistance regarding admission or school enquiry.');

  const icons = {
    menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
    academic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H21"/><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H21v20H6.5A2.5 2.5 0 0 1 4 19.5v-15Z"/></svg>',
    users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    rupee:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 5h10M7 9h10"/><path d="M9 5c5 0 6 8-1 8H7l8 6"/></svg>',
    whatsapp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.4-4.9A8.4 8.4 0 1 1 20.5 11.7Z"/><path d="M8.7 8.4c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.4.5c-.1.1-.2.3-.1.5.4.8 1.2 1.9 2.3 2.5.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.6 0 .6-.4 1.5-1 1.8-.6.3-2.6.1-4.7-1.9-2-2-2.7-4.4-2.4-5.2Z"/></svg>',
    instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>',
    attendance:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 15l2 2 5-5"/></svg>',
    marks:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>',
    media:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
    staff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/></svg>',
    website:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M8 15h8"/></svg>',
    settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 15.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5Z"/><path d="M19.4 15a1.8 1.8 0 0 0 .36 2l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.8 1.8 0 0 0-2-.36 1.8 1.8 0 0 0-1 1.64V21a2 2 0 0 1-4 0v-.09a1.8 1.8 0 0 0-1-1.64 1.8 1.8 0 0 0-2 .36l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.8 1.8 0 0 0 .36-2 1.8 1.8 0 0 0-1.64-1H3a2 2 0 0 1 0-4h.09a1.8 1.8 0 0 0 1.64-1 1.8 1.8 0 0 0-.36-2l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.8 1.8 0 0 0 2 .36H9.2A1.8 1.8 0 0 0 10 3.09V3a2 2 0 0 1 4 0v.09a1.8 1.8 0 0 0 1 1.64 1.8 1.8 0 0 0 2-.36l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.8 1.8 0 0 0-.36 2v.01a1.8 1.8 0 0 0 1.64 1H21a2 2 0 0 1 0 4h-.09a1.8 1.8 0 0 0-1.51.79Z"/></svg>',
    receipt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    complaint:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a4 4 0 0 1-4 4H7l-4 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"/></svg>',
    lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>',
    upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/></svg>',
    check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>',
    finance:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-7"/></svg>',
    plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
    search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>'
  };

  const translations = {
    en: {home:'Home', about:'About', academics:'Academics', life:'Life at Falcon', admissions:'Admissions', contact:'Contact', dashboard:'Dashboard', fees:'Fee Collection', whatsapp:'WhatsApp Center', finance:'Income & Expenses', staffDuties:'Staff & Duties', exams:'Exams & Marks', academicMonitoring:'Academic Monitoring', students:'Students', website:'Website Manager', reports:'Reports', settings:'Settings', attendance:'Attendance', attendanceOverview:'Attendance Overview', marks:'Marks & Progress', moments:'Student Moments', complaints:'Complaints', receipts:'Receipts', logout:'Sign out', payNow:'Pay Now', language:'हिन्दी'},
    hi: {home:'होम', about:'परिचय', academics:'शिक्षा', life:'फाल्कन जीवन', admissions:'प्रवेश', contact:'संपर्क', dashboard:'डैशबोर्ड', fees:'शुल्क संग्रह', whatsapp:'व्हाट्सऐप सेंटर', finance:'आय और खर्च', staffDuties:'स्टाफ ड्यूटी', exams:'परीक्षा और अंक', academicMonitoring:'शैक्षणिक निगरानी', students:'विद्यार्थी', website:'वेबसाइट मैनेजर', reports:'रिपोर्ट', settings:'सेटिंग्स', attendance:'उपस्थिति', attendanceOverview:'उपस्थिति अवलोकन', marks:'अंक और प्रगति', moments:'बच्चे के विशेष पल', complaints:'शिकायतें', receipts:'रसीदें', logout:'बाहर निकलें', payNow:'अभी भुगतान करें', language:'English'}
  };

  const sampleRows = [
    {'AD NO':'2825260004','STUDENTS NAME':'Sabnam','CLASS':'Grade 9','GUARDIAN NAME':'Shakeela','GUARDIAN PHONE':'7206650593','FATHER NAME':'Iqbal','MOTHER NAME':'Shakeela','TOTAL TO PAY NOW':'6600','1ST INSTALLMENT REMAINING':'3000','BOOKS REMAINING':'1600','ANNUAL FEE REMAINING':'2000','TRANSPORT REMAINING':'0'},
    {'AD NO':'2825260005','STUDENTS NAME':'Mohd Ali','CLASS':'Grade 9','GUARDIAN NAME':'Shakeela','GUARDIAN PHONE':'7206650593','FATHER NAME':'Iqbal','MOTHER NAME':'Shakeela','TOTAL TO PAY NOW':'6500','1ST INSTALLMENT REMAINING':'3000','BOOKS REMAINING':'1500','ANNUAL FEE REMAINING':'2000','TRANSPORT REMAINING':'0'},
    {'AD NO':'2825260101','STUDENTS NAME':'Ayaan Khan','CLASS':'Grade 6','GUARDIAN NAME':'Rashida','GUARDIAN PHONE':'9876543210','FATHER NAME':'Imran Khan','MOTHER NAME':'Rashida','TOTAL TO PAY NOW':'4500','1ST INSTALLMENT REMAINING':'3000','BOOKS REMAINING':'1500','ANNUAL FEE REMAINING':'0','TRANSPORT REMAINING':'0'},
    {'AD NO':'2825260110','STUDENTS NAME':'Sara Parveen','CLASS':'Grade 4','GUARDIAN NAME':'Nasreen','GUARDIAN PHONE':'9123456789','FATHER NAME':'Salman','MOTHER NAME':'Nasreen','TOTAL TO PAY NOW':'0','1ST INSTALLMENT REMAINING':'0','BOOKS REMAINING':'0','ANNUAL FEE REMAINING':'0','TRANSPORT REMAINING':'0'}
  ];

  const defaultWebsite = {
    heroTitle:'Falcon Alif International School',
    heroText:'A growing school community of 400+ students, built on academic progress, discipline, values and parent partnership.',
    aboutTitle:'A caring campus for learning, confidence and values.',
    aboutText:'Falcon is growing with a focused 400-student community. The school is committed to academic progress, discipline, values and strong parent partnership.',
    directorName:'Director', principalName:'Principal',
    directorMessage:'Education is a responsibility that shapes the future of every child. Our goal is to guide students with knowledge, discipline and values.',
    principalMessage:'Academic progress, attendance, teacher guidance and parent cooperation are the foundation of student success.',
    directorPhoto:'', principalPhoto:'',
    mission:'To provide quality education with character, confidence and responsibility.',
    vision:'To develop responsible learners prepared for future opportunities.',
    admissionsNotice:'Admissions enquiry is open. Contact the school office through WhatsApp for assistance.',
    address:'Falcon Alif International School, Nuh', phone:'+91 9813181910', email:'falconint12@gmail.com',
    heroImage:'assets/public-hero.svg', classroomImage:'assets/academics-photo.svg', achievementImage:'assets/achievement-photo.svg', galleryImage:'assets/campus-life.svg',
    publicEvents:[
      {title:'Annual Day & Cultural Programs', date:'School Events', description:'Celebrations, performances and stage activities published after school approval.', image:'assets/campus-life.svg'},
      {title:'Student Achievements', date:'Achievements', description:'Prize winners, competitions and special student moments highlighted with care.', image:'assets/achievement-photo.svg'},
      {title:'Classroom Activities', date:'Academics', description:'Learning activities, projects and class updates managed by the school team.', image:'assets/academics-photo.svg'}
    ]
  };

  function safe(v){return (v ?? '').toString();}
  function esc(v){return safe(v).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));}
  function tr(k){return (translations[state.lang] && translations[state.lang][k]) || translations.en[k] || k;}
  function today(){return new Date().toISOString().slice(0,10);}
  function norm(v){return safe(v).toLowerCase().replace(/guardian['’]?s/g,'guardian').replace(/parent['’]?s/g,'parent').replace(/student['’]?s/g,'student').replace(/[^a-z0-9]/g,'');}
  function parseAmount(v){const s=safe(v).replace(/₹|,/g,'').replace(/[^0-9.-]/g,''); const n=Number(s); return Number.isFinite(n)?n:0;}
  function money(v){return new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(v)||0);}
  function phoneDigits(v){const s=safe(v).replace(/\D/g,''); return s.length>10 ? s.slice(-10) : s;}
  function waPhone(v){const p=phoneDigits(v); return p.length===10 ? '91'+p : p;}
  function getHeader(obj,names){const keys=Object.keys(obj||{}); for(const n of names){const k=keys.find(x=>norm(x)===norm(n)); if(k) return obj[k];} for(const n of names){const nk=norm(n); const k=keys.find(x=>norm(x).includes(nk)||nk.includes(norm(x))); if(k) return obj[k];} return '';}
  function classes(){return [...new Set(state.students.map(s=>s.className).filter(Boolean))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));}

  function normalizeStudent(raw, index=0){
    const h = names => getHeader(raw,names);
    const adNo = safe(h(['AD NO','ADMISSION NO','ADM NO','ADMISSION NUMBER'])).trim() || `ROW-${index+1}`;
    const name = safe(h(['STUDENTS NAME','STUDENT NAME','NAME','CHILD NAME'])).trim() || 'Student';
    const className = safe(h(['CLASS','GRADE','STANDARD','SECTION'])).trim() || 'Unassigned';
    const fatherName = safe(h(['FATHER NAME',"FATHER'S NAME"])).trim();
    const motherName = safe(h(['MOTHER NAME',"MOTHER'S NAME"])).trim();
    const guardianName = safe(h(['GUARDIAN NAME',"GUARDIAN'S NAME",'GUARDIANS NAME','PARENT NAME',"PARENT'S NAME"])).trim() || fatherName || motherName || 'Guardian';
    const guardianPhoneRaw = h(['GUARDIAN PHONE',"GUARDIAN'S PHONE",'GUARDIANS PHONE','PARENT PHONE',"PARENT'S PHONE",'PHONE','MOBILE']);
    const fatherPhoneRaw = h(['FATHER PHONE',"FATHER'S PHONE",'FATHER MOBILE',"FATHER'S MOBILE"]);
    const motherPhoneRaw = h(['MOTHER PHONE',"MOTHER'S PHONE",'MOTHER MOBILE',"MOTHER'S MOBILE"]);
    const phones = [guardianPhoneRaw, fatherPhoneRaw, motherPhoneRaw].map(phoneDigits).filter(p=>p && p.length>=8);
    const parentPhones = [...new Set(phones)];
    const guardianPhone = parentPhones[0] || '';
    return {id:`ST-${adNo}-${index}`, adNo, name, className, guardianName, guardianPhone, fatherName, motherName, parentPhones, raw};
  }
  function defaultState(){
    const students = sampleRows.map(normalizeStudent);
    return {
      lang:'en', screen:'public', loginRole:'parent', user:null, sidebar:false, view:'dashboard', headers:Object.keys(sampleRows[0]), students,
      source:{type:'Sample', link:'', lastSync:'Not synced', payableColumn:'TOTAL TO PAY NOW'}, drive:{webAppUrl:'', secret:'', rootFolderId:'', admissionsFolderId:'', studentDocsFolderId:'', studentMomentsFolderId:'', receiptsFolderId:'', websiteImagesFolderId:'', expenseBillsFolderId:'', staffDocsFolderId:'', lastTest:'Not tested'}, website:{...defaultWebsite},
      staff:[
        {id:'U1', name:'School Admin', username:'admin', password:'admin123', role:'admin', classes:[], duties:['Full Access'], active:true},
        {id:'U2', name:'Principal', username:'principal', password:'principal123', role:'principal', classes:[], duties:['Academic Monitoring','Teacher Activity'], active:true},
        {id:'U3', name:'Office Staff', username:'office', password:'office123', role:'office', classes:[], duties:['Fee Collection','WhatsApp Follow-up','Finance Entry'], active:true},
        {id:'U4', name:'Grade 9 Class Incharge', username:'teacher9', password:'teacher123', role:'teacher', classes:['Grade 9'], duties:['Attendance','Marks Entry','Student Moments'], active:true}
      ],
      payments:[{id:'P1', adNo:'2825260110', amount:4000, date:'2026-06-01', mode:'UPI', receipt:'FAIS-R-0001'}],
      finance:[
        {id:'F1', type:'income', date:'2026-06-01', particular:'Fee collection', category:'School Fee', amount:4000, mode:'UPI', enteredBy:'System', status:'Approved'},
        {id:'F2', type:'expense', date:'2026-06-02', particular:'Stationery purchase', category:'Stationery', amount:2500, mode:'Cash', enteredBy:'Office Staff', status:'Approved'},
        {id:'F3', type:'income', date:'2026-06-07', particular:'Fee payment 2825260101', category:'School Fee', amount:2000, mode:'Cash', enteredBy:'Office Staff', status:'Approved'}
      ],
      exams:[{id:'E1', name:'Mid Term', academicYear:'2026-27', status:'Open', startDate:'2026-06-01', deadline:'2026-06-30', publishDate:'2026-07-05', classes:['Grade 9','Grade 8','Grade 7'], subjects:['English','Maths','Science']}],
      marks:[{id:'MK1', examId:'E1', adNo:'2825260004', subject:'English', marks:78, max:100, remarks:'Good progress'}],
      complaints:[], attendance:{}, selectedStudentId:null, studentGrade:'All',
      admissions:[
        {id:'A1', status:'Pending Verification', createdAt:'2026-06-05', linkedAdNo:'', fields:{fullName:'Sample New Admission', dob:'2018-04-12', gender:'Female', classForAdmission:'Grade 2', fatherName:'Sample Father', fatherMobile:'9000000000', motherName:'Sample Mother', motherMobile:'9000000001', address:'Nuh, Mewat', admissionNo:'', admissionDate:'', remarks:'Sample pending admission'}, documents:[
          {key:'birthCertificate', label:'Birth Certificate', fileName:'', status:'Pending'},
          {key:'studentAadhaar', label:'Student Aadhaar Card', fileName:'', status:'Pending'},
          {key:'parentsAadhaar', label:'Parents Aadhaar Card', fileName:'', status:'Pending'},
          {key:'familyId', label:'Family ID', fileName:'', status:'Pending'},
          {key:'transferCertificate', label:'Transfer / School Leaving Certificate', fileName:'', status:'Pending'},
          {key:'passportPhoto', label:'Passport Size Photo', fileName:'', status:'Pending'},
          {key:'previousReport', label:'Previous Year Progress Report', fileName:'', status:'Pending'}
        ]}
      ],
      moments:[
        {id:'M1', title:'English Speech Competition', date:'2026-06-03', type:'Achievement', className:'Grade 6', studentIds:[students[2].id], description:'Ayaan Khan secured first position in the English speech competition.', visibility:'parent', status:'parent-published', images:['assets/achievement.svg'], uploadedBy:'Grade 6 Class Incharge'},
        {id:'M2', title:'Classroom Activity', date:'2026-06-02', type:'Activity', className:'Grade 9', studentIds:[students[0].id, students[1].id], description:'Students participated in a collaborative classroom activity.', visibility:'parent', status:'parent-published', images:['assets/classroom.svg'], uploadedBy:'Grade 9 Class Incharge'},
        {id:'M3', title:'Annual Day Highlights', date:'2026-06-01', type:'Event', className:'All Classes', studentIds:[], description:'A selection of event photos awaiting approval for public gallery.', visibility:'public', status:'pending-public', images:['assets/gallery.svg'], uploadedBy:'Admin'}
      ]
    };
  }

  function load(){
    try{
      const saved = JSON.parse(localStorage.getItem(APP_KEY));
      if(saved){
        const d=defaultState();
        return {
          ...d,
          ...saved,
          user:null,
          screen:'public',
          website:{...d.website,...(saved.website||{})},
          source:{...d.source,...(saved.source||{})},
          drive:{...d.drive,...(saved.drive||{})},
          students:Array.isArray(saved.students)&&saved.students.length ? saved.students : d.students,
          headers:Array.isArray(saved.headers)&&saved.headers.length ? saved.headers : d.headers,
          finance:Array.isArray(saved.finance)&&saved.finance.length ? saved.finance : d.finance,
          staff:Array.isArray(saved.staff)&&saved.staff.length ? saved.staff : d.staff,
          exams:Array.isArray(saved.exams)&&saved.exams.length ? saved.exams : d.exams
        };
      }
    }catch(_){ }
    return defaultState();
  }
  function persist(){
    const compactStudents = (state.students||[]).map(s=>({id:s.id, adNo:s.adNo, name:s.name, className:s.className, guardianName:s.guardianName, guardianPhone:s.guardianPhone, fatherName:s.fatherName, motherName:s.motherName, parentPhones:s.parentPhones||[s.guardianPhone].filter(Boolean), raw:s.raw||{}}));
    const copy = {...state, screen:'public', user:null, sidebar:false, students:compactStudents, headers:state.headers||[]};
    try{localStorage.setItem(APP_KEY, JSON.stringify(copy));}catch(_){/* keep session data only if browser storage is full */}
  }
  function toast(msg){toastEl.textContent=msg; toastEl.classList.add('show'); clearTimeout(toastEl.timer); toastEl.timer=setTimeout(()=>toastEl.classList.remove('show'),2600);}
  function detectRouteRole(){
    const allowed=['parent','teacher','principal','admin','office'];
    const params=new URLSearchParams(location.search||'');
    const query=safe(params.get('portal')||params.get('role')).toLowerCase();
    if(allowed.includes(query)) return query;
    const path=safe(location.pathname).toLowerCase();
    const hash=safe(location.hash).toLowerCase().replace(/^#\/?/,'');
    return allowed.find(r=>path.endsWith('/'+r)||path.endsWith('/'+r+'.html')||hash===r||hash==='/'+r) || '';
  }

  // Runtime state must be initialized before the first render.
  // Version 29 missed this line, which caused the loading screen to remain visible.
  let state = load();
  const routeRole = detectRouteRole();
  if(routeRole){
    state.screen = 'login';
    state.loginRole = routeRole;
    state.view = 'dashboard';
    state.sidebar = false;
    state.user = null;
  }

  function render(){persist(); if(state.screen==='public') renderPublic(); else if(state.screen==='login') renderLogin(); else renderPortal();}

  function renderPublic(){
    const w=state.website;
    const publicNav=[['home',tr('home')],['about',tr('about')],['academics',tr('academics')],['life',tr('life')],['admissions',tr('admissions')],['contact',tr('contact')]];
    const directorMedia = w.directorPhoto ? `<img class="message-photo" src="${esc(w.directorPhoto)}" alt="${esc(w.directorName||'Director')}">` : `<div class="avatar">D</div>`;
    const principalMedia = w.principalPhoto ? `<img class="message-photo" src="${esc(w.principalPhoto)}" alt="${esc(w.principalName||'Principal')}">` : `<div class="avatar">P</div>`;
    const eventCards = (w.publicEvents||[]).map(e=>`<article class="zc-event-card reveal-card"><div class="zc-event-img"><img src="${esc(e.image||w.galleryImage)}" alt="${esc(e.title)}"></div><div class="zc-event-body"><span class="badge blue">${esc(e.date)}</span><h3>${esc(e.title)}</h3><p>${esc(e.description)}</p></div></article>`).join('');
    app.innerHTML=`
      <header class="public-header zc-header">
        <div class="container public-nav-shell">
          <div class="public-nav zc-glass-nav public-nav-minimal">
            <a class="public-brand" href="#home" data-public="home" aria-label="Falcon Alif International School home"><img src="assets/logo-public.png" class="public-brand-logo" alt="Falcon logo"></a>
            <nav class="public-links" aria-label="Public navigation">${publicNav.map(([k,l])=>`<a href="#${k}" data-public="${k}">${l}</a>`).join('')}</nav>
            <div class="public-actions"><button class="btn ghost small lang-btn" data-action="lang">${tr('language')}</button><a class="btn ghost small social-icon-btn nav-social instagram" href="${SCHOOL_INSTAGRAM}" target="_blank" rel="noopener" aria-label="Instagram">${icons.instagram}</a><a class="btn ghost small social-icon-btn nav-social whatsapp" href="${SCHOOL_WHATSAPP}" target="_blank" rel="noopener" aria-label="WhatsApp">${icons.whatsapp}</a><button class="btn ghost mobile-menu-btn" data-action="public-menu" aria-label="Open menu">${icons.menu}</button></div>
          </div>
          <div class="public-mobile-panel hidden" id="publicMobileMenu"><nav>${publicNav.map(([k,l])=>`<a href="#${k}" data-public="${k}">${l}</a>`).join('')}</nav><div class="public-mobile-social"><a href="${SCHOOL_INSTAGRAM}" target="_blank" rel="noopener">${icons.instagram}<span>Instagram</span></a><a href="${SCHOOL_WHATSAPP}" target="_blank" rel="noopener">${icons.whatsapp}<span>WhatsApp</span></a></div></div>
        </div>
      </header>
      <div class="floating-contact" aria-label="Quick contact links"><a class="float-btn instagram" href="${SCHOOL_INSTAGRAM}" target="_blank" rel="noopener">${icons.instagram}<span>Instagram</span></a><a class="float-btn whatsapp" href="${SCHOOL_WHATSAPP}" target="_blank" rel="noopener">${icons.whatsapp}<span>WhatsApp</span></a></div>
      <main class="zc-public">
        <section id="home" class="zc-hero"><div class="zc-hero-bg"></div><div class="container zc-hero-grid"><div class="zc-hero-copy reveal-card"><div class="eyebrow">Falcon Alif International School</div><h1>${esc(w.heroTitle)}</h1><p>${esc(w.heroText)}</p><div class="row wrap"><a class="btn primary zc-main-cta" href="#admissions">Admissions Enquiry</a><a class="btn" href="#about">Explore School</a></div><div class="zc-mini-stats"><div><b>400+</b><span>Students</span></div><div><b>English / Hindi</b><span>Parent Support</span></div><div><b>Student Growth</b><span>Achievements & Values</span></div></div></div><div class="zc-hero-media reveal-card"><img src="${esc(w.heroImage)}" alt="School campus and students"><div class="zc-admission-strip"><span>Admissions 2026–27</span><b>Enquiry Open</b></div></div></div></section>
        <section id="about" class="section zc-about"><div class="container"><div class="zc-about-grid"><div class="zc-photo-stack reveal-card"><img src="${esc(w.galleryImage)}" alt="Campus life"><img src="${esc(w.classroomImage)}" alt="Classroom learning"></div><div class="section-title left reveal-card"><span class="zc-label">About the School</span><h2>${esc(w.aboutTitle)}</h2><p>${esc(w.aboutText)}</p><div class="zc-value-list"><div>${icons.check}<span>${esc(w.mission)}</span></div><div>${icons.check}<span>${esc(w.vision)}</span></div><div>${icons.check}<span>Class incharge-led student updates</span></div></div></div></div><div class="about-message-grid"><div class="message-card card reveal-card">${directorMedia}<div><h3>${esc(w.directorName||'Director')}’s Message</h3><p>${esc(w.directorMessage)}</p></div></div><div class="message-card card reveal-card">${principalMedia}<div><h3>${esc(w.principalName||'Principal')}’s Message</h3><p>${esc(w.principalMessage)}</p></div></div></div></div></section>
        <section class="section tight zc-why"><div class="container"><div class="section-title"><span class="zc-label">Why Falcon</span><h2>Simple, disciplined and student-centred.</h2><p>Designed for academic monitoring, parent communication, fee follow-up and school identity.</p></div><div class="grid four zc-feature-grid"><div class="feature-card card reveal-card"><div class="feature-icon">${icons.academic}</div><h3>Academic Focus</h3><p>Attendance, marks, teacher remarks and progress follow-up in one place.</p></div><div class="feature-card card reveal-card"><div class="feature-icon">${icons.users}</div><h3>Parent Partnership</h3><p>Clear communication helps parents stay connected with school progress and activities.</p></div><div class="feature-card card reveal-card"><div class="feature-icon">${icons.whatsapp}</div><h3>WhatsApp First</h3><p>Admission enquiries and parent communication remain easy through WhatsApp.</p></div><div class="feature-card card reveal-card"><div class="feature-icon">${icons.media}</div><h3>Child Moments</h3><p>Class incharges can share achievements privately with parents.</p></div></div></div></section>
        <section id="academics" class="section zc-academics"><div class="container"><div class="grid two zc-split"><div class="section-title left reveal-card"><span class="zc-label">Academics</span><h2>Academic monitoring for principal, teachers and parents.</h2><p>Teachers can update attendance, marks, progress remarks and student moments for assigned classes. Principal monitors academic progress across the school.</p><div class="row wrap"><span class="badge blue">Attendance</span><span class="badge blue">Marks</span><span class="badge blue">Progress</span><span class="badge blue">Teacher Remarks</span></div></div><div class="zc-info-card reveal-card"><img src="${esc(w.classroomImage)}" alt="Classroom"><div><h3>Class Incharge Model</h3><p>Each class has one accountable teacher for class updates, student moments and parent communication.</p></div></div></div></div></section>
        <section id="life" class="section zc-events"><div class="container"><div class="section-title"><span class="zc-label">Life at Falcon</span><h2>Events, gallery and student achievements.</h2><p>Public gallery items are approved by admin. Student-specific photos remain private inside the parent portal.</p></div><div class="zc-events-grid">${eventCards}</div></div></section>
        <section id="admissions" class="section zc-admissions"><div class="container"><div class="zc-admission-card reveal-card"><div><span class="zc-label">Admissions</span><h2>Admissions & Enquiry</h2><p>${esc(w.admissionsNotice)}</p></div><div class="row wrap"><a class="btn primary" href="${SCHOOL_WHATSAPP}" target="_blank" rel="noopener">${icons.whatsapp} WhatsApp Enquiry</a><a class="btn" href="#contact">Contact School</a></div></div></div></section>
        <section id="contact" class="section tight zc-contact"><div class="container"><div class="section-title"><span class="zc-label">Contact & Social</span><h2>Reach Falcon quickly.</h2><p>Parents and admission enquiries can contact the school through WhatsApp or follow our latest activities on Instagram.</p></div><div class="grid three zc-contact-grid"><div class="card pad reveal-card contact-social-card"><div class="feature-icon">${icons.website}</div><h3>School Office</h3><p class="muted">${esc(w.address)}</p><p class="muted">${esc(w.email)}${w.phone?' • '+esc(w.phone):''}</p></div><div class="card pad reveal-card contact-social-card"><div class="feature-icon whatsapp-icon">${icons.whatsapp}</div><h3>WhatsApp Assistance</h3><p class="muted">For admissions, fee/payment help and general school assistance.</p><a class="btn primary" href="${SCHOOL_WHATSAPP}" target="_blank" rel="noopener">${icons.whatsapp} Message on WhatsApp</a></div><div class="card pad reveal-card contact-social-card"><div class="feature-icon instagram-icon">${icons.instagram}</div><h3>Instagram Updates</h3><p class="muted">Follow school events, achievements and campus updates.</p><a class="btn" href="${SCHOOL_INSTAGRAM}" target="_blank" rel="noopener">${icons.instagram} Follow on Instagram</a></div></div></div></section>
      </main>
      <footer class="footer zc-footer"><div class="container"><div class="footer-grid"><div><div class="footer-brand"><img src="assets/logo-public.png" class="footer-logo" alt="Falcon logo"><span><b>Falcon Alif International School</b><br><span class="muted">${esc(w.address)}</span></span></div><p class="footer-note">Official public website of Falcon Alif International School.</p></div><div><b>School</b><a href="#about">About</a><a href="#academics">Academics</a><a href="#life">Life at Falcon</a></div><div><b>Admissions</b><a href="#admissions">Admissions Enquiry</a><a href="#contact">Contact</a><a href="${SCHOOL_WHATSAPP}" target="_blank" rel="noopener">WhatsApp</a></div><div><b>Connect</b><a href="${SCHOOL_WHATSAPP}" target="_blank" rel="noopener">${icons.whatsapp} WhatsApp</a><a href="${SCHOOL_INSTAGRAM}" target="_blank" rel="noopener">${icons.instagram} Instagram</a><a href="#" data-action="lang">${tr('language')}</a></div></div><div class="footer-bottom">© ${new Date().getFullYear()} Falcon Alif International School. All rights reserved.</div></div></footer>`;
  }

  function renderLogin(){
    const meta={
      parent:{title:'Parent Portal', subtitle:'Child progress, fee details, receipts and communication', icon:'users', note:'Login with registered guardian phone number.', help:'Username: registered guardian phone number. First password: same phone number.'},
      teacher:{title:'Teacher / Class Incharge Portal', subtitle:'Attendance, marks, progress remarks and student moments', icon:'academic', note:'Login with your assigned teacher credentials.', help:'Credentials are issued by the school office.'},
      office:{title:'Office Staff Portal', subtitle:'Fee collection, WhatsApp follow-up, receipts and records', icon:'rupee', note:'Login with your assigned office credentials.', help:'Use this portal for fee collection and daily office work.'},
      principal:{title:'Principal Portal', subtitle:'Academic monitoring, attendance overview and staff coordination', icon:'staff', note:'Login with principal credentials.', help:'Academic-first monitoring dashboard.'},
      admin:{title:'Admin Portal', subtitle:'Full management access for fees, finance, staff, website and reports', icon:'settings', note:'Login with admin credentials.', help:'Full school management access.'}
    };
    const m=meta[state.loginRole] || meta.parent;
    app.innerHTML=`<div class="login-wrap"><div class="login-card single-role-login"><aside class="login-side"><div><div class="portal-brand login-brand"><div class="portal-logo-box"><img src="assets/logo-mark.png" class="portal-logo-mark" alt="Falcon logo"></div><div class="portal-brand-copy"><b>Falcon Portal</b><span>Private access</span></div></div><div class="direct-role-card">${icons[m.icon]}<span><b>${m.title}</b><br><small>${m.subtitle}</small></span></div></div><button class="btn" data-action="back-public">Back to Website</button></aside><main class="login-main"><h1>${m.title}</h1><p>${m.note}</p><form id="loginForm"><div class="field"><label>Username</label><input class="input" name="username" autocomplete="username" required placeholder="Enter username"></div><div class="field"><label>Password</label><input class="input" name="password" type="password" autocomplete="current-password" required placeholder="Enter password"></div><button class="btn primary full" type="submit">Continue</button></form><div class="credentials"><b>Secure access</b><br>${m.help}</div></main></div></div>`;
  }

  function login(fd){
    const username=safe(fd.get('username')).trim(); const password=safe(fd.get('password')).trim(); const role=state.loginRole;
    if(role==='parent'){
      const phone=phoneDigits(username); const children=state.students.filter(s=>(s.parentPhones||[s.guardianPhone]).includes(phone));
      const savedPw = localStorage.getItem(`falcon_parent_pw_${phone}`) || phone;
      if(children.length && password===savedPw){state.user={role:'parent',name:children[0].guardianName,phone,classes:[]}; state.screen='portal'; state.view='dashboard'; toast('Parent login successful'); render(); return;}
    } else {
      const user=state.staff.find(u=>u.username===username && u.password===password && u.role===role && u.active);
      if(user){state.user={role:user.role,name:user.name,username:user.username,classes:user.classes||[],id:user.id}; state.screen='portal'; state.view='dashboard'; toast(`${user.name} logged in`); render(); return;}
    }
    toast('Invalid login details');
  }

  function roleTitle(r){return {admin:'Admin',office:'Office Staff',principal:'Principal',teacher:'Class Incharge',parent:'Parent'}[r]||r;}
  function navForRole(){
    const r=state.user.role;
    if(r==='admin') return [['dashboard',tr('dashboard'),icons.home],['admissions','Admissions',icons.plus],['fees',tr('fees'),icons.rupee],['whatsapp',tr('whatsapp'),icons.whatsapp],['finance',tr('finance'),icons.finance],['staff',tr('staffDuties'),icons.staff],['exams',tr('exams'),icons.marks],['students',tr('students'),icons.users],['website',tr('website'),icons.website],['reports',tr('reports'),icons.receipt],['settings',tr('settings'),icons.settings]];
    if(r==='office') return [['dashboard',tr('dashboard'),icons.home],['admissions','Admissions',icons.plus],['fees',tr('fees'),icons.rupee],['whatsapp',tr('whatsapp'),icons.whatsapp],['finance',tr('finance'),icons.finance],['students',tr('students'),icons.users],['reports',tr('reports'),icons.receipt],['settings',tr('settings'),icons.settings]];
    if(r==='principal') return [['dashboard',tr('dashboard'),icons.home],['academics',tr('academicMonitoring'),icons.academic],['attendance',tr('attendanceOverview'),icons.attendance],['exams',tr('exams'),icons.marks],['admissions','Admission Review',icons.plus],['staff','Teacher Activity',icons.staff],['moments',tr('moments'),icons.media],['complaints',tr('complaints'),icons.complaint],['reports',tr('reports'),icons.receipt],['settings',tr('settings'),icons.settings]];
    if(r==='teacher') return [['dashboard',tr('dashboard'),icons.home],['attendance',tr('attendance'),icons.attendance],['exams',tr('exams'),icons.marks],['moments',tr('moments'),icons.media],['students',tr('students'),icons.users],['settings',tr('settings'),icons.settings]];
    return [['dashboard',tr('dashboard'),icons.home],['fees',tr('fees'),icons.rupee],['receipts',tr('receipts'),icons.receipt],['academics',tr('academicMonitoring'),icons.academic],['moments',tr('moments'),icons.media],['complaints',tr('complaints'),icons.complaint],['settings',tr('settings'),icons.settings]];
  }
  function pageTitle(){const n=navForRole().find(x=>x[0]===state.view); return n?n[1]:'Dashboard';}

  function renderPortal(){
    if(!state.user){state.screen='login'; render(); return;}
    const nav=navForRole(); if(!nav.some(n=>n[0]===state.view)) state.view='dashboard';
    app.innerHTML=`<div class="portal-page"><div class="app-shell"><aside class="sidebar ${state.sidebar?'open':''}" id="sidebar"><div class="side-brand"><div class="portal-brand"><div class="portal-logo-box"><img src="assets/logo-mark.png" class="portal-logo-mark" alt="Falcon logo"></div><div class="portal-brand-copy"><b>Falcon Portal</b><span>${roleTitle(state.user.role)}</span></div></div></div><nav class="side-nav">${nav.map(n=>`<button class="nav-item ${state.view===n[0]?'active':''}" data-view="${n[0]}">${n[2]}<span>${n[1]}</span></button>`).join('')}</nav><div class="side-foot"><button class="btn ghost full" data-action="public">Public Website</button><button class="btn full" data-action="logout">${tr('logout')}</button></div></aside><main class="portal-main"><header class="topbar"><div class="row"><button class="btn ghost mobile-side-toggle" data-action="side">${icons.menu}</button><div class="topbar-title"><h1>${pageTitle()}</h1><p>${roleTitle(state.user.role)} Portal</p></div></div><div class="row"><button class="btn ghost small" data-action="lang">${tr('language')}</button><button class="btn small" data-action="logout">${tr('logout')}</button></div></header><div class="portal-content">${renderView()}</div></main></div></div>`;
  }

  function renderView(){
    const v=state.view, r=state.user.role;
    if(v==='dashboard') return renderDashboard();
    if(v==='admissions') return (r==='admin'||r==='office'||r==='principal') ? renderAdmissions() : accessDenied();
    if(v==='fees') return (r==='admin'||r==='office'||r==='parent') ? renderFees() : accessDenied();
    if(v==='whatsapp') return (r==='admin'||r==='office') ? renderWhatsApp() : accessDenied();
    if(v==='finance') return (r==='admin'||r==='office') ? renderFinance() : accessDenied();
    if(v==='staff') return (r==='admin'||r==='principal') ? renderStaff() : accessDenied();
    if(v==='exams') return renderExams();
    if(v==='academics') return renderAcademics();
    if(v==='attendance') return renderAttendance();
    if(v==='students') return renderStudents();
    if(v==='moments') return renderMoments();
    if(v==='website') return r==='admin' ? renderWebsiteManager() : accessDenied();
    if(v==='reports') return renderReports();
    if(v==='receipts') return renderReceipts();
    if(v==='complaints') return renderComplaints();
    if(v==='settings') return renderSettings();
    return accessDenied();
  }
  function accessDenied(){return `<div class="empty">${icons.lock}<h3>Access restricted</h3><p>This section is not available for your role.</p></div>`;}
  function currentStudents(){if(!state.user) return []; if(state.user.role==='parent') return state.students.filter(s=>(s.parentPhones||[s.guardianPhone]).includes(state.user.phone)); if(state.user.role==='teacher') return state.students.filter(s=>state.user.classes.includes(s.className)); return state.students;}

  function feeBreakup(student){
    const raw=student.raw||{}; const chosen=state.source.payableColumn || detectPayableColumn();
    const totals=['TOTAL TO PAY NOW','AMOUNT TO PAY NOW','PAY NOW','CURRENT DUE','CURRENT PAYABLE','TOTAL DUE NOW','TOTAL PAYABLE','DUE AMOUNT'];
    if(chosen && totals.some(x=>norm(x)===norm(chosen))){const value=parseAmount(raw[chosen]); if(value>0) return {amount:value, items:[{label:chosen,amount:value}], source:chosen};}
    const formula=['1ST INSTALLMENT REMAINING','FIRST INSTALLMENT REMAINING','ADMISSION REMAINING','ANNUAL FEE REMAINING','BOOKS REMAINING','UNIFORM REMAINING','TRANSPORT REMAINING','HOSTEL REMAINING'];
    const items=[]; for(const f of formula){const key=Object.keys(raw).find(k=>norm(k)===norm(f)); if(key){const a=parseAmount(raw[key]); if(a>0) items.push({label:key,amount:a});}}
    if(items.length) return {amount:items.reduce((s,x)=>s+x.amount,0),items,source:'Current collection'};
    if(chosen){const value=parseAmount(raw[chosen]); if(value>0) return {amount:value, items:[{label:chosen, amount:value}], source:chosen};}
    const remain=parseAmount(getHeader(raw,['SCHOOL REMAINING','TOTAL REMAINING','BALANCE']));
    return remain>0 ? {amount:remain, items:[{label:'Remaining',amount:remain}], source:'Remaining'} : {amount:0, items:[], source:'No current due'};
  }
  function detectPayableColumn(){const prefs=['TOTAL TO PAY NOW','AMOUNT TO PAY NOW','PAY NOW','CURRENT DUE','CURRENT PAYABLE','TOTAL DUE NOW','TOTAL PAYABLE','DUE AMOUNT']; for(const p of prefs){const h=(state.headers||[]).find(x=>norm(x)===norm(p)); if(h) return h;} return state.source.payableColumn || '';}
  function paid(student){return state.payments.filter(p=>String(p.adNo)===String(student.adNo)).reduce((s,p)=>s+parseAmount(p.amount),0);}
  function due(student){return Math.max(0, feeBreakup(student).amount - paid(student));}
  function totalDue(students=state.students){return students.reduce((s,x)=>s+due(x),0);}
  function totalPaid(){return state.payments.reduce((s,p)=>s+parseAmount(p.amount),0);}
  function status(amount){if(amount<=0) return {label:'Cleared',cls:'green'}; if(amount<3000) return {label:'Follow-up',cls:'orange'}; return {label:'Pending',cls:'red'};}
  function guardianGroups(students=state.students){const m=new Map(); students.forEach(s=>{const key=s.guardianPhone || (s.parentPhones&&s.parentPhones[0]) || `no-${s.id}`; if(!m.has(key)) m.set(key,{phone:key,guardianName:s.guardianName,children:[],due:0,total:0,paid:0}); const g=m.get(key); g.children.push(s); g.due+=due(s); g.total+=feeBreakup(s).amount; g.paid+=paid(s);}); return [...m.values()];}
  function paymentAllocationOptions(group){
    if(!group) return '<option value="">Search/select guardian first</option>';
    const childOptions=group.children.map(s=>`<option value="${esc(s.adNo)}">${esc(s.name)} — ${esc(s.className)} — Due ${money(due(s))}</option>`).join('');
    const auto=group.children.length>1 ? `<option value="__guardian__">Auto split received amount across ${group.children.length} children</option>` : '';
    return auto + childOptions;
  }
  function paymentGuardianPreview(group){
    if(!group) return '<div class="notice soft"><b>Guardian search</b><br><span class="muted">Search by guardian phone number, guardian name, student name or admission number.</span></div>';
    return `<div class="notice soft"><b>${esc(group.guardianName||'Guardian')}</b><br><span class="muted">${esc(group.phone||'No phone')} • ${group.children.length} child${group.children.length>1?'ren':''} • Due ${money(group.due)}</span><div class="fine">${group.children.map(c=>`${esc(c.name)} (${esc(c.className)}): ${money(due(c))}`).join('<br>')}</div></div>`;
  }
  function paymentGuardianSearchResults(query){
    const q=norm(query||'');
    if(!q) return [];
    return guardianGroups().filter(g=>{
      const text=[g.phone,g.guardianName,...g.children.flatMap(c=>[c.name,c.className,c.adNo,c.fatherName,c.motherName])].join(' ');
      return norm(text).includes(q);
    }).sort((a,b)=>b.due-a.due).slice(0,8);
  }
  function updatePaymentGuardianResults(query){
    const box=app.querySelector('#paymentGuardianResults'); if(!box) return;
    const rows=paymentGuardianSearchResults(query);
    if(!query){box.innerHTML=''; return;}
    if(!rows.length){box.innerHTML='<div class="payment-search-empty">No matching guardian/student found.</div>'; return;}
    box.innerHTML=rows.map(g=>`<button type="button" class="payment-search-item" data-action="select-payment-guardian" data-phone="${esc(g.phone)}"><span><b>${esc(g.guardianName||'Guardian')}</b><small>${esc(g.phone||'No phone')} • ${g.children.map(c=>esc(c.name)).join(', ')}</small></span><strong>${money(g.due)}</strong></button>`).join('');
  }
  function selectPaymentGuardian(phone){
    const group=guardianGroups().find(g=>String(g.phone)===String(phone));
    if(!group){toast('Guardian not found'); return;}
    const hidden=app.querySelector('#paymentGuardianPhone'); if(hidden) hidden.value=group.phone||'';
    const search=app.querySelector('#paymentGuardianSearch'); if(search) search.value=`${group.phone||''} — ${group.guardianName||''}`;
    const select=app.querySelector('#paymentStudentSelect'); if(select) select.innerHTML=paymentAllocationOptions(group);
    const preview=app.querySelector('#paymentGuardianPreview'); if(preview) preview.innerHTML=paymentGuardianPreview(group);
    const results=app.querySelector('#paymentGuardianResults'); if(results) results.innerHTML='';
    toast('Guardian selected');
  }
  function savePaymentFromForm(fd){
    const amount=parseAmount(fd.get('amount'));
    if(amount<=0){toast('Enter a valid payment amount'); return;}
    const mode=safe(fd.get('mode'))||'Cash';
    const date=safe(fd.get('date'))||today();
    const allocation=safe(fd.get('adNo'));
    const guardianPhone=safe(fd.get('guardianPhone'));
    const receipt='FAIS-R-'+String(state.payments.length+1).padStart(4,'0');
    if(allocation==='__guardian__'){
      const group=guardianGroups().find(g=>String(g.phone)===String(guardianPhone));
      if(!group){toast('Select guardian before saving payment'); return;}
      let remaining=amount; let saved=0;
      group.children.filter(c=>due(c)>0).forEach((child)=>{
        if(remaining<=0) return;
        const part=Math.min(remaining,due(child));
        if(part>0){state.payments.unshift({id:'P'+Date.now()+'-'+child.adNo,adNo:child.adNo,amount:part,date,mode,receipt}); remaining-=part; saved+=part;}
      });
      if(remaining>0 && group.children[0]){state.payments.unshift({id:'P'+Date.now()+'-extra',adNo:group.children[0].adNo,amount:remaining,date,mode,receipt}); saved+=remaining;}
      state.finance.unshift({id:'F'+Date.now(),type:'income',date,particular:`Fee payment ${group.guardianName||guardianPhone} (${group.children.length} child${group.children.length>1?'ren':''})`,category:'School Fee',amount:saved,mode,enteredBy:state.user?.name||'Office Staff',status:'Approved'});
      toast('Payment saved and split across guardian account'); render(); return;
    }
    const adNo=allocation;
    if(!adNo){toast('Select a student or guardian allocation'); return;}
    state.payments.unshift({id:'P'+Date.now(),adNo,amount,date,mode,receipt});
    state.finance.unshift({id:'F'+Date.now(),type:'income',date,particular:'Fee payment '+adNo,category:'School Fee',amount,mode,enteredBy:state.user?.name||'Office Staff',status:'Approved'});
    toast('Payment saved and receipt generated'); render();
  }


  function receiptFileName(receiptNo){return safe(receiptNo||'receipt').replace(/[^A-Za-z0-9_-]+/g,'_') + '.html';}
  function receiptStudentLine(payment){
    const s=state.students.find(x=>String(x.adNo)===String(payment.adNo)) || {};
    return {payment, student:s, name:s.name||payment.adNo||'Student', adNo:s.adNo||payment.adNo||'', className:s.className||'', guardianName:s.guardianName||'', guardianPhone:s.guardianPhone||''};
  }
  function receiptGroupForPayment(id){
    const p=state.payments.find(x=>String(x.id)===String(id));
    if(!p) return [];
    const group=state.payments.filter(x=>String(x.receipt)===String(p.receipt));
    if(state.user && state.user.role==='parent'){
      const allowed=new Set(currentStudents().map(s=>String(s.adNo)));
      return group.filter(x=>allowed.has(String(x.adNo)));
    }
    return group;
  }
  function receiptHtml(payments){
    const first=payments[0];
    const rows=payments.map(receiptStudentLine);
    const total=payments.reduce((sum,p)=>sum+parseAmount(p.amount),0);
    const guardianName=rows.find(r=>r.guardianName)?.guardianName || 'Guardian';
    const guardianPhone=rows.find(r=>r.guardianPhone)?.guardianPhone || '';
    const logoUrl=new URL('assets/logo-public.png', location.href).href;
    const qrUrl=new URL('assets/payment-qr.jpeg', location.href).href;
    return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(first.receipt)} - Receipt</title><style>
      *{box-sizing:border-box}body{margin:0;background:#f4f7fb;color:#111827;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}.page{max-width:760px;margin:28px auto;background:#fff;border:1px solid #dbe5f2;border-radius:22px;overflow:hidden;box-shadow:0 20px 60px rgba(15,45,80,.12)}.head{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:26px 30px;border-bottom:1px solid #e6edf6}.head img{height:54px;object-fit:contain}.title{text-align:right}.title h1{margin:0;font-size:24px}.title p{margin:6px 0 0;color:#5c6b82}.body{padding:30px}.meta{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:22px}.box{border:1px solid #e1e9f4;border-radius:14px;padding:14px;background:#f9fbfe}.label{font-size:12px;color:#607089;margin-bottom:4px}.value{font-weight:700}.table{width:100%;border-collapse:collapse;margin:18px 0}.table th{background:#f2f6fb;color:#31425c;text-align:left;font-size:13px;padding:12px}.table td{border-bottom:1px solid #e6edf6;padding:13px}.num{text-align:right}.total{display:flex;justify-content:flex-end;margin-top:16px}.total-card{min-width:260px;border:1px solid #d7e6f7;background:#f7fbff;border-radius:16px;padding:16px}.total-card .amount{font-size:28px;font-weight:800;color:#0b5394}.foot{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-top:34px}.qr{display:flex;align-items:center;gap:12px;color:#5c6b82}.qr img{width:76px;height:76px;border-radius:10px;border:1px solid #e6edf6}.sign{text-align:center;min-width:190px;padding-top:46px;border-top:1px solid #111827;font-weight:700}.actions{max-width:760px;margin:0 auto 24px;display:flex;justify-content:flex-end;gap:10px}.btn{border:0;border-radius:12px;padding:11px 16px;background:#0b5394;color:#fff;font-weight:700;cursor:pointer}.btn.secondary{background:#fff;color:#0b5394;border:1px solid #bfd5ef}@media print{body{background:#fff}.page{box-shadow:none;margin:0 auto;border-radius:0}.actions{display:none}}
    </style></head><body><div class="actions"><button class="btn secondary" onclick="window.print()">Print / Save PDF</button></div><main class="page"><header class="head"><img src="${logoUrl}" alt="Falcon Alif International School"><div class="title"><h1>Fee Receipt</h1><p>Receipt No: <b>${esc(first.receipt)}</b></p></div></header><section class="body"><div class="meta"><div class="box"><div class="label">Received From</div><div class="value">${esc(guardianName)}</div><div>${esc(guardianPhone)}</div></div><div class="box"><div class="label">Date & Mode</div><div class="value">${esc(first.date)}</div><div>${esc(first.mode)}</div></div></div><table class="table"><thead><tr><th>Student</th><th>Admission No.</th><th>Class</th><th class="num">Amount</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.name)}</td><td>${esc(r.adNo)}</td><td>${esc(r.className)}</td><td class="num">${money(r.payment.amount)}</td></tr>`).join('')}</tbody></table><div class="total"><div class="total-card"><div class="label">Total Received</div><div class="amount">${money(total)}</div></div></div><div class="foot"><div class="qr"><img src="${qrUrl}" alt="Payment QR"><div><b>Falcon Alif International School</b><br>Payment confirmation receipt</div></div><div class="sign">Authorised Signature</div></div></section></main></body></html>`;
  }
  function downloadReceipt(id){
    const payments=receiptGroupForPayment(id);
    if(!payments.length){toast('Receipt not found for this account'); return;}
    const html=receiptHtml(payments);
    const blob=new Blob([html],{type:'text/html;charset=utf-8'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;
    a.download=receiptFileName(payments[0].receipt);
    document.body.appendChild(a);
    a.click();
    setTimeout(()=>{URL.revokeObjectURL(url); a.remove();},500);
    toast('Receipt downloaded. Open it to print or save as PDF.');
  }


  function academicYear(){return '2026-27';}
  function dateInRange(date, range){
    const d=new Date(date||today()); const now=new Date(today());
    if(range==='day') return d.toISOString().slice(0,10)===today();
    if(range==='week'){const diff=(now-d)/(1000*60*60*24); return diff>=0 && diff<7;}
    if(range==='month') return d.getFullYear()===now.getFullYear() && d.getMonth()===now.getMonth();
    return true;
  }
  function financeTotal(type, range='all'){return (state.finance||[]).filter(f=>f.type===type && dateInRange(f.date,range)).reduce((s,f)=>s+parseAmount(f.amount),0);}
  function feeCategorySummary(){
    const categories=[['School','SCHOOL'],['Admission','ADMISSION'],['Annual Fee','ANNUAL'],['Uniform','UNIFORM'],['Books','BOOK'],['Transport','TRANSPORT'],['Hostel','HOSTEL']];
    return categories.map(([label,key])=>{
      let total=0, paid=0, remaining=0;
      (state.students||[]).forEach(st=>{const raw=st.raw||{}; Object.keys(raw).forEach(k=>{const nk=norm(k); if(nk.includes(norm(key))){const val=parseAmount(raw[k]); if(!val) return; if(nk.includes('paid')) paid+=val; else if(nk.includes('remaining')||nk.includes('paynow')||nk.includes('due')) remaining+=val; else if(nk.includes('total')||nk.includes('fee')) total+=val;}});});
      if(!total) total=paid+remaining;
      if(!remaining && total) remaining=Math.max(0,total-paid);
      return {label,total,paid,remaining};
    });
  }
  function miniBarChart(rows, keys=['income','expense']){
    const max=Math.max(1,...rows.flatMap(r=>keys.map(k=>parseAmount(r[k]))));
    return `<div class="chart-bars">${rows.map(r=>`<div class="chart-row"><div class="chart-label">${esc(r.label)}</div><div class="chart-stack">${keys.map(k=>`<div class="bar ${k}" style="width:${Math.max(3,parseAmount(r[k])/max*100)}%"><span>${money(r[k])}</span></div>`).join('')}</div></div>`).join('')}</div>`;
  }
  function feeStatusChart(){
    const rows=feeCategorySummary(); const max=Math.max(1,...rows.map(r=>Math.max(r.total,r.paid,r.remaining)));
    return `<div class="fee-category-chart">${rows.map(r=>`<div class="fee-cat-row"><div class="fee-cat-name">${esc(r.label)}</div><div class="fee-bars"><div class="mini paid" style="width:${Math.max(2,r.paid/max*100)}%"></div><div class="mini remaining" style="width:${Math.max(2,r.remaining/max*100)}%"></div></div><div class="fee-cat-values"><span>Paid ${money(r.paid)}</span><span>Remaining ${money(r.remaining)}</span></div></div>`).join('')}</div>`;
  }
  function recentFinance(range='all', type='all'){
    return (state.finance||[]).filter(f=>(type==='all'||f.type===type) && dateInRange(f.date,range)).slice().sort((a,b)=>safe(b.date).localeCompare(safe(a.date)));
  }
  function renderDashboard(){const r=state.user.role; if(r==='principal') return principalDashboard(); if(r==='teacher') return teacherDashboard(); if(r==='parent') return parentDashboard(); return adminDashboard(r);}
  function adminDashboard(role){
    const income=financeTotal('income'), expense=financeTotal('expense');
    const dayIncome=financeTotal('income','day'), dayExpense=financeTotal('expense','day');
    const weekIncome=financeTotal('income','week'), weekExpense=financeTotal('expense','week');
    const monthIncome=financeTotal('income','month'), monthExpense=financeTotal('expense','month');
    const groups=guardianGroups(); const pending=groups.filter(g=>g.due>0);
    const chartRows=[{label:'Today',income:dayIncome,expense:dayExpense},{label:'This Week',income:weekIncome,expense:weekExpense},{label:'This Month',income:monthIncome,expense:monthExpense},{label:'Academic Year',income,expense}];
    return `<div class="section-title portal-section-title"><span class="zc-label">Academic Year ${academicYear()}</span><h2>Admin Operations Dashboard</h2><p>Finance, fee collection and school operations summary.</p></div>
    <div class="grid four"><div class="kpi"><div class="kpi-icon">${icons.finance}</div><p class="label">Total Income</p><p class="value">${money(income)}</p><p class="sub">Academic Year ${academicYear()}</p></div><div class="kpi"><div class="kpi-icon">${icons.rupee}</div><p class="label">Total Expense</p><p class="value">${money(expense)}</p><p class="sub">Approved entries</p></div><div class="kpi"><div class="kpi-icon">${icons.receipt}</div><p class="label">Balance</p><p class="value">${money(income-expense)}</p><p class="sub">Income - Expense</p></div><div class="kpi"><div class="kpi-icon">${icons.users}</div><p class="label">Pending Guardians</p><p class="value">${pending.length}</p><p class="sub">Fee follow-up required</p></div></div>
    <div class="grid two" style="margin-top:18px"><section class="panel"><div class="panel-head"><div><h2>Income vs Expense</h2><p class="muted">Day, weekly, monthly and academic-year view.</p></div></div><div class="panel-body">${miniBarChart(chartRows)}<div class="chart-legend"><span class="legend income"></span> Income <span class="legend expense"></span> Expense</div></div></section><section class="panel"><div class="panel-head"><div><h2>Fee Payment Status</h2><p class="muted">Paid and remaining by fee category.</p></div></div><div class="panel-body">${feeStatusChart()}<div class="chart-legend"><span class="legend paid"></span> Paid <span class="legend remaining"></span> Remaining</div></div></section></div>
    <div class="split" style="margin-top:18px"><section class="panel"><div class="panel-head"><h2>Fee Collection Snapshot</h2><button class="btn small primary" data-view="fees">Open Fee Collection</button></div><div class="panel-body"><div class="grid three"><div class="stat-card"><span>Total Paid</span><b>${money(totalPaid())}</b></div><div class="stat-card"><span>Total Remaining</span><b>${money(totalDue())}</b></div><div class="stat-card"><span>Today Collection</span><b>${money(dayIncome)}</b></div></div>${guardianTable(pending.slice(0,5))}</div></section><aside class="panel"><div class="panel-head"><h2>Quick Actions</h2></div><div class="panel-body grid"><button class="btn" data-view="fees">${icons.rupee} Record Fee Payment</button><button class="btn" data-view="finance">${icons.finance} Finance Ledger</button><button class="btn" data-view="admissions">${icons.plus} New Admission</button><button class="btn" data-view="staff">${icons.staff} Staff Duties</button><button class="btn" data-view="settings">${icons.settings} Data Source & Sync</button></div></aside></div>`;
  }
  function principalDashboard(){const rows=classes().map(c=>({className:c,count:state.students.filter(s=>s.className===c).length,attendance:88+(c.length%9),updates:state.moments.filter(m=>m.className===c).length})); return `<div class="grid four"><div class="kpi"><div class="kpi-icon">${icons.academic}</div><p class="label">Classes</p><p class="value">${classes().length}</p><p class="sub">Academic monitoring</p></div><div class="kpi"><div class="kpi-icon">${icons.attendance}</div><p class="label">Attendance Today</p><p class="value">92%</p><p class="sub">School overview</p></div><div class="kpi"><div class="kpi-icon">${icons.marks}</div><p class="label">Open Exams</p><p class="value">${state.exams.filter(e=>e.status==='Open').length}</p><p class="sub">Marks follow-up</p></div><div class="kpi"><div class="kpi-icon">${icons.complaint}</div><p class="label">Parent Feedback</p><p class="value">${state.complaints.length}</p><p class="sub">Open items</p></div></div><div class="split" style="margin-top:18px"><section class="panel"><div class="panel-head"><h2>Academic Overview</h2></div><div class="panel-body table-wrap"><table class="table"><thead><tr><th>Class</th><th>Students</th><th>Attendance</th><th>Updates</th></tr></thead><tbody>${rows.map(x=>`<tr><td class="name">${esc(x.className)}</td><td>${x.count}</td><td><span class="badge ${x.attendance>=90?'green':'orange'}">${x.attendance}%</span></td><td>${x.updates}</td></tr>`).join('')}</tbody></table></div></section><aside class="panel"><div class="panel-head"><h2>Principal Priorities</h2></div><div class="panel-body stat-list"><div class="stat-row"><span>Attendance overview</span><button class="btn small" data-view="attendance">Open</button></div><div class="stat-row"><span>Marks monitoring</span><button class="btn small" data-view="exams">Open</button></div><div class="stat-row"><span>Teacher activity</span><button class="btn small" data-view="staff">Open</button></div><div class="notice soft">Fee collection summary is available in reports, but the principal dashboard remains academic-first.</div></div></aside></div>`;}
  function teacherDashboard(){const st=currentStudents(); return `<div class="grid four"><div class="kpi"><div class="kpi-icon">${icons.users}</div><p class="label">My Students</p><p class="value">${st.length}</p><p class="sub">${state.user.classes.join(', ')||'Assigned class'}</p></div><div class="kpi"><div class="kpi-icon">${icons.attendance}</div><p class="label">Attendance</p><p class="value">Mark</p><p class="sub">Present / Absent</p></div><div class="kpi"><div class="kpi-icon">${icons.marks}</div><p class="label">Marks</p><p class="value">Enter</p><p class="sub">Exam-wise records</p></div><div class="kpi"><div class="kpi-icon">${icons.media}</div><p class="label">Moments</p><p class="value">${state.moments.filter(m=>st.some(s=>m.studentIds.includes(s.id))).length}</p><p class="sub">Photos & achievements</p></div></div><div class="grid two" style="margin-top:18px"><section class="panel"><div class="panel-head"><h2>Class Incharge Responsibilities</h2></div><div class="panel-body stat-list"><div class="stat-row"><span>Attendance marking</span><span class="badge blue">Daily</span></div><div class="stat-row"><span>Marks and progress remarks</span><span class="badge blue">Exam-wise</span></div><div class="stat-row"><span>Student moments</span><span class="badge green">Assigned class only</span></div></div></section><section class="panel"><div class="panel-head"><h2>Quick Actions</h2></div><div class="panel-body grid"><button class="btn" data-view="attendance">${icons.attendance} Mark Attendance</button><button class="btn" data-view="exams">${icons.marks} Enter Marks</button><button class="btn primary" data-view="moments">${icons.media} Upload Student Moment</button></div></section></div>`;}
  function parentDashboard(){const kids=currentStudents(); return `<div class="grid two">${kids.map(k=>studentParentCard(k)).join('')}</div><div class="grid two" style="margin-top:18px"><section class="panel"><div class="panel-head"><h2>Recent Child Moments</h2><button class="btn small" data-view="moments">View All</button></div><div class="panel-body">${momentCards(parentMoments().slice(0,3))}</div></section><section class="panel"><div class="panel-head"><h2>Payment QR</h2><button class="btn small" data-view="fees">Fee Details</button></div><div class="panel-body qr-card"><img src="assets/payment-qr.jpeg" alt="Payment QR"><div><h3>Online Fee Payment</h3><p class="muted">After payment, share the transaction screenshot with the school office for verification.</p></div></div></section></div>`;}
  function studentParentCard(s){const d=due(s), st=status(d); return `<article class="student-card"><div class="between"><h3>${esc(s.name)}</h3><span class="badge ${st.cls}">${st.label}</span></div><p class="muted">${esc(s.className)} • Admission No. ${esc(s.adNo)}</p><p class="big">${money(d)}</p><p class="muted">Amount due now</p><div class="row wrap"><button class="btn primary" data-view="fees">${tr('payNow')}</button><button class="btn" data-view="academics">Progress</button><button class="btn" data-view="receipts">Receipts</button></div></article>`;}

  function renderFees(){if(state.user.role==='parent') return renderParentFees(); const groups=guardianGroups().filter(g=>g.due>0); return `<div class="grid four"><div class="kpi"><div class="kpi-icon">${icons.rupee}</div><p class="label">Total Due</p><p class="value">${money(totalDue())}</p><p class="sub">Current payable amount</p></div><div class="kpi"><div class="kpi-icon">${icons.receipt}</div><p class="label">Total Paid</p><p class="value">${money(totalPaid())}</p><p class="sub">Recorded receipts</p></div><div class="kpi"><div class="kpi-icon">${icons.users}</div><p class="label">Pending Guardians</p><p class="value">${groups.length}</p><p class="sub">Guardian-wise follow-up</p></div><div class="kpi"><div class="kpi-icon">${icons.whatsapp}</div><p class="label">WhatsApp Ready</p><p class="value">${groups.length}</p><p class="sub">Reminder links</p></div></div>${paymentEntryPanel()}<section class="panel" style="margin-top:18px"><div class="panel-head"><h2>Guardian-wise Collection List</h2><button class="btn small" data-action="export-campaign">${icons.download} Export Campaign CSV</button></div><div class="panel-body">${guardianTable(groups)}</div></section>`;}
  function dataImportPanel(){return `<section class="panel"><div class="panel-head"><h2>Fee Data Source</h2><span class="badge blue">Admin / Office only</span></div><div class="panel-body"><div class="grid two"><div><label>Upload CSV</label><input class="input" type="file" accept=".csv" id="csvUpload"><p class="fine">Upload an exported CSV from your existing Google Sheet.</p></div><div><label>Google Sheet published CSV link</label><div class="row"><input class="input" id="sheetLink" placeholder="Paste published CSV link" value="${esc(state.source.link)}"><button class="btn" data-action="load-sheet">Load</button></div><p class="fine">Use a published CSV link when you want the latest sheet data.</p></div></div><div class="grid two" style="margin-top:16px"><div><label>Payable column</label><select id="payableColumn"><option value="">Auto detect</option>${state.headers.map(h=>`<option ${state.source.payableColumn===h?'selected':''}>${esc(h)}</option>`).join('')}</select><p class="fine">Recommended: TOTAL TO PAY NOW.</p></div><div><label>Current data</label><div class="notice">Source: ${esc(state.source.type)} • Students: ${state.students.length} • Last sync: ${esc(state.source.lastSync)}</div></div></div></div></section>`;}
  function paymentEntryPanel(){
    const groups=guardianGroups().sort((a,b)=>String(a.guardianName||'').localeCompare(String(b.guardianName||'')));
    const defaultGroup=groups.find(g=>g.due>0)||groups[0];
    const defaultPhone=defaultGroup?.phone||'';
    const options=paymentAllocationOptions(defaultGroup);
    return `<section class="panel" style="margin-top:18px"><div class="panel-head"><h2>Record Payment</h2><span class="badge green">Receipt ready</span></div><div class="panel-body"><form id="paymentForm"><div class="grid two form-grid"><div class="field"><label>Search by guardian phone / name</label><input class="input" id="paymentGuardianSearch" name="guardianSearch" autocomplete="off" placeholder="Example: 7206650593 or guardian/student name"><div id="paymentGuardianResults" class="payment-search-results"></div></div><div class="payment-preview" id="paymentGuardianPreview">${paymentGuardianPreview(defaultGroup)}</div></div><input type="hidden" id="paymentGuardianPhone" name="guardianPhone" value="${esc(defaultPhone)}"><div class="grid four form-grid" style="margin-top:16px"><div class="field"><label>Payment allocation</label><select name="adNo" id="paymentStudentSelect">${options}</select><small class="fine">For siblings, choose guardian auto-split or select one child.</small></div><div class="field"><label>Amount</label><input class="input" name="amount" inputmode="numeric" required placeholder="Amount received"></div><div class="field"><label>Mode</label><select name="mode"><option>Cash</option><option>UPI</option><option>Bank</option><option>Cheque</option></select></div><div class="field"><label>Date</label><input class="input" name="date" type="date" value="${today()}"></div></div><button class="btn primary" type="submit">Save Payment</button></form></div></section>`;
  }
  function renderParentFees(){const kids=currentStudents(); return `<div class="grid two">${kids.map(s=>{const fb=feeBreakup(s); return `<section class="panel"><div class="panel-head"><h2>${esc(s.name)}</h2><span class="badge ${status(due(s)).cls}">${status(due(s)).label}</span></div><div class="panel-body"><p class="muted">${esc(s.className)} • Admission No. ${esc(s.adNo)}</p><h2 class="due-amount">${money(due(s))}</h2><p class="muted">Amount due now</p><div class="table-wrap"><table class="table"><thead><tr><th>Particulars</th><th class="num">Amount</th></tr></thead><tbody>${fb.items.map(i=>`<tr><td>${esc(i.label)}</td><td class="num">${money(i.amount)}</td></tr>`).join('')||'<tr><td colspan="2">No current due found</td></tr>'}</tbody></table></div><div class="qr-card" style="margin-top:16px"><img src="assets/payment-qr.jpeg" alt="Payment QR"><div><b>Payment QR</b><p class="muted">Pay and share screenshot to school office.</p><button class="btn small" data-view="receipts">View Receipts</button></div></div></div></section>`;}).join('')}</div>`;}
  function guardianTable(groups){if(!groups.length) return '<div class="empty">No pending guardians found.</div>'; return `<div class="table-wrap"><table class="table"><thead><tr><th>Guardian</th><th>Children</th><th class="num">Due</th><th>Status</th><th>Action</th></tr></thead><tbody>${groups.map(g=>{const st=status(g.due); return `<tr><td class="name">${esc(g.guardianName)}<br><span class="fine">${esc(g.phone||'No phone')}</span></td><td>${g.children.map(c=>`${esc(c.name)} (${esc(c.className)})`).join('<br>')}</td><td class="num"><b>${money(g.due)}</b></td><td><span class="badge ${st.cls}">${st.label}</span></td><td><a class="btn small primary" href="${whatsappLink(g)}" target="_blank" rel="noopener">${icons.whatsapp} WhatsApp</a></td></tr>`;}).join('')}</tbody></table></div>`;}
  function whatsappLink(g){const lines=[`Dear Parent,`,`Fee payment is due for the following student(s):`,...g.children.map(c=>`${c.name} (${c.className}) - ${money(due(c))}`),`Total Amount Due Now: ${money(g.due)}`,`Kindly make the payment using the school QR/bank details.`,`After payment, please share the transaction screenshot for verification.`,`Falcon Alif International School`]; return `https://wa.me/${waPhone(g.phone)}?text=${encodeURIComponent(lines.join('\n'))}`;}
  function renderWhatsApp(){const groups=guardianGroups().filter(g=>g.due>0); return `<section class="panel"><div class="panel-head"><h2>WhatsApp Fee Automation</h2><button class="btn small" data-action="export-campaign">Export CSV</button></div><div class="panel-body"><div class="notice">One-click WhatsApp links and campaign CSV export are available for pending guardians.</div><div style="margin-top:18px">${guardianTable(groups)}</div></div></section>`;}

  function renderFinance(){
    const income=financeTotal('income'), expense=financeTotal('expense');
    const entries=recentFinance();
    return `<div class="grid four"><div class="kpi"><div class="kpi-icon income-icon">${icons.finance}</div><p class="label">Income</p><p class="value">${money(income)}</p></div><div class="kpi"><div class="kpi-icon expense-icon">${icons.rupee}</div><p class="label">Expense</p><p class="value">${money(expense)}</p></div><div class="kpi"><div class="kpi-icon">${icons.receipt}</div><p class="label">Balance</p><p class="value">${money(income-expense)}</p></div><div class="kpi"><div class="kpi-icon">${icons.download}</div><p class="label">Entries</p><p class="value">${entries.length}</p></div></div>
    <div class="finance-mode-switch"><button class="finance-chip income">Income Entry</button><button class="finance-chip expense">Expense Entry</button><span>Separate entry panels reduce accidental posting mistakes.</span></div>
    <div class="grid two" style="margin-top:18px">${financeEntryForm('income')}${financeEntryForm('expense')}</div>
    <section class="panel" style="margin-top:18px"><div class="panel-head"><div><h2>Finance Ledger</h2><p class="muted">Previous income and expense transactions appear here after import or entry.</p></div><button class="btn small" data-action="export-finance">Export CSV</button></div><div class="panel-body"><div class="filters"><select class="input" id="financeRange"><option value="all">Academic Year</option><option value="day">Today</option><option value="week">This Week</option><option value="month">This Month</option></select><select class="input" id="financeType"><option value="all">All Types</option><option value="income">Income only</option><option value="expense">Expense only</option></select></div><div id="financeLedgerBox">${financeTable(entries)}</div></div></section>`;
  }
  function financeEntryForm(type){
    const title=type==='income'?'Add Income':'Add Expense';
    const cats=type==='income'?['School Fee','Admission Fee','Annual Fee','Transport Fee','Hostel Fee','Uniform Fee','Books Fee','Donation','Other Income']:['Salary','Transport','Stationery','Electricity','Water','Maintenance','Marketing','Rent','Miscellaneous'];
    return `<section class="panel ${type}-panel"><div class="panel-head"><h2><span class="finance-title ${type}">${title}</span></h2></div><div class="panel-body"><form class="financeForm" data-finance-type="${type}"><input type="hidden" name="type" value="${type}"><div class="grid two"><div class="field"><label>Date</label><input class="input" name="date" type="date" value="${today()}" required></div><div class="field"><label>Mode</label><select name="mode"><option>Cash</option><option>Bank</option><option>UPI</option><option>Cheque</option></select></div></div><div class="field"><label>Particular</label><input class="input" name="particular" required placeholder="${type==='income'?'Example: Fee collection':'Example: Staff salary / electricity bill'}"></div><div class="grid two"><div class="field"><label>Category</label><select class="input" name="category">${cats.map(c=>`<option>${esc(c)}</option>`).join('')}</select></div><div class="field"><label>Amount</label><input class="input" name="amount" inputmode="numeric" required></div></div>${type==='expense'?`<div class="field"><label>Upload bill / voucher</label><input class="input" type="file" name="bill" accept=".pdf,image/*"><small>Final hosted version stores bills in Google Drive.</small></div>`:''}<button class="btn ${type==='income'?'primary':'danger'}" type="submit">Save ${type==='income'?'Income':'Expense'}</button></form></div></section>`;
  }
  function financeTable(rows){if(!rows.length) return '<div class="empty">No finance entries yet.</div>'; return `<div class="table-wrap finance-ledger"><table class="table"><thead><tr><th>Date</th><th>Type</th><th>Particular</th><th>Category</th><th>Mode</th><th>Entered By</th><th>Status</th><th class="num">Amount</th></tr></thead><tbody>${rows.map(x=>`<tr><td>${esc(x.date)}</td><td><span class="badge ${x.type==='income'?'green':'orange'}">${esc((x.type||'').toUpperCase())}</span></td><td class="name">${esc(x.particular)}</td><td>${esc(x.category)}</td><td>${esc(x.mode||'-')}</td><td>${esc(x.enteredBy||'System')}</td><td><span class="badge ${x.status==='Approved'?'green':'blue'}">${esc(x.status||'Approved')}</span></td><td class="num ${x.type==='expense'?'expense-text':'income-text'}">${money(x.amount)}</td></tr>`).join('')}</tbody></table></div>`;}
  function renderStaff(){if(state.user.role==='principal') return teacherActivityView(); return `<div class="grid two"><section class="panel"><div class="panel-head"><h2>Add Staff / Assign Duty</h2></div><div class="panel-body"><form id="staffForm"><div class="grid two"><div class="field"><label>Name</label><input class="input" name="name" required></div><div class="field"><label>Username</label><input class="input" name="username" required></div></div><div class="grid two"><div class="field"><label>Password</label><input class="input" name="password" required></div><div class="field"><label>Role</label><select name="role"><option value="teacher">Teacher / Class Incharge</option><option value="office">Office Staff</option><option value="principal">Principal</option><option value="admin">Admin</option></select></div></div><div class="grid two"><div class="field"><label>Class Incharge / Assigned classes</label><input class="input" name="classes" placeholder="Grade 9, Grade 8"></div><div class="field"><label>Subjects</label><input class="input" name="subjects" placeholder="English, Maths, Science"></div></div><div class="field"><label>Duties & Permissions</label><input class="input" name="duties" placeholder="Attendance, Marks Entry, Student Moments"></div><button class="btn primary" type="submit">Create Staff Account</button></form></div></section><section class="panel"><div class="panel-head"><h2>Staff Duties & Permissions</h2></div><div class="panel-body">${staffTable(true)}</div></section></div>`;}
  function staffTable(edit=false){return `<div class="table-wrap"><table class="table"><thead><tr><th>Name</th><th>Role</th><th>Classes</th><th>Subjects</th><th>Duties</th><th>Status</th>${edit?'<th>Action</th>':''}</tr></thead><tbody>${state.staff.map(st=>`<tr><td class="name">${esc(st.name)}<br><span class="fine">${esc(st.username)}</span></td><td>${esc(roleTitle(st.role))}</td><td>${esc((st.classes||[]).join(', ')||'All / Not assigned')}</td><td>${esc((st.subjects||[]).join(', ')||'Not assigned')}</td><td>${esc((st.duties||[]).join(', ')||'General')}</td><td><span class="badge ${st.active?'green':'orange'}">${st.active?'Active':'Inactive'}</span></td>${edit?`<td><div class="row wrap"><button class="btn tiny" data-action="toggle-staff" data-id="${esc(st.id)}">${st.active?'Deactivate':'Activate'}</button><button class="btn tiny danger" data-action="remove-staff" data-id="${esc(st.id)}">Remove access</button></div></td>`:''}</tr>`).join('')}</tbody></table></div>`;}
  function teacherActivityView(){return `<section class="panel"><div class="panel-head"><h2>Teacher Activity & Duties</h2></div><div class="panel-body"><div class="notice soft">Principal can monitor class incharges, assigned duties and activity status.</div>${staffTable(false)}</div></section>`;}

  function renderExams(){const r=state.user.role; if(r==='parent') return parentExamView(); if(r==='teacher') return teacherMarksEntry(); return adminExamView();}
  function adminExamView(){return `<div class="grid two"><section class="panel"><div class="panel-head"><h2>Create / Open Marks Submission</h2></div><div class="panel-body"><form id="examForm"><div class="grid two"><div class="field"><label>Exam Name</label><input class="input" name="name" placeholder="Mid Term / Term End" required></div><div class="field"><label>Academic Year</label><input class="input" name="academicYear" value="2026-27"></div></div><div class="grid three"><div class="field"><label>Start Date</label><input class="input" type="date" name="startDate" value="${today()}"></div><div class="field"><label>Submission Deadline</label><input class="input" type="date" name="deadline"></div><div class="field"><label>Publish Date</label><input class="input" type="date" name="publishDate"></div></div><div class="grid two"><div class="field"><label>Classes</label><input class="input" name="classes" placeholder="Grade 6, Grade 7, Grade 8"></div><div class="field"><label>Subjects</label><input class="input" name="subjects" placeholder="English, Maths, Science"></div></div><button class="btn primary" type="submit">Create Exam Window</button></form></div></section><section class="panel"><div class="panel-head"><h2>Exam Windows</h2></div><div class="panel-body">${examTable()}</div></section></div><section class="panel" style="margin-top:18px"><div class="panel-head"><h2>Marks Overview</h2></div><div class="panel-body">${marksTable(state.marks)}</div></section>`;}
  function teacherMarksEntry(){const st=currentStudents(); const openExams=state.exams.filter(e=>e.status==='Open'); const examOptions=openExams.map(e=>`<option value="${esc(e.id)}">${esc(e.name)} • Deadline ${esc(e.deadline||'not set')}</option>`).join(''); const teacher=state.staff.find(x=>x.id===state.user.id)||{}; const subjects=teacher.subjects&&teacher.subjects.length?teacher.subjects:['English','Maths','Science']; return `<section class="panel"><div class="panel-head"><div><h2>Enter Marks</h2><p class="muted">Teachers can edit and save marks only while the exam window is open.</p></div><span class="badge blue">${esc(state.user.classes.join(', ')||'Assigned class')}</span></div><div class="panel-body">${openExams.length?`<form id="marksForm"><div class="grid four form-grid"><div class="field"><label>Exam</label><select name="examId">${examOptions}</select></div><div class="field"><label>Student</label><select name="adNo">${st.map(s=>`<option value="${esc(s.adNo)}">${esc(s.name)}</option>`).join('')}</select></div><div class="field"><label>Subject</label><select name="subject">${subjects.map(su=>`<option>${esc(su)}</option>`).join('')}</select></div><div class="field"><label>Marks</label><input class="input" name="marks" required inputmode="numeric" placeholder="Marks"></div></div><div class="grid two"><div class="field"><label>Maximum Marks</label><input class="input" name="max" inputmode="numeric" value="100"></div><div class="field"><label>Remarks</label><input class="input" name="remarks" placeholder="Progress remark"></div></div><button class="btn primary" type="submit">Save Marks</button></form>`:`<div class="notice">Marks entry is closed. Contact Principal/Admin to open a submission window.</div>`}<div style="margin-top:18px">${marksTable(state.marks.filter(m=>st.some(s=>s.adNo===m.adNo)))}</div></div></section>`;}
  function parentExamView(){const ads=currentStudents().map(s=>s.adNo); return `<section class="panel"><div class="panel-head"><h2>Exam Results & Progress</h2></div><div class="panel-body">${marksTable(state.marks.filter(m=>ads.includes(m.adNo)))}</div></section>`;}
  function examTable(){return `<div class="table-wrap"><table class="table"><thead><tr><th>Exam</th><th>Year</th><th>Deadline</th><th>Status</th><th>Action</th></tr></thead><tbody>${state.exams.map(e=>`<tr><td class="name">${esc(e.name)}<br><span class="fine">${esc((e.classes||[]).join(', '))}</span></td><td>${esc(e.academicYear)}</td><td>${esc(e.deadline||'-')}</td><td><span class="badge ${e.status==='Open'?'green':'orange'}">${esc(e.status)}</span></td><td><button class="btn tiny" data-action="toggle-exam" data-id="${esc(e.id)}">${e.status==='Open'?'Close Submission':'Open Submission'}</button></td></tr>`).join('')}</tbody></table></div>`;}
  function marksTable(rows){if(!rows.length) return '<div class="empty">No marks recorded yet.</div>'; return `<div class="table-wrap"><table class="table"><thead><tr><th>Student</th><th>Exam</th><th>Subject</th><th>Marks</th><th>Remarks</th></tr></thead><tbody>${rows.map(m=>{const s=state.students.find(x=>x.adNo===m.adNo); const e=state.exams.find(x=>x.id===m.examId); return `<tr><td class="name">${esc(s?.name||m.adNo)}</td><td>${esc(e?.name||m.examId)}</td><td>${esc(m.subject)}</td><td>${esc(m.marks)}/${esc(m.max)}</td><td>${esc(m.remarks||'')}</td></tr>`;}).join('')}</tbody></table></div>`;}

  function renderAcademics(){const st=currentStudents(); if(state.user.role==='parent') return parentExamView(); return `<section class="panel"><div class="panel-head"><h2>Academic Monitoring</h2></div><div class="panel-body table-wrap"><table class="table"><thead><tr><th>Class</th><th>Students</th><th>Attendance</th><th>Marks Records</th><th>Moments</th></tr></thead><tbody>${classes().map(c=>{const students=state.students.filter(s=>s.className===c); const ads=students.map(s=>s.adNo); return `<tr><td class="name">${esc(c)}</td><td>${students.length}</td><td><span class="badge green">92%</span></td><td>${state.marks.filter(m=>ads.includes(m.adNo)).length}</td><td>${state.moments.filter(m=>m.className===c).length}</td></tr>`;}).join('')}</tbody></table></div></section>`;}
  function renderAttendance(){if(state.user.role==='parent') return renderAcademics(); if(state.user.role==='principal') return renderPrincipalAttendanceOverview(); if(state.user.role!=='teacher') return accessDenied(); const st=currentStudents(); const classLabel=state.user.classes.join(', ')||'Assigned class'; return `<section class="panel"><div class="panel-head"><h2>Mark Attendance</h2><span class="badge blue">${esc(classLabel)}</span></div><div class="panel-body"><div class="filters"><input class="input" id="attendanceDate" type="date" value="${today()}"><button class="btn" data-action="mark-all-present">Mark All Present</button><button class="btn ghost" data-action="reset-attendance">Reset</button></div><div class="notice soft">Daily attendance uses only Present and Absent. Leave requests should be handled separately after approval.</div><div class="table-wrap"><table class="table"><thead><tr><th>Student</th><th>Class</th><th>Present</th><th>Absent</th></tr></thead><tbody>${st.map(s=>`<tr><td class="name">${esc(s.name)}</td><td>${esc(s.className)}</td><td><input type="radio" name="att-${s.id}" value="present" checked></td><td><input type="radio" name="att-${s.id}" value="absent"></td></tr>`).join('')}</tbody></table></div><div class="sticky-actions"><button class="btn primary" data-action="save-attendance">Save Attendance</button><button class="btn" data-action="submit-attendance">Submit to Principal</button></div></div></section>`;}
  function renderPrincipalAttendanceOverview(){const cls=classes(); const submitted=Math.max(0, cls.length-1); const rows=cls.map((c,i)=>{const st=state.students.filter(s=>s.className===c); const pct=Math.max(82, Math.min(98, 94-(i%4)*3)); return {className:c,total:st.length,pct,abs:Math.round(st.length*(100-pct)/100),status:i<submitted?'Submitted':'Pending'};}); return `<div class="grid four"><div class="kpi"><div class="kpi-icon">${icons.attendance}</div><p class="label">Today’s Attendance</p><p class="value">92%</p><p class="sub">School overview</p></div><div class="kpi"><div class="kpi-icon">${icons.check}</div><p class="label">Classes Submitted</p><p class="value">${submitted}/${cls.length}</p></div><div class="kpi"><div class="kpi-icon">${icons.users}</div><p class="label">Absent Students</p><p class="value">${rows.reduce((a,r)=>a+r.abs,0)}</p></div><div class="kpi"><div class="kpi-icon">${icons.complaint}</div><p class="label">Pending Classes</p><p class="value">${rows.filter(r=>r.status==='Pending').length}</p></div></div><section class="panel" style="margin-top:18px"><div class="panel-head"><h2>Class-wise Attendance Overview</h2><span class="badge blue">Principal view</span></div><div class="panel-body"><div class="notice soft">Principal monitors attendance submission and class-wise trends. Daily marking is handled by the class incharge.</div><div class="table-wrap"><table class="table"><thead><tr><th>Class</th><th>Students</th><th>Attendance</th><th>Absent</th><th>Status</th></tr></thead><tbody>${rows.map(r=>`<tr><td class="name">${esc(r.className)}</td><td>${r.total}</td><td><span class="badge ${r.pct>=90?'green':'orange'}">${r.pct}%</span></td><td>${r.abs}</td><td><span class="badge ${r.status==='Submitted'?'green':'orange'}">${r.status}</span></td></tr>`).join('')}</tbody></table></div></div></section>`;}
  function renderStudents(){
    const allowed=currentStudents();
    if(state.selectedStudentId){
      const found=allowed.find(s=>s.id===state.selectedStudentId) || state.students.find(s=>s.id===state.selectedStudentId);
      if(found) return renderStudentProfile(found);
      state.selectedStudentId=null;
    }
    const grade=state.studentGrade || 'All';
    const list=grade==='All' ? allowed : allowed.filter(s=>s.className===grade);
    const gradeOptions=['All',...classes()].map(c=>`<option ${grade===c?'selected':''}>${esc(c)}</option>`).join('');
    const gradeCards=classes().map(c=>{const count=allowed.filter(s=>s.className===c).length; return `<button class="grade-card ${grade===c?'active':''}" data-action="set-grade" data-grade="${esc(c)}"><b>${esc(c)}</b><span>${count} students</span></button>`;}).join('');
    return `<div class="grid"><section class="panel"><div class="panel-head"><div><h2>Student Directory</h2><p class="muted">Search full student records or filter grade-wise.</p></div><span class="badge">${allowed.length} records</span></div><div class="panel-body"><div class="filters"><input class="input" id="studentSearch" placeholder="Search by name, class, admission number, parent or phone"><select class="input" id="gradeFilter">${gradeOptions}</select></div><div class="grade-strip">${gradeCards}</div><div class="table-wrap" style="margin-top:16px"><table class="table" id="studentsTable"><thead><tr><th>Admission No.</th><th>Name</th><th>Class</th><th>Guardian</th><th>Phone</th><th>Due</th><th>Action</th></tr></thead><tbody>${list.map(s=>`<tr><td>${esc(s.adNo)}</td><td class="name">${esc(s.name)}</td><td>${esc(s.className)}</td><td>${esc(s.guardianName)}</td><td>${esc(s.guardianPhone)}</td><td class="num">${money(due(s))}</td><td><button class="btn small" data-action="student-profile" data-id="${esc(s.id)}">View Full Details</button></td></tr>`).join('')}</tbody></table></div></div></section></div>`;
  }

  function studentBulkImportPanel(){
    return `<section class="panel"><div class="panel-head"><div><h2>Bulk Add Existing Students</h2><p class="muted">Use this for your existing grade-wise student lists or DATABASE tab export. This updates the student directory only; fee, finance and receipt records remain untouched.</p></div><span class="badge blue">Admin / Office</span></div><div class="panel-body"><div class="grid two"><div class="field"><label>Upload student list CSV</label><input class="input" type="file" id="studentBulkUpload" accept=".csv,text/csv"><small>Best columns: AD NO, STUDENTS NAME, CLASS/GRADE, FATHER NAME, MOTHER NAME, GUARDIAN PHONE.</small></div><div class="field"><label>Google Sheet published CSV link</label><div class="row"><input class="input" id="studentSheetLink" placeholder="Paste published CSV link for student list"><button class="btn" type="button" data-action="load-student-sheet">Load</button></div><small>Use the DATABASE tab or a grade-wise sheet published as CSV.</small></div></div><div class="grid two"><div class="field"><label>Import mode</label><select class="input" id="studentImportMode"><option value="merge">Update existing + add new students</option><option value="replace">Replace current student directory</option></select></div><div class="notice soft"><b>Safe rule:</b> Importing students will not edit your fee formulas or balance sheet. Payments, admissions, expenses and receipts stay as they are.</div></div></div></section>`;
  }

  function renderStudentProfile(s){
    const group=guardianGroups().find(g=>g.children.some(c=>c.id===s.id)) || {children:[s],due:due(s),paid:paid(s),total:feeBreakup(s).amount,guardianName:s.guardianName,phone:s.guardianPhone};
    const admissions=(state.admissions||[]).filter(a=>a.linkedAdNo===s.adNo || norm(a.fields?.fullName)===norm(s.name));
    const docs=admissions.flatMap(a=>a.documents||[]);
    const pHistory=state.payments.filter(p=>group.children.some(c=>String(c.adNo)===String(p.adNo)));
    const markRows=state.marks.filter(m=>String(m.adNo)===String(s.adNo));
    return `<div class="student-profile"><div class="panel"><div class="panel-head"><div><h2>Guardian Profile: ${esc(group.guardianName||s.guardianName)}</h2><p class="muted">Phone ${esc(group.phone||s.guardianPhone)} • ${group.children.length} child${group.children.length>1?'ren':''} linked</p></div><button class="btn" data-action="back-students">Back to Students</button></div><div class="panel-body"><div class="grid four"><div class="kpi"><p class="label">Total Children</p><p class="value">${group.children.length}</p><p class="sub">Same guardian phone</p></div><div class="kpi"><p class="label">Combined Due</p><p class="value">${money(group.due)}</p><p class="sub">Guardian total</p></div><div class="kpi"><p class="label">Combined Paid</p><p class="value">${money(group.paid)}</p><p class="sub">Recorded receipts</p></div><div class="kpi"><p class="label">Selected Student</p><p class="value small-text">${esc(s.name)}</p><p class="sub">${esc(s.className)} • ${esc(s.adNo)}</p></div></div><div class="sibling-strip">${group.children.map(c=>`<button class="sibling-card ${c.id===s.id?'active':''}" data-action="student-profile" data-id="${esc(c.id)}"><b>${esc(c.name)}</b><span>${esc(c.className)} • Due ${money(due(c))}</span></button>`).join('')}</div></div></div><div class="grid two" style="margin-top:18px"><section class="panel"><div class="panel-head"><h2>Student Details</h2></div><div class="panel-body">${studentRawDetails(s)}</div></section><section class="panel"><div class="panel-head"><h2>Guardian & Siblings</h2></div><div class="panel-body"><div class="detail-list"><div><span>Guardian Name</span><b>${esc(group.guardianName||'-')}</b></div><div><span>Guardian Phone</span><b>${esc(group.phone||'-')}</b></div><div><span>Father Name</span><b>${esc(s.fatherName||getHeader(s.raw,['FATHER NAME'])||'-')}</b></div><div><span>Mother Name</span><b>${esc(s.motherName||getHeader(s.raw,['MOTHER NAME'])||'-')}</b></div></div><h3 style="margin-top:16px">Children under this guardian</h3>${group.children.map(c=>`<div class="stat-row"><span>${esc(c.name)} (${esc(c.className)})</span><b>${money(due(c))}</b></div>`).join('')}</div></section><section class="panel"><div class="panel-head"><h2>Payment History</h2></div><div class="panel-body">${pHistory.length?`<div class="table-wrap"><table class="table"><thead><tr><th>Date</th><th>Receipt</th><th>Student</th><th>Mode</th><th class="num">Amount</th></tr></thead><tbody>${pHistory.map(p=>{const child=state.students.find(x=>String(x.adNo)===String(p.adNo)); return `<tr><td>${esc(p.date)}</td><td>${esc(p.receipt)}</td><td>${esc(child?.name||p.adNo)}</td><td>${esc(p.mode)}</td><td class="num">${money(p.amount)}</td></tr>`;}).join('')}</tbody></table></div>`:'<div class="empty">No payments recorded.</div>'}</div></section><section class="panel"><div class="panel-head"><h2>Documents & Progress</h2></div><div class="panel-body">${docs.length?documentList(docs):'<div class="empty">No admission documents linked yet.</div>'}<div style="margin-top:18px">${markRows.length?marksTable(markRows):'<div class="empty">No marks recorded for selected student.</div>'}</div></div></section></div></div>`;
  }
  function studentRawDetails(s){
    const raw=s.raw||{};
    const groups=[
      ['Identity',[['AD NO','Admission No.'],['STUDENTS NAME','Student Name'],['CLASS','Class'],['GENDER','Gender'],['DOB','Date of Birth'],['RELIGION','Religion'],['CASTE','Caste/Category']]],
      ['Contact',[['PRESENT ADDRESS','Address'],['FATHER NAME','Father Name'],['FATHER PHONE','Father Phone'],['MOTHER NAME','Mother Name'],['MOTHER PHONE','Mother Phone']]],
      ['Fee Snapshot',[[state.source.payableColumn||'TOTAL TO PAY NOW','To Pay Now'],['TOTAL PAID','Total Paid'],['TOTAL REMAINING','Total Remaining'],['SCHOOL REMAINING','School Remaining'],['ANNUAL FEE REMAINING','Annual Fee Remaining']]]
    ];
    return groups.map(([title,fields])=>`<div class="profile-group"><h3>${title}</h3><div class="detail-list compact">${fields.map(([key,label])=>{const actual=Object.keys(raw).find(x=>norm(x)===norm(key)); const val=actual?raw[actual]:(key===state.source.payableColumn?raw[key]:''); return `<div><span>${esc(label)}</span><b>${esc(val||'-')}</b></div>`;}).join('')}</div></div>`).join('');
  }
  function parentMoments(){const ids=currentStudents().map(s=>s.id); return state.moments.filter(m=>(m.status==='parent-published'||m.status==='public') && (m.studentIds||[]).some(id=>ids.includes(id)));}
  function renderMoments(){if(state.user.role==='parent') return `<section class="panel"><div class="panel-head"><h2>My Child’s Moments</h2></div><div class="panel-body">${momentCards(parentMoments())}</div></section>`; if(state.user.role==='teacher') return teacherMoments(); return adminMoments();}
  function teacherMoments(){const st=currentStudents(); return `<div class="grid two"><section class="panel"><div class="panel-head"><h2>Upload Student Moment</h2></div><div class="panel-body">${momentForm(st)}</div></section><section class="panel"><div class="panel-head"><h2>My Class Moments</h2></div><div class="panel-body">${momentCards(state.moments.filter(m=>st.some(s=>(m.studentIds||[]).includes(s.id))||state.user.classes.includes(m.className)))}</div></section></div>`;}
  function adminMoments(){return `<div class="grid two"><section class="panel"><div class="panel-head"><h2>Pending Public Approval</h2></div><div class="panel-body">${momentCards(state.moments.filter(m=>m.status==='pending-public'),true)}</div></section><section class="panel"><div class="panel-head"><h2>All Student Moments</h2></div><div class="panel-body">${momentCards(state.moments)}</div></section></div>`;}
  function momentForm(students){return `<form id="momentForm"><div class="field"><label>Title</label><input class="input" name="title" required placeholder="Example: Speech Competition"></div><div class="grid two"><div class="field"><label>Date</label><input class="input" name="date" type="date" value="${today()}" required></div><div class="field"><label>Type</label><select name="type"><option>Achievement</option><option>Activity</option><option>Competition</option><option>Certificate</option><option>Class Event</option></select></div></div><div class="field"><label>Select students</label><div class="checkbox-grid">${students.map(s=>`<label class="check-row"><input type="checkbox" name="studentIds" value="${esc(s.id)}"> ${esc(s.name)} <span class="fine">${esc(s.className)}</span></label>`).join('')}</div></div><div class="field"><label>Description</label><textarea name="description" placeholder="Write a short achievement or activity note"></textarea></div><div class="field"><label>Visibility</label><select name="visibility"><option value="parent">Parent Portal Only</option><option value="public">Request Public Gallery Approval</option></select></div><div class="field"><label>Upload photo</label><input class="input" type="file" id="momentImage" accept="image/*"></div><button class="btn primary" type="submit">Submit Moment</button></form>`;}
  function momentCards(items, approve=false){if(!items.length) return '<div class="empty">No moments found.</div>'; return `<div class="moment-grid">${items.map(m=>`<article class="moment-card"><div class="moment-img">${m.images&&m.images[0]?`<img src="${esc(m.images[0])}" alt="${esc(m.title)}">`:icons.media}</div><div class="moment-body"><h3>${esc(m.title)}</h3><p>${esc(m.description)}</p><div class="moment-meta"><span class="badge blue">${esc(m.type)}</span><span class="badge">${esc(m.date)}</span><span class="badge ${m.status==='pending-public'?'orange':'green'}">${esc(m.status)}</span></div>${approve?`<div class="row" style="margin-top:12px"><button class="btn small primary" data-action="approve-moment" data-id="${esc(m.id)}">Approve</button><button class="btn small" data-action="parent-only" data-id="${esc(m.id)}">Parent only</button></div>`:''}</div></article>`).join('')}</div>`;}

  function admissionDocTypes(){
    return [
      ['birthCertificate','Birth Certificate'],
      ['studentAadhaar','Student Aadhaar Card'],
      ['parentsAadhaar','Parents Aadhaar Card'],
      ['familyId','Family ID'],
      ['transferCertificate','Transfer / School Leaving Certificate'],
      ['passportPhoto','Passport Size Photo'],
      ['previousReport','Previous Year Progress Report']
    ];
  }

  function renderAdmissions(){
    const canEdit=state.user.role==='admin'||state.user.role==='office';
    const apps=state.admissions||[];
    const pending=apps.filter(a=>a.status!=='Approved').length;
    return `<div class="grid four"><div class="kpi"><div class="kpi-icon">${icons.plus}</div><p class="label">Applications</p><p class="value">${apps.length}</p><p class="sub">Admission register</p></div><div class="kpi"><div class="kpi-icon">${icons.check}</div><p class="label">Approved</p><p class="value">${apps.filter(a=>a.status==='Approved').length}</p><p class="sub">Added to students</p></div><div class="kpi"><div class="kpi-icon">${icons.upload}</div><p class="label">Pending</p><p class="value">${pending}</p><p class="sub">Verification needed</p></div><div class="kpi"><div class="kpi-icon">${icons.users}</div><p class="label">Student Records</p><p class="value">${state.students.length}</p><p class="sub">Current database</p></div></div><div class="grid ${canEdit?'two':''}" style="margin-top:18px">${canEdit?admissionForm():''}<section class="panel"><div class="panel-head"><div><h2>Admission Register</h2><p class="muted">Review applications, verify documents and approve students.</p></div><span class="badge blue">${apps.length} records</span></div><div class="panel-body">${admissionsTable(apps,canEdit)}</div></section></div>`;
  }

  function admissionForm(){
    const docInputs=admissionDocTypes().map(([key,label])=>`<div class="doc-upload"><label>${label}</label><input class="input" type="file" name="${key}" accept=".pdf,image/*"></div>`).join('');
    return `<section class="panel"><div class="panel-head"><div><h2>New Admission Registration</h2><p class="muted">Digital version of the official admission form.</p></div></div><div class="panel-body"><form id="admissionForm"><h3>Student Details</h3><div class="grid two"><div class="field"><label>Full Name</label><input class="input" name="fullName" required></div><div class="field"><label>Date of Birth</label><input class="input" type="date" name="dob"></div><div class="field"><label>Blood Group</label><input class="input" name="bloodGroup"></div><div class="field"><label>Gender</label><select name="gender"><option>Male</option><option>Female</option></select></div><div class="field"><label>Religion</label><input class="input" name="religion"></div><div class="field"><label>Category</label><select name="category"><option>GEN</option><option>OBC</option><option>EWS</option><option>SC</option><option>ST</option></select></div><div class="field"><label>Family ID Number</label><input class="input" name="familyIdNo"></div><div class="field"><label>Aadhaar Number</label><input class="input" name="aadhaar"></div><div class="field"><label>Class for Admission</label><input class="input" name="classForAdmission" placeholder="Grade 1" required></div><div class="field"><label>Last Class Attended</label><input class="input" name="lastClass"></div></div><div class="field"><label>Residential Address</label><textarea name="address"></textarea></div><h3>Parent / Guardian Details</h3><div class="grid two"><div class="field"><label>Father Name</label><input class="input" name="fatherName"></div><div class="field"><label>Father Occupation</label><input class="input" name="fatherOccupation"></div><div class="field"><label>Father Mobile</label><input class="input" name="fatherMobile"></div><div class="field"><label>Father Aadhaar</label><input class="input" name="fatherAadhaar"></div><div class="field"><label>Mother Name</label><input class="input" name="motherName"></div><div class="field"><label>Mother Occupation</label><input class="input" name="motherOccupation"></div><div class="field"><label>Mother Mobile</label><input class="input" name="motherMobile"></div><div class="field"><label>Mother Aadhaar</label><input class="input" name="motherAadhaar"></div><div class="field"><label>Guardian Name</label><input class="input" name="guardianName"></div><div class="field"><label>Guardian Contact / Relation</label><input class="input" name="guardianContact"></div></div><h3>Siblings Details</h3><div class="grid two"><div class="field"><label>Sibling Name(s)</label><input class="input" name="siblings" placeholder="Name, class, gender"></div><div class="field"><label>Existing Falcon Student?</label><input class="input" name="siblingExisting" placeholder="Admission No. if available"></div></div><h3>Documents Upload</h3><p class="fine">If Google Drive storage is configured, files are uploaded to Drive and links are saved with the admission record.</p><div class="doc-grid">${docInputs}</div><h3>Office Use & Fee Setup</h3><div class="grid two"><div class="field"><label>Admission Number</label><input class="input" name="admissionNo" placeholder="Leave blank to auto-generate"></div><div class="field"><label>Date of Admission</label><input class="input" type="date" name="admissionDate" value="${today()}"></div><div class="field"><label>Admission Fee</label><input class="input" name="admissionFee" type="number"></div><div class="field"><label>Annual Fee</label><input class="input" name="annualFee" type="number"></div><div class="field"><label>Tuition Fee</label><input class="input" name="tuitionFee" type="number"></div><div class="field"><label>Books Charge</label><input class="input" name="booksCharge" type="number"></div><div class="field"><label>Uniform Charge</label><input class="input" name="uniformCharge" type="number"></div><div class="field"><label>Remarks</label><input class="input" name="remarks"></div></div><button class="btn primary" type="submit">Save Admission Application</button></form></div></section>`;
  }

  function admissionsTable(apps,canEdit){
    if(!apps.length) return '<div class="empty">No admission applications yet.</div>';
    return `<div class="admission-list">${apps.map(a=>{const f=a.fields||{}; const verified=(a.documents||[]).filter(d=>d.status==='Verified').length; const total=(a.documents||[]).length; return `<article class="admission-card"><div class="admission-main"><div><h3>${esc(f.fullName||'Unnamed Student')}</h3><p class="muted">${esc(f.classForAdmission||'Class not set')} • ${esc(f.fatherMobile||f.motherMobile||f.guardianContact||'No phone')}</p><div class="moment-meta"><span class="badge ${a.status==='Approved'?'green':'orange'}">${esc(a.status)}</span><span class="badge">Docs ${verified}/${total}</span>${a.linkedAdNo?`<span class="badge blue">AD ${esc(a.linkedAdNo)}</span>`:''}</div></div>${canEdit&&a.status!=='Approved'?`<button class="btn small primary" data-action="approve-admission" data-id="${esc(a.id)}">Approve & Add Student</button>`:''}</div><details class="admission-details"><summary>View details and documents</summary><div class="grid two"><div>${admissionDetailList(f)}</div><div>${documentList(a.documents||[], canEdit, a.id)}</div></div></details></article>`;}).join('')}</div>`;
  }

  function admissionDetailList(f){
    const labels=[['fullName','Full Name'],['dob','Date of Birth'],['gender','Gender'],['classForAdmission','Class for Admission'],['lastClass','Last Class Attended'],['fatherName','Father Name'],['fatherMobile','Father Mobile'],['motherName','Mother Name'],['motherMobile','Mother Mobile'],['guardianName','Guardian Name'],['guardianContact','Guardian Contact'],['address','Address'],['admissionDate','Date of Admission'],['remarks','Remarks']];
    return `<div class="detail-list">${labels.map(([k,l])=>`<div><span>${l}</span><b>${esc(f[k]||'-')}</b></div>`).join('')}</div>`;
  }

  function documentList(docs, canEdit=false, appId=''){
    return `<div class="doc-list">${(docs||[]).map(d=>`<div class="doc-row"><div><b>${esc(d.label)}</b><span>${esc(d.fileName||'Not uploaded')}</span>${d.fileUrl?`<a class="fine" href="${esc(d.fileUrl)}" target="_blank" rel="noopener">Open document</a>`:''}</div><span class="badge ${d.status==='Verified'?'green':d.status==='Needs Resubmission'?'red':d.fileName?'orange':''}">${esc(d.status||'Pending')}</span>${canEdit?`<div class="doc-actions"><button class="btn tiny" data-action="verify-doc" data-app="${esc(appId)}" data-doc="${esc(d.key)}">Verify</button><button class="btn tiny" data-action="reject-doc" data-app="${esc(appId)}" data-doc="${esc(d.key)}">Reject</button></div>`:''}</div>`).join('')}</div>`;
  }

  function approveAdmission(id){
    const appRec=(state.admissions||[]).find(a=>a.id===id); if(!appRec) return;
    const f=appRec.fields||{};
    const adNo=safe(f.admissionNo).trim() || `FAIS-${new Date().getFullYear()}-${String(state.students.length+1).padStart(4,'0')}`;
    appRec.status='Approved'; appRec.linkedAdNo=adNo;
    if(!state.students.some(s=>String(s.adNo)===String(adNo))){
      const raw={
        'AD NO':adNo,'STUDENTS NAME':f.fullName,'GENDER':f.gender,'ACADEMIC YEAR':'2026-27','CLASS':f.classForAdmission,'PRESENT ADDRESS':f.address,'DOB':f.dob,'RELIGION':f.religion,'CASTE':f.category,'FATHER NAME':f.fatherName,'FATHER OCCUPATION':f.fatherOccupation,'FATHER PHONE':f.fatherMobile,'MOTHER NAME':f.motherName,'MOTHER OCCUPATION':f.motherOccupation,'MOTHER PHONE':f.motherMobile,'GUARDIAN NAME':f.guardianName||f.fatherName||f.motherName,'GUARDIAN PHONE':phoneDigits(f.guardianContact||f.fatherMobile||f.motherMobile),'ADMISSION FEE':f.admissionFee,'ANNUAL FEE':f.annualFee,'TUITION FEE':f.tuitionFee,'BOOKS CHARGE':f.booksCharge,'UNIFORM CHARGE':f.uniformCharge
      };
      state.students.unshift(normalizeStudent(raw,state.students.length));
    }
    toast('Admission approved and student added'); render();
  }

  function renderWebsiteManager(){const w=state.website; return `<div class="grid two"><section class="panel"><div class="panel-head"><h2>Website Content Manager</h2><span class="badge blue">Admin only</span></div><div class="panel-body"><form id="websiteForm" class="cms-form"><h3>Home Page</h3><div class="field"><label>Home title</label><input class="input" name="heroTitle" value="${esc(w.heroTitle)}"></div><div class="field"><label>Home text</label><textarea name="heroText">${esc(w.heroText)}</textarea></div>${websiteImageUpload('Hero image','heroImage',w.heroImage)}<h3>About</h3><div class="field"><label>About title</label><input class="input" name="aboutTitle" value="${esc(w.aboutTitle)}"></div><div class="field"><label>About text</label><textarea name="aboutText">${esc(w.aboutText)}</textarea></div><div class="grid two"><div class="field"><label>Mission</label><textarea name="mission">${esc(w.mission)}</textarea></div><div class="field"><label>Vision</label><textarea name="vision">${esc(w.vision)}</textarea></div></div>${websiteImageUpload('About / Campus image','galleryImage',w.galleryImage)}${websiteImageUpload('Classroom image','classroomImage',w.classroomImage)}<h3>Director & Principal Messages</h3><div class="grid two"><div class="field"><label>Director name</label><input class="input" name="directorName" value="${esc(w.directorName)}"></div><div class="field"><label>Principal name</label><input class="input" name="principalName" value="${esc(w.principalName)}"></div></div>${websiteImageUpload('Director photo','directorPhoto',w.directorPhoto)}<div class="field"><label>Director’s Message</label><textarea name="directorMessage">${esc(w.directorMessage)}</textarea></div>${websiteImageUpload('Principal photo','principalPhoto',w.principalPhoto)}<div class="field"><label>Principal’s Message</label><textarea name="principalMessage">${esc(w.principalMessage)}</textarea></div><h3>Admissions & Contact</h3><div class="field"><label>Admission notice</label><textarea name="admissionsNotice">${esc(w.admissionsNotice)}</textarea></div><div class="grid two"><div class="field"><label>Address</label><input class="input" name="address" value="${esc(w.address)}"></div><div class="field"><label>Phone</label><input class="input" name="phone" value="${esc(w.phone)}"></div></div><div class="field"><label>Email</label><input class="input" name="email" value="${esc(w.email)}"></div><button class="btn primary" type="submit">Save Website Content</button></form></div></section><section class="panel"><div class="panel-head"><h2>Gallery & Public Approval</h2></div><div class="panel-body"><div class="notice">Public website content and images can be updated here. Portal links remain private and are not shown on the public website.</div><h3 style="margin-top:18px">Public Gallery Approval</h3>${momentCards(state.moments.filter(m=>m.status==='pending-public'),true)}</div></section></div>`;}
  function websiteImageUpload(label,target,value){return `<div class="cms-upload-card"><label>${label}</label><div class="cms-image-row"><div class="cms-thumb">${value?`<img src="${esc(value)}" alt="${esc(label)} preview">`:`<span>No image</span>`}</div><div><input class="input" name="${target}" value="${esc(value||'')}" placeholder="Image path / URL"><input class="input cms-file" type="file" accept="image/*" data-upload-target="${target}"></div></div></div>`;}

  function renderReports(){const r=state.user.role; if(r==='parent') return parentExamView(); const income=financeTotal('income'), expense=financeTotal('expense'); const rows=[['Current Due',totalDue()],['Collected',totalPaid()],['Income',income],['Expense',expense],['Balance',income-expense],['Students',state.students.length],['Pending Guardians',guardianGroups().filter(g=>g.due>0).length]]; return `<div class="grid four"><div class="kpi"><div class="kpi-icon">${icons.rupee}</div><p class="label">Current Due</p><p class="value">${money(totalDue())}</p></div><div class="kpi"><div class="kpi-icon">${icons.receipt}</div><p class="label">Collected</p><p class="value">${money(totalPaid())}</p></div><div class="kpi"><div class="kpi-icon">${icons.finance}</div><p class="label">Income</p><p class="value">${money(income)}</p></div><div class="kpi"><div class="kpi-icon">${icons.finance}</div><p class="label">Expenses</p><p class="value">${money(expense)}</p></div></div><section class="panel" style="margin-top:18px"><div class="panel-head"><div><h2>Reports Summary</h2><p class="muted">Reports are for analysis and export only. WhatsApp actions stay in WhatsApp Center and Fee Collection.</p></div><button class="btn small" data-action="export-report">Export Summary CSV</button></div><div class="panel-body"><div class="report-grid">${rows.map(([k,v])=>`<div class="report-card"><span>${esc(k)}</span><b>${typeof v==='number'&&k!=='Students'&&k!=='Pending Guardians'?money(v):esc(v)}</b></div>`).join('')}</div><div style="margin-top:18px">${financeTable(state.finance.slice(0,12))}</div></div></section>`;}
  function renderReceipts(){const kids=currentStudents(); const ads=kids.map(s=>s.adNo); const payments=state.user.role==='parent' ? state.payments.filter(p=>ads.includes(p.adNo)) : state.payments; if(!payments.length) return '<div class="empty">No receipts available yet.</div>'; return `<section class="panel"><div class="panel-head"><h2>Receipts</h2></div><div class="panel-body"><div class="table-wrap"><table class="table"><thead><tr><th>Receipt</th><th>Date</th><th>Student</th><th>Mode</th><th class="num">Amount</th><th>Action</th></tr></thead><tbody>${payments.map(p=>{const s=state.students.find(x=>x.adNo===p.adNo); return `<tr><td class="name">${esc(p.receipt)}</td><td>${esc(p.date)}</td><td>${esc(s?.name||p.adNo)}</td><td>${esc(p.mode)}</td><td class="num">${money(p.amount)}</td><td><button class="btn small" data-action="print-receipt" data-id="${esc(p.id)}">Download</button></td></tr>`;}).join('')}</tbody></table></div></div></section>`;}
  function renderComplaints(){if(state.user.role==='parent') return `<div class="grid two"><section class="panel"><div class="panel-head"><h2>Submit Feedback / Complaint</h2></div><div class="panel-body"><form id="complaintForm"><div class="field"><label>Message to Class Incharge</label><textarea name="message" required placeholder="Write your concern or feedback"></textarea></div><button class="btn primary" type="submit">Submit</button></form></div></section><section class="panel"><div class="panel-head"><h2>My Submitted Feedback</h2></div><div class="panel-body">${complaintList(state.complaints.filter(c=>c.phone===state.user.phone))}</div></section></div>`; return `<section class="panel"><div class="panel-head"><h2>Parent Feedback & Complaints</h2></div><div class="panel-body">${complaintList(state.complaints)}</div></section>`;}
  function complaintList(items){if(!items.length) return '<div class="empty">No feedback submitted.</div>'; return `<div class="table-wrap"><table class="table"><thead><tr><th>Date</th><th>Parent</th><th>Message</th><th>Status</th></tr></thead><tbody>${items.map(c=>`<tr><td>${esc(c.date)}</td><td class="name">${esc(c.parent)}<br><span class="fine">${esc(c.phone)}</span></td><td>${esc(c.message)}</td><td><span class="badge orange">Open</span></td></tr>`).join('')}</tbody></table></div>`;}
  function renderSettings(){const u=state.user; const showData=(u.role==='admin'||u.role==='office'); const drivePanel=showData?renderDriveStorageSettings():''; const dataPanel=showData?renderDataSourceSettings():''; return `<div class="grid"><section class="panel"><div class="panel-head"><h2>Profile & Security</h2></div><div class="panel-body"><div class="grid two"><div class="field"><label>Name</label><input class="input" value="${esc(u.name)}" readonly></div><div class="field"><label>Role</label><input class="input" value="${esc(roleTitle(u.role))}" readonly></div></div><form id="passwordForm" class="security-form"><h3>Change Password</h3><div class="grid three"><div class="field"><label>Current Password</label><input class="input" name="current" type="password"></div><div class="field"><label>New Password</label><input class="input" name="newPassword" type="password"></div><div class="field"><label>Confirm Password</label><input class="input" name="confirm" type="password"></div></div><button class="btn primary" type="submit">Save Security Changes</button></form></div></section>${dataPanel}${drivePanel}</div>`;}
  function renderDataSourceSettings(){return `<section class="panel"><div class="panel-head"><div><h2>Data Source & Google Sheet Sync</h2><p class="muted">Use this only when importing or syncing existing school data. Day-to-day fee collection stays in Fee Collection.</p></div><span class="badge blue">Admin / Office</span></div><div class="panel-body"><h3>Student & Fee Data</h3>${dataImportPanel()}${studentBulkImportPanel()}<h3 style="margin-top:18px">Previous Income / Expense Transactions</h3><div class="grid two"><div class="field"><label>Upload finance CSV</label><input class="input" type="file" id="financeUpload" accept=".csv,text/csv"><small>Use EXPENSE ENTRY, income register or exported finance tabs.</small></div><div class="field"><label>Google Sheet finance CSV link</label><div class="row"><input class="input" id="financeSheetLink" placeholder="Paste published CSV link for transactions"><button class="btn" type="button" data-action="load-finance-sheet">Load</button></div></div></div><div class="notice soft"><b>Data safety:</b> Formula sheets such as Dashboard and Balance Sheet should remain read-only. The portal should write only to entry tabs and safe log tabs.</div></div></section>`;}
  function renderDriveStorageSettings(){
    const d=state.drive||{}; const admin=state.user.role==='admin'; const connected=canUseDrive();
    const ro=admin?'':'readonly';
    return `<section class="panel"><div class="panel-head"><div><h2>Google Drive Storage</h2><p class="muted">Drive stores admission documents, website images, receipts, expense bills and student moments. Google Sheets stores the file links and status.</p></div><span class="badge ${connected?'green':'orange'}">${connected?'Configured':'Not configured'}</span></div><div class="panel-body"><form id="driveForm"><div class="field"><label>Apps Script Web App URL</label><input class="input" name="webAppUrl" value="${esc(d.webAppUrl||'')}" placeholder="https://script.google.com/macros/s/.../exec" ${ro}></div><div class="grid two"><div class="field"><label>Shared Secret / Access Key</label><input class="input" name="secret" value="${esc(d.secret||'')}" placeholder="Optional but recommended" ${ro}></div><div class="field"><label>Main Drive Folder ID</label><input class="input" name="rootFolderId" value="${esc(d.rootFolderId||'')}" placeholder="Folder ID from Google Drive URL" ${ro}></div></div><h3>Folder IDs</h3><div class="grid two"><div class="field"><label>Admissions Documents</label><input class="input" name="admissionsFolderId" value="${esc(d.admissionsFolderId||'')}" ${ro}></div><div class="field"><label>Student Documents</label><input class="input" name="studentDocsFolderId" value="${esc(d.studentDocsFolderId||'')}" ${ro}></div><div class="field"><label>Student Moments</label><input class="input" name="studentMomentsFolderId" value="${esc(d.studentMomentsFolderId||'')}" ${ro}></div><div class="field"><label>Receipts</label><input class="input" name="receiptsFolderId" value="${esc(d.receiptsFolderId||'')}" ${ro}></div><div class="field"><label>Website Images</label><input class="input" name="websiteImagesFolderId" value="${esc(d.websiteImagesFolderId||'')}" ${ro}></div><div class="field"><label>Expense Bills</label><input class="input" name="expenseBillsFolderId" value="${esc(d.expenseBillsFolderId||'')}" ${ro}></div></div><p class="fine">Last test: ${esc(d.lastTest||'Not tested')}</p>${admin?`<div class="row wrap"><button class="btn primary" type="submit">Save Drive Settings</button><button class="btn" type="button" data-action="test-drive">Test Connection</button><button class="btn" type="button" data-action="drive-setup-folders">Create Missing Folders</button></div>`:`<div class="notice">Only Admin can edit storage settings. Office staff can upload documents using the configured Drive connection.</div>`}</form></div></section>`;
  }


  function handleAction(action, el){
    if(action==='lang'){state.lang=state.lang==='en'?'hi':'en'; render(); return;}
    if(action==='public-menu'){const menu=app.querySelector('#publicMobileMenu'); if(menu) menu.classList.toggle('hidden'); return;}
    if(action==='back-public' || action==='public'){state.screen='public'; state.user=null; try{history.replaceState(null,'','index.html');}catch(_){ } render(); return;}
    if(action==='logout'){state.user=null; state.screen='public'; render(); return;}
    if(action==='side'){state.sidebar=!state.sidebar; render(); return;}
    if(action==='load-sheet'){loadSheet(); return;}
    if(action==='test-drive'){testDriveConnection(); return;}
    if(action==='drive-setup-folders'){setupDriveFolders(); return;}
    if(action==='load-student-sheet'){loadStudentSheet(); return;}
    if(action==='load-finance-sheet'){loadFinanceSheet(); return;}
    if(action==='export-campaign'){exportCampaign(); return;}
    if(action==='export-finance'){exportFinance(); return;}
    if(action==='export-report'){exportReport(); return;}
    if(action==='select-payment-guardian'){selectPaymentGuardian(el.dataset.phone||''); return;}
    if(action==='student-profile'){state.selectedStudentId=el.dataset.id; render(); return;}
    if(action==='back-students'){state.selectedStudentId=null; render(); return;}
    if(action==='set-grade'){state.studentGrade=el.dataset.grade||'All'; render(); return;}
    if(action==='approve-admission'){approveAdmission(el.dataset.id); return;}
    if(action==='verify-doc' || action==='reject-doc'){const a=(state.admissions||[]).find(x=>x.id===el.dataset.app); const d=a && (a.documents||[]).find(x=>x.key===el.dataset.doc); if(d){d.status=action==='verify-doc'?'Verified':'Needs Resubmission'; toast(action==='verify-doc'?'Document verified':'Document marked for resubmission'); render();} return;}
    if(action==='approve-moment'){const m=state.moments.find(x=>x.id===el.dataset.id); if(m){m.status='public';m.visibility='public'; state.website.publicEvents.push({title:m.title,date:m.date,description:m.description,image:m.images?.[0]||'assets/gallery.svg'}); toast('Approved for public gallery'); render();} return;}
    if(action==='parent-only'){const m=state.moments.find(x=>x.id===el.dataset.id); if(m){m.status='parent-published';m.visibility='parent'; toast('Kept parent-only'); render();} return;}
    if(action==='toggle-staff'){const s=state.staff.find(x=>x.id===el.dataset.id); if(s){s.active=!s.active; toast('Staff status updated'); render();} return;}
    if(action==='remove-staff'){const s=state.staff.find(x=>x.id===el.dataset.id); if(s && confirm('Remove access for '+s.name+'? Old records will remain safe.')){s.active=false; s.removed=true; toast('Staff access removed'); render();} return;}
    if(action==='toggle-exam'){const ex=state.exams.find(x=>x.id===el.dataset.id); if(ex){ex.status=ex.status==='Open'?'Closed':'Open'; toast('Marks submission '+ex.status.toLowerCase()); render();} return;}
    if(action==='mark-all-present'){app.querySelectorAll('input[value="present"]').forEach(i=>i.checked=true); toast('All students marked present'); return;}
    if(action==='reset-attendance'){app.querySelectorAll('input[value="present"]').forEach(i=>i.checked=true); toast('Attendance reset'); return;}
    if(action==='save-attendance' || action==='submit-attendance'){toast(action==='submit-attendance'?'Attendance submitted to principal':'Attendance saved'); return;}
    if(action==='print-receipt'){downloadReceipt(el.dataset.id||''); return;}
  }

  app.addEventListener('click', (e)=>{
    const viewBtn=e.target.closest('[data-view]');
    const actionBtn=e.target.closest('[data-action]');
    if(viewBtn && !actionBtn){state.view=viewBtn.dataset.view; state.sidebar=false; render(); return;}
    if(actionBtn){e.preventDefault(); handleAction(actionBtn.dataset.action, actionBtn); return;}
  });
  app.addEventListener('submit', async (e)=>{
    if(e.target.id==='loginForm'){e.preventDefault(); login(new FormData(e.target));}
    if(e.target.id==='admissionForm'){await saveAdmissionApplication(e);}
    if(e.target.id==='paymentForm'){e.preventDefault(); savePaymentFromForm(new FormData(e.target));}
    if(e.target.classList && e.target.classList.contains('financeForm')){e.preventDefault(); const fd=new FormData(e.target); const type=safe(fd.get('type'))||'expense'; const amount=parseAmount(fd.get('amount')); if(amount<=0){toast('Enter a valid amount'); return;} const label=type==='income'?'Income':'Expense'; if(!confirm('Confirm '+label+' entry of '+money(amount)+'?')) return; state.finance.unshift({id:'F'+Date.now(),type,date:safe(fd.get('date'))||today(),particular:safe(fd.get('particular')),category:safe(fd.get('category')),amount,mode:safe(fd.get('mode')),enteredBy:state.user?.name||roleTitle(state.user?.role),status:state.user?.role==='office'&&type==='expense'?'Submitted':'Approved'}); toast(label+' entry saved'); render();}
    if(e.target.id==='staffForm'){e.preventDefault(); const fd=new FormData(e.target); state.staff.push({id:'U'+Date.now(),name:safe(fd.get('name')),username:safe(fd.get('username')),password:safe(fd.get('password')),role:safe(fd.get('role')),classes:safe(fd.get('classes')).split(',').map(x=>x.trim()).filter(Boolean),subjects:safe(fd.get('subjects')).split(',').map(x=>x.trim()).filter(Boolean),duties:safe(fd.get('duties')).split(',').map(x=>x.trim()).filter(Boolean),active:true}); toast('Staff account created'); render();}
    if(e.target.id==='examForm'){e.preventDefault(); const fd=new FormData(e.target); state.exams.unshift({id:'E'+Date.now(),name:safe(fd.get('name')),academicYear:safe(fd.get('academicYear'))||'2026-27',status:'Open',startDate:safe(fd.get('startDate'))||today(),deadline:safe(fd.get('deadline')),publishDate:safe(fd.get('publishDate')),classes:safe(fd.get('classes')).split(',').map(x=>x.trim()).filter(Boolean),subjects:safe(fd.get('subjects')).split(',').map(x=>x.trim()).filter(Boolean)}); toast('Exam window opened'); render();}
    if(e.target.id==='marksForm'){e.preventDefault(); const fd=new FormData(e.target); const ex=state.exams.find(x=>x.id===safe(fd.get('examId'))); if(!ex || ex.status!=='Open'){toast('Marks submission is closed for this exam'); return;} state.marks.unshift({id:'MK'+Date.now(),examId:safe(fd.get('examId')),adNo:safe(fd.get('adNo')),subject:safe(fd.get('subject')),marks:parseAmount(fd.get('marks')),max:parseAmount(fd.get('max'))||100,remarks:safe(fd.get('remarks')),enteredBy:state.user?.name||''}); toast('Marks saved'); render();}
    if(e.target.id==='momentForm') await submitMoment(e);
    if(e.target.id==='websiteForm'){e.preventDefault(); const fd=new FormData(e.target); ['heroTitle','heroText','aboutTitle','aboutText','heroImage','galleryImage','classroomImage','achievementImage','directorName','principalName','directorPhoto','principalPhoto','directorMessage','principalMessage','mission','vision','admissionsNotice','address','phone','email'].forEach(k=>state.website[k]=safe(fd.get(k))); toast('Website content saved'); render();}
    if(e.target.id==='driveForm'){e.preventDefault(); saveDriveSettings(new FormData(e.target));}
    if(e.target.id==='complaintForm'){e.preventDefault(); const fd=new FormData(e.target); state.complaints.unshift({id:'C'+Date.now(),parent:state.user.name,phone:state.user.phone,message:safe(fd.get('message')),date:today()}); toast('Feedback submitted'); render();}
    if(e.target.id==='passwordForm'){e.preventDefault(); const fd=new FormData(e.target); if(safe(fd.get('newPassword')) && safe(fd.get('newPassword'))===safe(fd.get('confirm'))){ if(state.user.role==='parent') localStorage.setItem(`falcon_parent_pw_${state.user.phone}`, safe(fd.get('newPassword'))); else {const staff=state.staff.find(s=>s.id===state.user.id); if(staff) staff.password=safe(fd.get('newPassword'));} toast('Password updated'); } else toast('New password and confirmation must match');}
  });
  app.addEventListener('change', async (e)=>{
    if(e.target.id==='csvUpload'){const f=e.target.files[0]; if(f) readCSVFile(f);}
    if(e.target.id==='studentBulkUpload'){const f=e.target.files[0]; if(f) readStudentBulkCSVFile(f);}
    if(e.target.id==='financeUpload'){const f=e.target.files[0]; if(f) readFinanceCSVFile(f);}
    if(e.target.id==='payableColumn'){state.source.payableColumn=e.target.value; toast('Payable column updated'); render();}
    if(e.target.id==='gradeFilter'){state.studentGrade=e.target.value; render();}
    if(e.target.id==='financeRange' || e.target.id==='financeType'){const range=app.querySelector('#financeRange')?.value||'all'; const type=app.querySelector('#financeType')?.value||'all'; const box=app.querySelector('#financeLedgerBox'); if(box) box.innerHTML=financeTable(recentFinance(range,type));}
    if(e.target.matches('[data-upload-target]')){const file=e.target.files&&e.target.files[0]; if(!file) return; const target=e.target.dataset.uploadTarget; try{if(canUseDrive() && (state.user?.role==='admin')){toast('Uploading image to Google Drive...'); const uploaded=await uploadToDrive(file,{folderKey:'websiteImages',category:'Website Image',visibility:'public',relatedId:target}); state.website[target]=uploaded.displayUrl||uploaded.url||uploaded.fileUrl; state.website[target+'DriveFileId']=uploaded.fileId||''; toast('Image uploaded to Google Drive');}else{state.website[target]=await compressImage(file, target.toLowerCase().includes('photo')?360:1100); toast('Image uploaded for local preview');} render();}catch(_){toast('Image upload failed. Check Drive setup or use local preview.');}}
  });
  app.addEventListener('input', (e)=>{if(e.target.id==='studentSearch'){const q=e.target.value.toLowerCase(); app.querySelectorAll('#studentsTable tbody tr').forEach(row=>row.style.display=row.innerText.toLowerCase().includes(q)?'':'none');} if(e.target.id==='paymentGuardianSearch'){updatePaymentGuardianResults(e.target.value);}});

  function saveDriveSettings(fd){
    if(state.user?.role!=='admin'){toast('Only Admin can change Drive settings'); return;}
    ['webAppUrl','secret'].forEach(k=>state.drive[k]=safe(fd.get(k)).trim());
    ['rootFolderId','admissionsFolderId','studentDocsFolderId','studentMomentsFolderId','receiptsFolderId','websiteImagesFolderId','expenseBillsFolderId','staffDocsFolderId'].forEach(k=>state.drive[k]=cleanDriveFolderId(fd.get(k)));
    state.drive.lastTest=state.drive.lastTest||'Not tested';
    toast('Google Drive storage settings saved'); render();
  }
  function cleanDriveFolderId(value){
    const v=safe(value).trim();
    const match=v.match(/\/folders\/([^/?#]+)/);
    if(match) return match[1];
    return v.replace(/^https?:\/\/drive\.google\.com\/drive\/u\/\d+\/folders\//,'').split(/[?#]/)[0].trim();
  }
  function canUseDrive(){const d=state.drive||{}; return !!(safe(d.webAppUrl).trim());}
  function folderIdForKey(key){const d=state.drive||{}; const map={admissions:d.admissionsFolderId,studentDocs:d.studentDocsFolderId,studentMoments:d.studentMomentsFolderId,receipts:d.receiptsFolderId,websiteImages:d.websiteImagesFolderId,expenseBills:d.expenseBillsFolderId,staffDocs:d.staffDocsFolderId}; return cleanDriveFolderId(map[key]||d.rootFolderId||'');}
  async function testDriveConnection(){try{if(!canUseDrive()){toast('Add Apps Script Web App URL first'); return;} toast('Testing Drive connection...'); const out=await callDrive('ping',{rootFolderId:cleanDriveFolderId(state.drive.rootFolderId)}); state.drive.lastTest=(out&&out.ok?'Connected via proxy ':'Response received ')+new Date().toLocaleString(); toast(out&&out.ok?'Drive connector connected':'Drive connector responded'); render();}catch(err){state.drive.lastTest='Failed '+new Date().toLocaleString(); toast((err&&err.message)?err.message:'Drive connection failed. Check Web App URL and permissions.'); render();}}
  async function setupDriveFolders(){try{if(state.user?.role!=='admin'){toast('Only Admin can create folders'); return;} if(!canUseDrive()){toast('Add Apps Script Web App URL first'); return;} toast('Creating Drive folders...'); const out=await callDrive('setupFolders',{rootFolderId:cleanDriveFolderId(state.drive.rootFolderId)}); if(out && out.folders){Object.keys(out.folders).forEach(k=>{state.drive[k]=cleanDriveFolderId(out.folders[k]);}); state.drive.lastTest='Folders ready '+new Date().toLocaleString(); toast('Drive folders created/linked'); render();} else toast('Folder setup did not return folder IDs');}catch(err){toast((err&&err.message)?err.message:'Could not create folders. Check Apps Script permissions.');}}
  async function callDrive(action,payload){
    const d=state.drive||{};
    const body={action, secret:d.secret||'', webAppUrl:d.webAppUrl||'', ...payload};
    const isHosted=location.protocol==='https:' || location.hostname==='localhost' || location.hostname==='127.0.0.1';
    const endpoint=isHosted?'/api/drive':d.webAppUrl;
    const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    const text=await res.text();
    let json;
    try{json=JSON.parse(text);}catch(_){throw new Error('Invalid connector response. The Web App may not be deployed as a public web app.');}
    if(!res.ok || !json.ok) throw new Error(json.error||'Connector error');
    return json;
  }
  function fileToDataPayload(file){return new Promise((resolve,reject)=>{const r=new FileReader(); r.onerror=()=>reject(new Error('Could not read file')); r.onload=()=>{const data=safe(r.result); const base64=data.includes(',')?data.split(',').pop():data; resolve({fileName:file.name,mimeType:file.type||'application/octet-stream',size:file.size||0,contentBase64:base64});}; r.readAsDataURL(file);});}
  async function uploadToDrive(file,opts={}){if(!canUseDrive()) throw new Error('Drive connector not configured'); const payload=await fileToDataPayload(file); const out=await callDrive('uploadFile',{...payload,folderId:folderIdForKey(opts.folderKey),folderKey:opts.folderKey||'',category:opts.category||'Upload',visibility:opts.visibility||'private',relatedId:opts.relatedId||'',pathParts:opts.pathParts||[],meta:{uploadedBy:state.user?.name||'',role:state.user?.role||'',...opts.meta}}); return out.file||out;}
  async function saveAdmissionApplication(e){
    e.preventDefault(); const fd=new FormData(e.target); const fields={};
    ['fullName','dob','bloodGroup','gender','religion','category','familyIdNo','aadhaar','classForAdmission','lastClass','address','fatherName','fatherOccupation','fatherMobile','fatherAadhaar','motherName','motherOccupation','motherMobile','motherAadhaar','guardianName','guardianContact','siblings','siblingExisting','admissionNo','admissionDate','admissionFee','annualFee','tuitionFee','booksCharge','uniformCharge','remarks'].forEach(k=>fields[k]=safe(fd.get(k)));
    const appId='A'+Date.now(); const folderPath=['Admissions','2026-27',fields.classForAdmission||'Unassigned',fields.fullName||appId];
    const documents=[];
    for(const [key,label] of admissionDocTypes()){
      const file=fd.get(key);
      if(file && file.name){
        const doc={key,label,fileName:file.name,size:file.size||0,status:'Received'};
        if(canUseDrive()){
          try{toast(`Uploading ${label} to Drive...`); const uploaded=await uploadToDrive(file,{folderKey:'admissions',category:'Admission Document',visibility:'private',relatedId:appId,pathParts:folderPath,meta:{studentName:fields.fullName,classForAdmission:fields.classForAdmission,documentType:label}}); doc.fileUrl=uploaded.url||uploaded.fileUrl||''; doc.displayUrl=uploaded.displayUrl||''; doc.fileId=uploaded.fileId||'';}
          catch(_){doc.status='Received - Local Only'; doc.error='Drive upload failed';}
        }
        documents.push(doc);
      } else documents.push({key,label,fileName:'',size:0,status:'Pending'});
    }
    state.admissions.unshift({id:appId, status:'Pending Verification', createdAt:today(), linkedAdNo:'', fields, documents});
    toast(canUseDrive()?'Admission saved with Drive document links':'Admission saved locally. Configure Drive to store documents online.'); render();
  }


  function compressImage(file, maxWidth=1100){return new Promise((resolve,reject)=>{if(!file.type || !file.type.startsWith('image/')) return reject(new Error('Not an image')); const reader=new FileReader(); reader.onerror=()=>reject(new Error('Read failed')); reader.onload=()=>{const img=new Image(); img.onerror=()=>reject(new Error('Image load failed')); img.onload=()=>{const scale=Math.min(1,maxWidth/img.width); const w=Math.max(1,Math.round(img.width*scale)); const h=Math.max(1,Math.round(img.height*scale)); const canvas=document.createElement('canvas'); canvas.width=w; canvas.height=h; canvas.getContext('2d').drawImage(img,0,0,w,h); resolve(canvas.toDataURL('image/jpeg',0.76));}; img.src=reader.result;}; reader.readAsDataURL(file);});}
  function readFinanceCSVFile(file){const r=new FileReader(); r.onload=()=>{try{const result=importFinanceRows(parseCSV(r.result), file.name||'Finance CSV'); toast(`${result.added} finance entries imported`); render();}catch(e){toast('Finance import failed: '+e.message);}}; r.onerror=()=>toast('Could not read finance CSV'); r.readAsText(file);}
  async function loadFinanceSheet(){const input=app.querySelector('#financeSheetLink'); const url=input && input.value.trim(); if(!url){toast('Paste a finance CSV link first'); return;} try{const res=await fetch(url); if(!res.ok) throw new Error('Could not fetch finance sheet'); const text=await res.text(); const result=importFinanceRows(parseCSV(text), 'Finance Google Sheet CSV'); toast(`${result.added} finance entries imported from Google Sheet`); render();}catch(_){toast('Finance sheet load failed. Publish the finance tab as CSV and enable access.');}}
  function importFinanceRows(rows, sourceLabel){
    if(rows.length<2) throw new Error('No finance rows found');
    let headerIndex=0; for(let i=0;i<Math.min(10,rows.length);i++){const joined=rows[i].join(' ').toLowerCase(); if(joined.includes('amount') || joined.includes('expense') || joined.includes('income') || joined.includes('particular')){headerIndex=i; break;}}
    const headers=rows[headerIndex].map(h=>safe(h).trim()).filter(Boolean); if(!headers.length) throw new Error('Header row not detected');
    const rawRows=rows.slice(headerIndex+1).map(r=>{const o={}; headers.forEach((h,i)=>o[h]=r[i]||''); return o;}).filter(o=>Object.values(o).some(v=>safe(v).trim()));
    let added=0;
    rawRows.forEach((o,i)=>{const h=names=>getHeader(o,names); const amount=parseAmount(h(['AMOUNT','TOTAL','EXPENSE','INCOME'])); if(!amount) return; const particular=safe(h(['PARTICULAR','ITEM','DETAILS','DESCRIPTION','FEE TYPE']))||`Imported entry ${i+1}`; const category=safe(h(['CATEGORY','FEE TYPE','TYPE']))||'Imported'; const mode=safe(h(['MOP','MODE','PAYMENT MODE']))||'Cash'; const date=safe(h(['DATE','PAID DATE','ENTRY DATE']))||today(); let type=norm(h(['TYPE','ENTRY TYPE']))||''; if(type.includes('expense')||category.toLowerCase().includes('salary')||category.toLowerCase().includes('stationery')) type='expense'; else if(type.includes('income')) type='income'; else type=sourceLabel.toLowerCase().includes('expense')?'expense':'income'; state.finance.unshift({id:'FIMP'+Date.now()+'-'+added,type,date,particular,category,amount,mode,enteredBy:'Imported',status:'Approved'}); added++;});
    if(!added) throw new Error('No valid finance amounts found');
    state.source.lastFinanceSync=new Date().toLocaleString();
    return {added};
  }

  function readStudentBulkCSVFile(file){const r=new FileReader(); r.onload=()=>{try{const result=importStudentDirectory(parseCSV(r.result), file.name || 'CSV upload'); toast(`${result.added} added, ${result.updated} updated in student directory`); render();}catch(e){toast('Student import failed: '+e.message);}}; r.onerror=()=>toast('Could not read student list'); r.readAsText(file);}
  async function loadStudentSheet(){const input=app.querySelector('#studentSheetLink'); const url=input && input.value.trim(); if(!url){toast('Paste a student list CSV link first'); return;} try{const res=await fetch(url); if(!res.ok) throw new Error('Could not fetch student list'); const text=await res.text(); const result=importStudentDirectory(parseCSV(text), 'Google Sheet student CSV'); toast(`${result.added} added, ${result.updated} updated from Google Sheet`); render();}catch(_){toast('Student sheet load failed. Publish the student tab as CSV and enable access.');}}
  function importStudentDirectory(rows, sourceLabel){
    if(rows.length<2) throw new Error('No student rows found');
    let headerIndex=0;
    for(let i=0;i<Math.min(10,rows.length);i++){
      const joined=rows[i].join(' ').toLowerCase();
      if(joined.includes('student') || joined.includes('ad no') || joined.includes('admission') || joined.includes('class') || joined.includes('grade')){headerIndex=i; break;}
    }
    const headers=rows[headerIndex].map(h=>safe(h).trim()).filter(Boolean);
    if(!headers.length) throw new Error('Header row not detected');
    const rawRows=rows.slice(headerIndex+1).map(r=>{const o={}; headers.forEach((h,i)=>o[h]=r[i]||''); return o;}).filter(o=>Object.values(o).some(v=>safe(v).trim()));
    if(!rawRows.length) throw new Error('No student data rows found');
    const imported=rawRows.map((r,i)=>normalizeStudent(r,i)).filter(s=>s.name && s.name!=='Student');
    if(!imported.length) throw new Error('Could not identify student names. Check column headings.');
    const mode=(app.querySelector('#studentImportMode')?.value)||'merge';
    let added=0, updated=0;
    if(mode==='replace'){
      state.students=imported.map((s,i)=>({...s,id:`ST-${s.adNo}-${i}`}));
      added=state.students.length; updated=0;
    } else {
      const byAd=new Map(state.students.map((s,i)=>[String(s.adNo||'').trim(),i]).filter(x=>x[0]));
      const byNameClass=new Map(state.students.map((s,i)=>[norm(s.name+'-'+s.className),i]));
      imported.forEach((s)=>{
        const keyAd=String(s.adNo||'').trim();
        const idx=byAd.has(keyAd) ? byAd.get(keyAd) : byNameClass.get(norm(s.name+'-'+s.className));
        if(idx!==undefined){state.students[idx]={...state.students[idx],...s,id:state.students[idx].id}; updated++;}
        else {state.students.push({...s,id:`ST-${s.adNo}-${Date.now()}-${added}`}); added++;}
      });
    }
    state.headers=[...new Set([...(state.headers||[]),...headers])];
    state.source.type='Student Directory Import';
    state.source.lastSync=new Date().toLocaleString();
    state.source.link=sourceLabel||'';
    return {added,updated};
  }
  function readCSVFile(file){const r=new FileReader(); r.onload=()=>{try{importRows(parseCSV(r.result)); state.source.type='CSV upload'; state.source.lastSync=new Date().toLocaleString(); toast('CSV imported successfully'); render();}catch(e){toast('CSV import failed: '+e.message);}}; r.onerror=()=>toast('Could not read CSV file'); r.readAsText(file);}
  function parseCSV(text){const rows=[]; let row=[],cell='',q=false; for(let i=0;i<text.length;i++){const ch=text[i], nx=text[i+1]; if(ch==='"'){if(q&&nx==='"'){cell+='"'; i++;}else q=!q;} else if(ch===','&&!q){row.push(cell); cell='';} else if((ch==='\n'||ch==='\r')&&!q){if(ch==='\r'&&nx==='\n') i++; row.push(cell); if(row.some(c=>safe(c).trim())) rows.push(row); row=[]; cell='';} else cell+=ch;} row.push(cell); if(row.some(c=>safe(c).trim())) rows.push(row); return rows;}
  function importRows(rows){if(rows.length<2) throw new Error('No data rows found'); let headerIndex=0; for(let i=0;i<Math.min(8,rows.length);i++){const joined=rows[i].join(' ').toLowerCase(); if(joined.includes('student')||joined.includes('ad no')||joined.includes('class')){headerIndex=i; break;}} const headers=rows[headerIndex].map(h=>safe(h).trim()); const data=rows.slice(headerIndex+1).map(r=>{const o={}; headers.forEach((h,i)=>o[h]=r[i]||''); return o;}).filter(o=>Object.values(o).some(v=>safe(v).trim())); state.headers=headers; state.students=data.map(normalizeStudent); state.source.payableColumn=detectPayableColumn();}
  async function loadSheet(){const input=app.querySelector('#sheetLink'); const url=input && input.value.trim(); if(!url){toast('Paste a CSV link first'); return;} try{const res=await fetch(url); if(!res.ok) throw new Error('Could not fetch sheet'); const text=await res.text(); importRows(parseCSV(text)); state.source.type='Google Sheet CSV'; state.source.link=url; state.source.lastSync=new Date().toLocaleString(); toast('Google Sheet loaded'); render();}catch(_){toast('Sheet load failed. Use a published CSV link with access enabled.');}}
  function exportCampaign(){const groups=guardianGroups().filter(g=>g.due>0); const rows=[['Guardian Name','Phone','Children','Amount Due','WhatsApp Link']]; groups.forEach(g=>rows.push([g.guardianName,g.phone,g.children.map(c=>`${c.name} (${c.className})`).join('; '),g.due,whatsappLink(g)])); downloadCSV(rows,'falcon_whatsapp_fee_campaign.csv');}
  function exportFinance(){downloadCSV([['Date','Type','Particular','Category','Amount','Mode'],...state.finance.map(f=>[f.date,f.type,f.particular,f.category,f.amount,f.mode])],'falcon_finance_entries.csv');}
  function exportReport(){downloadCSV([['Metric','Value'],['Current Due',totalDue()],['Collected',totalPaid()],['Income',financeTotal('income')],['Expense',financeTotal('expense')],['Students',state.students.length],['Pending Guardians',guardianGroups().filter(g=>g.due>0).length]],'falcon_report_summary.csv');}
  function downloadCSV(rows,name){const csv=rows.map(r=>r.map(x=>`"${safe(x).replace(/"/g,'""')}"`).join(',')).join('\n'); const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'})); a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
  async function submitMoment(e){e.preventDefault(); const fd=new FormData(e.target); const ids=fd.getAll('studentIds'); if(!ids.length){toast('Select at least one student'); return;} const file=app.querySelector('#momentImage')?.files?.[0]; const className=state.students.find(s=>s.id===ids[0])?.className || state.user.classes[0] || ''; const visibility=safe(fd.get('visibility')); let img='assets/achievement.svg', driveFileId=''; if(file){try{if(canUseDrive()){toast('Uploading student moment to Google Drive...'); const uploaded=await uploadToDrive(file,{folderKey:'studentMoments',category:'Student Moment',visibility:visibility==='public'?'public':'private',relatedId:ids.join(','),pathParts:['Student Moments','2026-27',className],meta:{studentIds:ids.join(','),title:safe(fd.get('title'))}}); img=uploaded.displayUrl||uploaded.url||uploaded.fileUrl||img; driveFileId=uploaded.fileId||'';}else img=await compressImage(file,900);}catch(_){toast('Image upload failed'); return;}} state.moments.unshift({id:'M'+Date.now(),title:safe(fd.get('title')),date:safe(fd.get('date')),type:safe(fd.get('type')),className,studentIds:ids,description:safe(fd.get('description')),visibility,status:visibility==='public'?'pending-public':'parent-published',images:[img],driveFileId,uploadedBy:state.user.name}); toast(visibility==='public'?'Submitted for public approval':'Published to parent portal'); render();}

  render();
})();
