import { useState } from "react";

/* ─────────────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────────────── */
const T = {
  primary:   "#C0392B",
  primaryD:  "#922B21",
  primaryL:  "#FDEDEC",
  navy:      "#0D1F3C",
  navyM:     "#1A3355",
  navyL:     "#254570",
  green:     "#1A7A4A",
  greenL:    "#EAF7F0",
  amber:     "#B7570C",
  amberL:    "#FEF3E2",
  blue:      "#1A56A0",
  blueL:     "#EBF3FD",
  purple:    "#6B3FA0",
  purpleL:   "#F3EEFF",
  gray:      "#5A6B7B",
  grayL:     "#F4F6F8",
  grayXL:    "#EEF1F4",
  border:    "#DDE3EA",
  white:     "#FFFFFF",
  text:      "#1A2637",
};

/* ─────────────────────────────────────────────
   SEED DATA
───────────────────────────────────────────── */
const SEED_OFFERS = [
  { id:1, partnerId:1, partnerName:"Pharmacie Al Shifa", title:"Remise sur médicaments génériques", description:"Valable sur tous les médicaments génériques en stock. Présenter votre QR code en caisse.", type:"percent", discount:"20%", validFrom:"01/01/2025", validTo:"30/06/2025", maxBenef:500, usedCount:142, category:"Santé", shops:[{name:"Agence Anfa",city:"Casablanca",lat:33.589,lng:-7.603},{name:"Agence Maarif",city:"Casablanca",lat:33.580,lng:-7.619}], code:"SHIFA20", logo:"💊", approved:true, active:true },
  { id:2, partnerId:2, partnerName:"Marjane Rabat", title:"Remise courses alimentaires", description:"Sur l'ensemble du rayon alimentaire en magasin.", type:"percent", discount:"15%", validFrom:"01/03/2025", validTo:"31/12/2025", maxBenef:1000, usedCount:89, category:"Grande Surface", shops:[{name:"Marjane Agdal",city:"Rabat",lat:33.991,lng:-6.855}], code:"MARJ15", logo:"🛒", approved:true, active:true },
  { id:3, partnerId:3, partnerName:"ONCF", title:"Billet de train demi-tarif", description:"50% de réduction sur tous les trajets nationaux ONCF pour personnes en situation de handicap.", type:"percent", discount:"50%", validFrom:"01/01/2025", validTo:"31/12/2025", maxBenef:9999, usedCount:310, category:"Transport", shops:[{name:"Gare Casa-Voyageurs",city:"Casablanca",lat:33.591,lng:-7.589},{name:"Gare Rabat-Ville",city:"Rabat",lat:34.013,lng:-6.832}], code:"ONCF50", logo:"🚆", approved:true, active:true },
  { id:4, partnerId:4, partnerName:"Cinéma Megarama", title:"Entrée cinéma gratuite", description:"1 billet acheté = 1 offert pour toute personne en situation de handicap.", type:"buy1get1", discount:"1A=1O", validFrom:"15/03/2025", validTo:"15/06/2025", maxBenef:200, usedCount:67, category:"Culture", shops:[{name:"Megarama Casa",city:"Casablanca",lat:33.594,lng:-7.641}], code:"MEGA1A1O", logo:"🎬", approved:true, active:true },
  { id:5, partnerId:1, partnerName:"Pharmacie Al Shifa", title:"Matériel médical & orthèses", description:"Béquilles, fauteuils roulants, orthèses — remise spéciale PMR.", type:"percent", discount:"15%", validFrom:"01/04/2025", validTo:"30/09/2025", maxBenef:300, usedCount:0, category:"Santé", shops:[{name:"Agence Anfa",city:"Casablanca",lat:33.589,lng:-7.603}], code:"MAT15", logo:"🦽", approved:false, active:false },
  { id:6, partnerId:5, partnerName:"Café Atlas", title:"Café offert", description:"Un café offert par visite pour toute personne en situation de handicap présentant sa carte.", type:"free", discount:"Gratuit", validFrom:"01/05/2025", validTo:"31/08/2025", maxBenef:400, usedCount:0, category:"Restauration", shops:[{name:"Atlas Guéliz",city:"Marrakech",lat:31.631,lng:-7.999}], code:"ATLAS-FREE", logo:"☕", approved:false, active:false },
];

const SEED_PARTNERS = [
  { id:1, name:"Pharmacie Al Shifa", logo:"💊", category:"Santé", city:"Casablanca", email:"contact@alshifa.ma", phone:"+212 522 111 222", description:"Réseau de pharmacies au service de la santé.", status:"active", verified:true, since:"Jan 2024" },
  { id:2, name:"Marjane Holding", logo:"🛒", category:"Grande Surface", city:"Rabat", email:"rse@marjane.ma", phone:"+212 537 333 444", description:"Leader de la grande distribution au Maroc.", status:"active", verified:true, since:"Fév 2024" },
  { id:3, name:"ONCF", logo:"🚆", category:"Transport", city:"National", email:"handicap@oncf.ma", phone:"+212 890 203 040", description:"Réseau ferroviaire national marocain.", status:"active", verified:true, since:"Mar 2024" },
  { id:4, name:"Cinéma Megarama", logo:"🎬", category:"Culture", city:"Casablanca", email:"info@megarama.ma", phone:"+212 522 456 789", description:"Réseau de cinémas multiplexe.", status:"active", verified:true, since:"Avr 2024" },
  { id:5, name:"Café Atlas", logo:"☕", category:"Restauration", city:"Marrakech", email:"atlas@cafe.ma", phone:"+212 524 112 233", description:"Café traditionnel marocain.", status:"pending", verified:false, since:"Mai 2024" },
  { id:6, name:"CTM Transport", logo:"🚌", category:"Transport", city:"National", email:"ctm@ctm.ma", phone:"+212 522 778 899", description:"Réseau national de bus interurbains.", status:"pending", verified:false, since:"Jun 2024" },
];

const SEED_USERS = [
  { id:1, name:"Fatima Zahra Benali", email:"fz.benali@gmail.com", phone:"+212 661 111 222", handicapType:"Moteur", city:"Casablanca", cardId:"MA-H-2024-08834", cardFile:"carte_handicap_fz.pdf", joined:"Jan 2024", status:"active", savings:1240, history:[1,3,2] },
  { id:2, name:"Youssef El Amrani", email:"youssef.amrani@outlook.com", phone:"+212 662 333 444", handicapType:"Visuel", city:"Rabat", cardId:"MA-H-2024-09120", cardFile:"carte_handicap_ya.pdf", joined:"Fév 2024", status:"active", savings:870, history:[3,4] },
  { id:3, name:"Khadija Tazi", email:"k.tazi@gmail.com", phone:"+212 663 555 666", handicapType:"Auditif", city:"Fès", cardId:"MA-H-2024-09445", cardFile:"carte_handicap_kt.pdf", joined:"Mar 2024", status:"active", savings:340, history:[2] },
  { id:4, name:"Hassan Moussaoui", email:"hassan.m@yahoo.fr", phone:"+212 664 777 888", handicapType:"Mental", city:"Marrakech", cardId:"", cardFile:"carte_handicap_hm_pending.pdf", joined:"Mai 2024", status:"pending", savings:0, history:[] },
  { id:5, name:"Amina Chraibi", email:"amina.c@gmail.com", phone:"+212 665 999 000", handicapType:"Moteur", city:"Tanger", cardId:"", cardFile:"carte_handicap_ac.pdf", joined:"Jun 2024", status:"pending", savings:0, history:[] },
];

const SEED_NOTIFS = [
  { id:1, title:"Nouvelle offre ONCF", body:"Profitez de 50% sur tous vos billets de train.", date:"15/05/2025", target:"all", sent:true },
  { id:2, title:"Offre cinéma limitée", body:"1 billet acheté = 1 offert au Megarama jusqu'au 15/06.", date:"01/04/2025", target:"all", sent:true },
];

const OFFER_TYPES = ["Pourcentage (%)","Montant fixe (DH)","Gratuité","1 Acheté = 1 Offert","Programme fidélité"];
const CATEGORIES  = ["Santé","Transport","Grande Surface","Culture","Mode","Restauration","Hôtellerie","Sport"];
const HANDICAP_TYPES = ["Moteur","Visuel","Auditif","Mental","Polyhandicap","Autre"];

/* ─────────────────────────────────────────────
   MINI QR
───────────────────────────────────────────── */
function QR({ value, size = 120 }) {
  const cells = 21, cell = size / cells, dots = [];
  for (let r = 0; r < cells; r++) for (let c = 0; c < cells; c++) {
    const finder = (r<7&&c<7)||(r<7&&c>=cells-7)||(r>=cells-7&&c<7);
    const data = !finder && ((r*3+c*7+(value.charCodeAt((r+c)%value.length)||0))%3!==0);
    if (finder||data) dots.push(<rect key={`${r}${c}`} x={c*cell} y={r*cell} width={cell-.5} height={cell-.5} fill={finder?"#C0392B":"#0D1F3C"} rx={.5}/>);
  }
  return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}><rect width={size} height={size} fill="white" rx={6}/>{dots}</svg>;
}

/* ─────────────────────────────────────────────
   SHARED COMPONENTS
───────────────────────────────────────────── */
const Tag = ({color=T.gray, bg, children, sm}) => (
  <span style={{background:bg||color+"1A",color,borderRadius:20,padding:sm?"2px 8px":"4px 12px",fontSize:sm?10:11,fontWeight:700,display:"inline-block",whiteSpace:"nowrap"}}>{children}</span>
);
const Btn = ({onClick,variant="default",full,sm,disabled,children}) => {
  const styles = {
    primary:  {bg:T.primary,   color:"white", border:"none"},
    navy:     {bg:T.navy,      color:"white", border:"none"},
    danger:   {bg:"#C0392B",   color:"white", border:"none"},
    success:  {bg:T.green,     color:"white", border:"none"},
    outline:  {bg:"transparent",color:T.navy, border:`1.5px solid ${T.navy}`},
    ghost:    {bg:T.grayXL,    color:T.text,  border:"none"},
    default:  {bg:T.grayXL,    color:T.text,  border:"none"},
  }[variant]||{bg:T.grayXL,color:T.text,border:"none"};
  return <button onClick={onClick} disabled={disabled} style={{background:styles.bg,color:styles.color,border:styles.border,borderRadius:10,padding:sm?"7px 13px":"11px 20px",fontWeight:700,fontSize:sm?12:13,cursor:disabled?"not-allowed":"pointer",width:full?"100%":"auto",opacity:disabled?.5:1,fontFamily:"inherit",transition:"opacity .15s"}}>{children}</button>;
};
const Field = ({label,value,onChange,placeholder,type="text",textarea,required}) => (
  <div style={{marginBottom:13}}>
    {label&&<div style={{fontSize:11,fontWeight:700,color:T.navyM,marginBottom:5,textTransform:"uppercase",letterSpacing:.4}}>{label}{required&&<span style={{color:T.primary}}> *</span>}</div>}
    {textarea
      ?<textarea value={value} onChange={onChange} placeholder={placeholder} rows={3} style={{width:"100%",borderRadius:9,border:`1.5px solid ${T.border}`,padding:"9px 11px",fontSize:13,fontFamily:"inherit",outline:"none",resize:"none",boxSizing:"border-box"}}/>
      :<input type={type} value={value} onChange={onChange} placeholder={placeholder} style={{width:"100%",borderRadius:9,border:`1.5px solid ${T.border}`,padding:"9px 11px",fontSize:13,fontFamily:"inherit",outline:"none",boxSizing:"border-box"}}/>}
  </div>
);
const Sel = ({label,value,onChange,options,required}) => (
  <div style={{marginBottom:13}}>
    {label&&<div style={{fontSize:11,fontWeight:700,color:T.navyM,marginBottom:5,textTransform:"uppercase",letterSpacing:.4}}>{label}{required&&<span style={{color:T.primary}}> *</span>}</div>}
    <select value={value} onChange={onChange} style={{width:"100%",borderRadius:9,border:`1.5px solid ${T.border}`,padding:"9px 11px",fontSize:13,fontFamily:"inherit",outline:"none",background:"white",boxSizing:"border-box"}}>
      {options.map(o=><option key={o}>{o}</option>)}
    </select>
  </div>
);
const Card = ({children,style}) => (
  <div style={{background:T.white,borderRadius:14,padding:18,boxShadow:"0 1px 6px rgba(13,31,60,.08)",marginBottom:12,...style}}>{children}</div>
);
const Stat = ({icon,value,label,color=T.navy}) => (
  <div style={{background:T.white,borderRadius:14,padding:"16px 12px",flex:1,boxShadow:"0 1px 6px rgba(13,31,60,.08)",textAlign:"center",minWidth:0}}>
    <div style={{fontSize:20,marginBottom:5}}>{icon}</div>
    <div style={{fontSize:19,fontWeight:900,color,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{value}</div>
    <div style={{fontSize:9,color:T.gray,fontWeight:700,marginTop:2,letterSpacing:.4,textTransform:"uppercase"}}>{label}</div>
  </div>
);
const Divider = () => <div style={{height:1,background:T.grayXL,margin:"10px 0"}}/>;
const SectionTitle = ({children}) => <div style={{fontWeight:800,fontSize:14,color:T.navy,marginBottom:12,marginTop:4}}>{children}</div>;
const Alert = ({type="info",children}) => {
  const cfg={info:{bg:T.blueL,color:T.blue,icon:"ℹ️"},warning:{bg:T.amberL,color:T.amber,icon:"⚠️"},success:{bg:T.greenL,color:T.green,icon:"✅"},error:{bg:T.primaryL,color:T.primary,icon:"❌"}}[type];
  return <div style={{background:cfg.bg,color:cfg.color,borderRadius:10,padding:"10px 13px",fontSize:12,fontWeight:600,marginBottom:12,display:"flex",gap:8,alignItems:"flex-start"}}><span>{cfg.icon}</span><span>{children}</span></div>;
};

/* ─────────────────────────────────────────────
   PHONE SHELL (User)
───────────────────────────────────────────── */
const Phone = ({children}) => (
  <div style={{width:385,minHeight:820,background:T.grayL,borderRadius:44,overflow:"hidden",boxShadow:"0 40px 80px rgba(0,0,0,.42), 0 0 0 10px #0D1F3C, 0 0 0 13px #1A3355",display:"flex",flexDirection:"column",fontFamily:"'Segoe UI',system-ui,sans-serif",position:"relative"}}>
    <div style={{background:T.navy,padding:"12px 26px 8px",display:"flex",justifyContent:"space-between",color:"white",fontSize:10,fontWeight:700,flexShrink:0}}>
      <span>9:41</span><span>▋▋▋ WiFi 🔋</span>
    </div>
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>{children}</div>
  </div>
);

/* ─────────────────────────────────────────────
   DESKTOP SHELL (Partner / Admin)
───────────────────────────────────────────── */
const Desktop = ({sidebar,children,title,subtitle,topRight}) => (
  <div style={{width:1090,minHeight:700,background:T.grayL,borderRadius:18,boxShadow:"0 40px 80px rgba(0,0,0,.38)",overflow:"hidden",display:"flex",fontFamily:"'Segoe UI',system-ui,sans-serif"}}>
    {sidebar}
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",minWidth:0}}>
      <div style={{background:T.white,padding:"17px 26px",borderBottom:`1px solid ${T.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",flexShrink:0}}>
        <div><div style={{fontSize:17,fontWeight:800,color:T.navy}}>{title}</div>{subtitle&&<div style={{fontSize:11,color:T.gray,marginTop:1}}>{subtitle}</div>}</div>
        {topRight}
      </div>
      <div style={{flex:1,overflowY:"auto",padding:26}}>{children}</div>
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════════════
   SPACE 1 — USER (MOBILE)
   Flux: Inscription → carte handicap → validation admin → offres → QR → historique
═══════════════════════════════════════════════════════════ */
function UserApp({allOffers,setAllOffers,appState,setAppState}) {
  const [screen,setScreen]   = useState("login");
  const [user,setUser]       = useState(null);
  const [selected,setSel]    = useState(null);
  const [showQR,setShowQR]   = useState(false);
  const [loginForm,setLF]    = useState({email:"",password:""});
  const [regForm,setRF]      = useState({name:"",email:"",phone:"",password:"",handicapType:HANDICAP_TYPES[0],city:"",cardUploaded:false});

  const approvedOffers = allOffers.filter(o=>o.approved&&o.active);
  const myHistory = user ? (user.history||[]).map(id=>allOffers.find(o=>o.id===id)).filter(Boolean) : [];

  const doLogin = () => {
    const found = appState.users.find(u=>u.email===loginForm.email&&u.status==="active");
    if(found){setUser(found);setScreen("home");}
    else if(appState.users.find(u=>u.email===loginForm.email&&u.status==="pending")){setScreen("pending");}
    else{setScreen("login_error");}
  };
  const doRegister = () => {
    if(!regForm.name||!regForm.email||!regForm.cardUploaded) return;
    const newUser={id:Date.now(),name:regForm.name,email:regForm.email,phone:regForm.phone,handicapType:regForm.handicapType,city:regForm.city,cardId:"",cardFile:"carte_en_attente.pdf",joined:"2025",status:"pending",savings:0,history:[]};
    setAppState(s=>({...s,users:[...s.users,newUser]}));
    setScreen("reg_success");
  };

  /* ── PhoneHeader ── */
  const PH = ({title,sub,back,backScreen}) => (
    <div style={{background:`linear-gradient(135deg,${T.navy} 0%,${T.navyL} 100%)`,padding:"16px 18px 18px",color:"white",flexShrink:0}}>
      {back&&<div onClick={()=>{setSel(null);setScreen(backScreen||"home");}} style={{fontSize:11,opacity:.65,cursor:"pointer",marginBottom:7}}>← Retour</div>}
      <div style={{fontSize:18,fontWeight:900}}>{title}</div>
      {sub&&<div style={{fontSize:11,opacity:.65,marginTop:2}}>{sub}</div>}
    </div>
  );

  /* ── NavBar ── */
  const Nav = () => (
    <div style={{background:T.white,borderTop:`1px solid ${T.border}`,display:"flex",padding:"7px 0 14px",flexShrink:0,boxShadow:"0 -3px 14px rgba(13,31,60,.08)"}}>
      {[["🏠","home","Accueil"],["🎁","offers","Offres"],["❤️","history","Historique"],["🔔","notifs","Notifs"],["👤","profile","Profil"]].map(([ic,sc,lb])=>(
        <div key={sc} onClick={()=>{setScreen(sc);setSel(null);setShowQR(false);}} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,cursor:"pointer",color:screen===sc?T.primary:T.gray}}>
          <span style={{fontSize:19}}>{ic}</span>
          <span style={{fontSize:9,fontWeight:screen===sc?700:500}}>{lb}</span>
        </div>
      ))}
    </div>
  );

  /* ── LOGIN ── */
  if(screen==="login"||screen==="login_error") return (
    <Phone>
      <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",justifyContent:"center",padding:"32px 24px"}}>
        <div style={{textAlign:"center",marginBottom:32}}>
          <div style={{fontSize:48,marginBottom:8}}>♿</div>
          <div style={{fontSize:26,fontWeight:900,color:T.navy}}>Wusul</div>
          <div style={{fontSize:12,color:T.gray,marginTop:4}}>Votre accès aux remises</div>
        </div>
        {screen==="login_error"&&<Alert type="error">Email introuvable ou compte non activé.</Alert>}
        <Field label="Email" value={loginForm.email} onChange={e=>setLF(f=>({...f,email:e.target.value}))} placeholder="votre@email.ma" required/>
        <Field label="Mot de passe" type="password" value={loginForm.password} onChange={e=>setLF(f=>({...f,password:e.target.value}))} placeholder="••••••••" required/>
        <div style={{marginBottom:16}}><Btn full variant="primary" onClick={doLogin}>Se connecter</Btn></div>
        <div style={{textAlign:"center",fontSize:12,color:T.gray}}>Pas encore de compte ? <span onClick={()=>setScreen("register")} style={{color:T.primary,fontWeight:700,cursor:"pointer"}}>S'inscrire</span></div>
        {/* Demo shortcut */}
        <div style={{marginTop:20,padding:12,background:T.blueL,borderRadius:10,fontSize:11,color:T.blue}}>
          <b>Démo rapide :</b> entrez un email et cliquez Se connecter pour accéder directement — ou utilisez <b>fz.benali@gmail.com</b> pour un compte actif.
        </div>
        <div style={{height:8}}/>
        <Btn full variant="ghost" onClick={()=>{setLF({email:"fz.benali@gmail.com",password:"demo"});}}>Remplir le compte démo</Btn>
      </div>
    </Phone>
  );

  /* ── REGISTER ── */
  if(screen==="register") return (
    <Phone>
      <PH title="Créer un compte" sub="Étape 1/2 — Informations personnelles" backScreen="login"/>
      <div style={{flex:1,overflowY:"auto",padding:"16px 18px 30px"}}>
        <Alert type="info">Votre compte sera activé après validation de votre carte de handicap par l'administrateur.</Alert>
        <Field label="Nom complet" value={regForm.name} onChange={e=>setRF(f=>({...f,name:e.target.value}))} placeholder="Prénom Nom" required/>
        <Field label="Email" value={regForm.email} onChange={e=>setRF(f=>({...f,email:e.target.value}))} placeholder="votre@email.ma" required/>
        <Field label="Téléphone" value={regForm.phone} onChange={e=>setRF(f=>({...f,phone:e.target.value}))} placeholder="+212 6XX XXX XXX"/>
        <Field label="Ville" value={regForm.city} onChange={e=>setRF(f=>({...f,city:e.target.value}))} placeholder="Casablanca"/>
        <Sel label="Type de handicap" value={regForm.handicapType} onChange={e=>setRF(f=>({...f,handicapType:e.target.value}))} options={HANDICAP_TYPES} required/>
        <Divider/>
        <SectionTitle>📄 Carte de handicap (obligatoire)</SectionTitle>
        <div onClick={()=>setRF(f=>({...f,cardUploaded:true}))} style={{border:`2px dashed ${regForm.cardUploaded?T.green:T.border}`,borderRadius:12,padding:"20px",textAlign:"center",cursor:"pointer",background:regForm.cardUploaded?T.greenL:T.grayL,marginBottom:14}}>
          {regForm.cardUploaded?<><div style={{fontSize:28,marginBottom:6}}>✅</div><div style={{fontWeight:700,color:T.green,fontSize:13}}>Carte téléversée</div></>:<><div style={{fontSize:28,marginBottom:6}}>📎</div><div style={{fontWeight:600,color:T.gray,fontSize:13}}>Appuyer pour joindre votre carte</div><div style={{fontSize:11,color:T.gray,marginTop:4}}>JPEG, PNG ou PDF — max 5 Mo</div></>}
        </div>
        <Btn full variant="primary" onClick={doRegister} disabled={!regForm.name||!regForm.email||!regForm.cardUploaded}>Soumettre l'inscription</Btn>
      </div>
    </Phone>
  );

  if(screen==="reg_success") return (
    <Phone>
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:32,textAlign:"center"}}>
        <div style={{fontSize:56,marginBottom:16}}>📬</div>
        <div style={{fontSize:20,fontWeight:900,color:T.navy,marginBottom:10}}>Inscription envoyée !</div>
        <div style={{fontSize:13,color:T.gray,lineHeight:1.7,marginBottom:28}}>Votre dossier est en cours de vérification par l'administrateur. Vous recevrez une notification dès l'activation de votre compte.</div>
        <Btn variant="primary" onClick={()=>setScreen("login")}>Retour à la connexion</Btn>
      </div>
    </Phone>
  );

  if(screen==="pending") return (
    <Phone>
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:32,textAlign:"center"}}>
        <div style={{fontSize:56,marginBottom:16}}>⏳</div>
        <div style={{fontSize:19,fontWeight:900,color:T.navy,marginBottom:10}}>Compte en cours de validation</div>
        <div style={{fontSize:13,color:T.gray,lineHeight:1.7,marginBottom:28}}>L'administrateur examine votre dossier. Vous serez notifié(e) par email dès l'activation.</div>
        <Btn variant="ghost" onClick={()=>setScreen("login")}>Retour</Btn>
      </div>
    </Phone>
  );

  /* ── OFFER DETAIL ── */
  if(selected) return (
    <Phone>
      <PH title={selected.title} sub={selected.category+" · "+selected.partnerName}/>
      <div style={{flex:1,overflowY:"auto",padding:"16px 16px 90px"}}>
        <div style={{background:`linear-gradient(135deg,${T.primary},${T.primaryD})`,borderRadius:18,padding:"22px 20px",color:"white",textAlign:"center",marginBottom:14}}>
          <div style={{fontSize:46,fontWeight:900}}>{selected.discount}</div>
          <div style={{opacity:.85,fontSize:13}}>de réduction</div>
          <div style={{marginTop:10,opacity:.75,fontSize:11}}>{selected.type==="buy1get1"?"1 Acheté = 1 Offert":selected.type==="free"?"Gratuit":"Remise directe"}</div>
        </div>
        <Card>
          <SectionTitle>📋 Description</SectionTitle>
          <p style={{fontSize:13,color:T.gray,lineHeight:1.65,margin:0}}>{selected.description}</p>
        </Card>
        <Card>
          <SectionTitle>ℹ️ Conditions</SectionTitle>
          {[["Valide du",selected.validFrom+" au "+selected.validTo],["Bénéficiaires max",selected.maxBenef],["Déjà utilisé",selected.usedCount+" fois"],["Code",selected.code]].map(([l,v])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:`1px solid ${T.grayXL}`}}>
              <span style={{fontSize:12,color:T.gray}}>{l}</span>
              <span style={{fontSize:12,fontWeight:700,color:T.navy}}>{v}</span>
            </div>
          ))}
        </Card>
        <Card>
          <SectionTitle>📍 Magasins participants</SectionTitle>
          {selected.shops.map((s,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:`1px solid ${T.grayXL}`}}>
              <span style={{fontSize:16}}>📍</span>
              <div><div style={{fontWeight:600,fontSize:13}}>{s.name}</div><div style={{fontSize:11,color:T.gray}}>{s.city}</div></div>
            </div>
          ))}
        </Card>
        {showQR?(
          <Card style={{textAlign:"center"}}>
            <SectionTitle>🔲 Votre QR Code</SectionTitle>
            <div style={{display:"flex",justifyContent:"center",marginBottom:12}}><QR value={user.cardId||"DEMO-"+user.id} size={145}/></div>
            <div style={{background:T.primaryL,borderRadius:10,padding:"8px 14px",display:"inline-block",marginBottom:8}}>
              <span style={{fontWeight:900,color:T.primary,fontSize:17,letterSpacing:3}}>{selected.code}</span>
            </div>
            <div style={{fontSize:11,color:T.gray}}>Présentez ce QR code en caisse chez le partenaire</div>
          </Card>
        ):(
          <Btn full variant="primary" onClick={()=>setShowQR(true)}>🎟️ Activer l'offre — Afficher QR Code</Btn>
        )}
      </div>
      <Nav/>
    </Phone>
  );

  /* ── HOME ── */
  if(screen==="home") return (
    <Phone>
      <div style={{background:`linear-gradient(135deg,${T.navy} 0%,${T.navyL} 100%)`,padding:"16px 18px 20px",color:"white",flexShrink:0}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <div><div style={{fontSize:11,opacity:.65}}>Bonjour 👋</div><div style={{fontSize:20,fontWeight:900}}>{user?.name.split(" ")[0]}</div></div>
          <div style={{width:40,height:40,borderRadius:"50%",background:"rgba(255,255,255,.12)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>♿</div>
        </div>
        <div style={{background:"rgba(255,255,255,.1)",borderRadius:13,padding:14}}>
          <div style={{fontSize:11,opacity:.65}}>Économies totales</div>
          <div style={{fontSize:28,fontWeight:900,marginTop:2}}>{user?.savings} <span style={{fontSize:13}}>DH</span></div>
          <div style={{display:"flex",gap:18,marginTop:8}}>
            <div><div style={{fontWeight:800,fontSize:14}}>{user?.history?.length||0}</div><div style={{fontSize:9,opacity:.65}}>Offres utilisées</div></div>
            <div style={{width:1,background:"rgba(255,255,255,.2)"}}/>
            <div><div style={{fontWeight:800,fontSize:14}}>{approvedOffers.length}</div><div style={{fontSize:9,opacity:.65}}>Offres actives</div></div>
            <div style={{width:1,background:"rgba(255,255,255,.2)"}}/>
            <div><div style={{fontWeight:800,fontSize:14}}>{SEED_PARTNERS.filter(p=>p.status==="active").length}</div><div style={{fontSize:9,opacity:.65}}>Partenaires</div></div>
          </div>
        </div>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"14px 15px 90px"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:18}}>
          {[["💳","Ma Carte","card",T.primaryL,T.primary],["🎁","Offres","offers",T.blueL,T.blue],["📜","Historique","history",T.greenL,T.green],["🔔","Notifications","notifs",T.amberL,T.amber]].map(([ic,lb,sc,bg,ac])=>(
            <div key={sc} onClick={()=>setScreen(sc)} style={{background:bg,borderRadius:13,padding:13,cursor:"pointer",boxShadow:"0 1px 5px rgba(0,0,0,.05)"}}>
              <div style={{fontSize:24,marginBottom:7}}>{ic}</div>
              <div style={{fontWeight:700,fontSize:12,color:T.navy}}>{lb}</div>
              <div style={{fontSize:10,color:ac,fontWeight:600,marginTop:2}}>Accéder →</div>
            </div>
          ))}
        </div>
        <SectionTitle>🔥 Offres récentes</SectionTitle>
        {approvedOffers.slice(0,4).map(o=>(
          <div key={o.id} onClick={()=>{setSel(o);setShowQR(false);}} style={{background:T.white,borderRadius:13,padding:13,marginBottom:9,display:"flex",gap:10,alignItems:"center",boxShadow:"0 1px 5px rgba(0,0,0,.06)",cursor:"pointer"}}>
            <div style={{width:44,height:44,borderRadius:11,background:T.primaryL,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{o.logo}</div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontWeight:700,fontSize:12,color:T.navy,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{o.title}</div>
              <div style={{fontSize:10,color:T.gray,marginTop:2}}>{o.partnerName} · Exp: {o.validTo}</div>
            </div>
            <div style={{fontWeight:900,fontSize:17,color:T.primary,flexShrink:0}}>{o.discount}</div>
          </div>
        ))}
      </div>
      <Nav/>
    </Phone>
  );

  /* ── CARD ── */
  if(screen==="card") return (
    <Phone>
      <PH title="Ma Carte Handicap" sub="Carte Nationale Numérique"/>
      <div style={{flex:1,overflowY:"auto",padding:"16px 16px 90px"}}>
        <div style={{background:`linear-gradient(135deg,${T.primary} 0%,#7B241C 100%)`,borderRadius:20,padding:22,color:"white",marginBottom:16,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",top:-25,right:-25,width:100,height:100,borderRadius:"50%",background:"rgba(255,255,255,.06)"}}/>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:24}}>
            <div><div style={{fontSize:9,opacity:.65,letterSpacing:1}}>ROYAUME DU MAROC</div><div style={{fontWeight:700,fontSize:11,marginTop:2}}>Carte Nationale de Handicap</div></div>
            <span style={{fontSize:28}}>♿</span>
          </div>
          <div style={{fontSize:10,opacity:.65,marginBottom:2}}>N° CARTE</div>
          <div style={{fontWeight:900,fontSize:15,letterSpacing:2,marginBottom:18}}>{user?.cardId||"En attente de validation"}</div>
          <div style={{display:"flex",justifyContent:"space-between"}}>
            <div><div style={{fontSize:9,opacity:.65}}>TITULAIRE</div><div style={{fontWeight:700,fontSize:13}}>{user?.name}</div><div style={{fontSize:10,opacity:.8}}>{user?.handicapType}</div></div>
            <div style={{textAlign:"right"}}><div style={{fontSize:9,opacity:.65}}>VALIDE</div><div style={{fontWeight:700,fontSize:12}}>31/12/2025</div></div>
          </div>
        </div>
        <Card style={{textAlign:"center"}}>
          <SectionTitle>🔲 QR Code de validation</SectionTitle>
          <div style={{display:"flex",justifyContent:"center",marginBottom:10}}><QR value={user?.cardId||"DEMO"} size={138}/></div>
          <div style={{fontSize:11,color:T.gray}}>Présentez ce code au partenaire pour valider votre remise</div>
        </Card>
        <div style={{display:"flex",gap:10}}>
          <Stat icon="💰" value={`${user?.savings} DH`} label="Économisés" color={T.green}/>
          <Stat icon="🎟️" value={user?.history?.length||0} label="Offres utilisées" color={T.primary}/>
        </div>
      </div>
      <Nav/>
    </Phone>
  );

  /* ── OFFERS ── */
  if(screen==="offers") return (
    <Phone>
      <PH title="Toutes les Offres" sub={`${approvedOffers.length} offres disponibles`}/>
      <div style={{flex:1,overflowY:"auto",padding:"14px 15px 90px"}}>
        {approvedOffers.map(o=>(
          <div key={o.id} onClick={()=>{setSel(o);setShowQR(false);}} style={{background:T.white,borderRadius:13,padding:13,marginBottom:10,cursor:"pointer",boxShadow:"0 1px 5px rgba(0,0,0,.06)"}}>
            <div style={{display:"flex",gap:11,alignItems:"center"}}>
              <div style={{width:46,height:46,borderRadius:12,background:T.primaryL,display:"flex",alignItems:"center",justifyContent:"center",fontSize:23,flexShrink:0}}>{o.logo}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:700,fontSize:13,color:T.navy,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{o.title}</div>
                <div style={{fontSize:10,color:T.gray,marginTop:2}}>{o.partnerName}</div>
                <div style={{display:"flex",gap:5,marginTop:5,flexWrap:"wrap"}}>
                  <Tag color={T.blue} sm>{o.category}</Tag>
                  <Tag color={T.gray} sm>Exp: {o.validTo}</Tag>
                </div>
              </div>
              <div style={{fontWeight:900,fontSize:18,color:T.primary,flexShrink:0}}>{o.discount}</div>
            </div>
          </div>
        ))}
      </div>
      <Nav/>
    </Phone>
  );

  /* ── HISTORY ── */
  if(screen==="history") return (
    <Phone>
      <PH title="Historique" sub={`${myHistory.length} offre(s) utilisée(s)`}/>
      <div style={{flex:1,overflowY:"auto",padding:"14px 15px 90px"}}>
        {myHistory.length===0&&<div style={{textAlign:"center",color:T.gray,marginTop:50,fontSize:13}}>Aucune offre utilisée pour le moment.</div>}
        {myHistory.map((o,i)=>(
          <div key={i} style={{background:T.white,borderRadius:13,padding:13,marginBottom:9,display:"flex",gap:11,alignItems:"center",boxShadow:"0 1px 5px rgba(0,0,0,.05)"}}>
            <div style={{width:44,height:44,borderRadius:11,background:T.greenL,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{o.logo}</div>
            <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13,color:T.navy}}>{o.title}</div><div style={{fontSize:10,color:T.gray,marginTop:2}}>{o.partnerName}</div></div>
            <Tag color={T.green} sm>✅ Utilisée</Tag>
          </div>
        ))}
      </div>
      <Nav/>
    </Phone>
  );

  /* ── NOTIFS ── */
  if(screen==="notifs") return (
    <Phone>
      <PH title="Notifications" sub={`${SEED_NOTIFS.length} notification(s)`}/>
      <div style={{flex:1,overflowY:"auto",padding:"14px 15px 90px"}}>
        {SEED_NOTIFS.map(n=>(
          <Card key={n.id}>
            <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
              <span style={{fontSize:22}}>🔔</span>
              <div><div style={{fontWeight:700,fontSize:13,color:T.navy}}>{n.title}</div><div style={{fontSize:12,color:T.gray,marginTop:4,lineHeight:1.5}}>{n.body}</div><div style={{fontSize:10,color:T.gray,marginTop:6}}>📅 {n.date}</div></div>
            </div>
          </Card>
        ))}
      </div>
      <Nav/>
    </Phone>
  );

  /* ── PROFILE ── */
  return (
    <Phone>
      <PH title="Mon Profil"/>
      <div style={{flex:1,overflowY:"auto",padding:"14px 15px 90px"}}>
        <div style={{textAlign:"center",marginBottom:20}}>
          <div style={{width:72,height:72,borderRadius:"50%",background:`linear-gradient(135deg,${T.primary},${T.primaryD})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,color:"white",margin:"0 auto 10px"}}>♿</div>
          <div style={{fontWeight:800,fontSize:16,color:T.navy}}>{user?.name}</div>
          <Tag color={T.green}>{user?.handicapType}</Tag>
        </div>
        <Card>
          {[["Email",user?.email],["Téléphone",user?.phone],["Ville",user?.city],["N° Carte",user?.cardId||"En attente"],["Statut","✅ Compte actif"]].map(([l,v])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:`1px solid ${T.grayXL}`}}>
              <span style={{fontSize:12,color:T.gray}}>{l}</span><span style={{fontSize:12,fontWeight:700,color:T.navy}}>{v}</span>
            </div>
          ))}
        </Card>
        <Btn full variant="ghost" onClick={()=>setScreen("login")}>Se déconnecter</Btn>
      </div>
      <Nav/>
    </Phone>
  );
}

/* ═══════════════════════════════════════════════════════════
   SPACE 2 — PARTNER (DESKTOP)
═══════════════════════════════════════════════════════════ */
function PartnerApp({allOffers,setAllOffers}) {
  const partner = SEED_PARTNERS[0];
  const [screen,setScreen] = useState("dashboard");
  const empty = {title:"",description:"",type:OFFER_TYPES[0],discount:"",validFrom:"",validTo:"",maxBenef:"",category:CATEGORIES[0],shopName:"",shopCity:"",code:""};
  const [form,setForm] = useState(empty);
  const myOffers = allOffers.filter(o=>o.partnerId===partner.id);
  const f = k => e => setForm(p=>({...p,[k]:e.target.value}));
  const submit = () => {
    if(!form.title||!form.discount||!form.code) return;
    setAllOffers(prev=>[...prev,{id:Date.now(),partnerId:partner.id,partnerName:partner.name,logo:"🎁",approved:false,active:false,usedCount:0,shops:[{name:form.shopName||partner.name,city:form.shopCity||partner.city}],...form,maxBenef:parseInt(form.maxBenef)||100}]);
    setForm(empty);setScreen("offers");
  };

  const navItems=[["📊","dashboard","Tableau de bord"],["🎁","offers","Mes Offres"],["➕","new","Nouvelle Offre"],["📈","stats","Statistiques"],["⚙️","settings","Paramètres"]];
  const Sidebar = () => (
    <div style={{width:210,background:T.navy,display:"flex",flexDirection:"column",flexShrink:0}}>
      <div style={{padding:"24px 18px 16px"}}>
        <div style={{fontSize:26,marginBottom:4}}>{partner.logo}</div>
        <div style={{fontWeight:800,fontSize:13,color:"white"}}>{partner.name}</div>
        <div style={{fontSize:10,color:"rgba(255,255,255,.45)",marginTop:2}}>Espace Partenaire</div>
        <div style={{marginTop:9}}><Tag color="#22c55e" bg="#14532d">✅ Vérifié</Tag></div>
      </div>
      <div style={{flex:1,padding:"0 10px"}}>
        {navItems.map(([ic,sc,lb])=>(
          <div key={sc} onClick={()=>setScreen(sc)} style={{display:"flex",alignItems:"center",gap:9,padding:"10px 12px",borderRadius:10,cursor:"pointer",marginBottom:3,background:screen===sc?"rgba(255,255,255,.12)":"transparent",color:screen===sc?"white":"rgba(255,255,255,.55)",fontWeight:screen===sc?700:500,fontSize:12}}>
            <span>{ic}</span><span>{lb}</span>
          </div>
        ))}
      </div>
      <div style={{padding:"14px 18px",borderTop:"1px solid rgba(255,255,255,.08)",color:"rgba(255,255,255,.25)",fontSize:10}}>Wusul Platform • 2025</div>
    </div>
  );

  if(screen==="dashboard") return (
    <Desktop sidebar={<Sidebar/>} title="Tableau de bord" subtitle={`Bienvenue, ${partner.name}`}>
      <div style={{display:"flex",gap:11,marginBottom:22}}>
        <Stat icon="🎁" value={myOffers.length} label="Offres créées" color={T.navy}/>
        <Stat icon="✅" value={myOffers.filter(o=>o.approved).length} label="Approuvées" color={T.green}/>
        <Stat icon="⏳" value={myOffers.filter(o=>!o.approved).length} label="En attente" color={T.amber}/>
        <Stat icon="👥" value={myOffers.reduce((a,o)=>a+(o.usedCount||0),0)} label="Utilisations" color={T.blue}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1.2fr 1fr",gap:16}}>
        <Card>
          <SectionTitle>📋 Dernières offres</SectionTitle>
          {myOffers.slice(0,4).map(o=>(
            <div key={o.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:`1px solid ${T.grayXL}`}}>
              <div><div style={{fontWeight:600,fontSize:13}}>{o.title}</div><div style={{fontSize:10,color:T.gray,marginTop:2}}>Code: {o.code}</div></div>
              <div style={{display:"flex",gap:7,alignItems:"center"}}>
                <span style={{fontWeight:800,color:T.primary,fontSize:14}}>{o.discount}</span>
                <Tag color={o.approved?T.green:T.amber} sm>{o.approved?"Approuvée":"En attente"}</Tag>
              </div>
            </div>
          ))}
          <div style={{marginTop:12}}><Btn sm onClick={()=>setScreen("offers")}>Voir toutes →</Btn></div>
        </Card>
        <Card>
          <SectionTitle>ℹ️ Mon compte</SectionTitle>
          {[["Partenaire",partner.name],["Catégorie",partner.category],["Ville",partner.city],["Email",partner.email],["Membre depuis",partner.since]].map(([l,v])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:`1px solid ${T.grayXL}`,fontSize:12}}>
              <span style={{color:T.gray}}>{l}</span><span style={{fontWeight:600,color:T.navy}}>{v}</span>
            </div>
          ))}
        </Card>
      </div>
    </Desktop>
  );

  if(screen==="offers") return (
    <Desktop sidebar={<Sidebar/>} title="Mes Offres" subtitle={`${myOffers.length} offre(s)`} topRight={<Btn variant="primary" sm onClick={()=>setScreen("new")}>➕ Nouvelle offre</Btn>}>
      <Card>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",minWidth:620}}>
            <thead><tr style={{borderBottom:`2px solid ${T.grayXL}`}}>
              {["Titre","Type","Remise","Code","Validité","Bénéf. max","Utilisations","Statut","Actif"].map(h=>(
                <th key={h} style={{textAlign:"left",padding:"8px 10px",fontSize:9,fontWeight:700,color:T.gray,textTransform:"uppercase",whiteSpace:"nowrap"}}>{h}</th>
              ))}
            </tr></thead>
            <tbody>{myOffers.map(o=>(
              <tr key={o.id} style={{borderBottom:`1px solid ${T.grayL}`}}>
                <td style={{padding:"11px 10px",fontWeight:600,fontSize:12,color:T.navy,maxWidth:160,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{o.title}</td>
                <td style={{padding:"11px 10px"}}><Tag color={T.purple} sm>{o.type?.split(" ")[0]}</Tag></td>
                <td style={{padding:"11px 10px",fontWeight:800,color:T.primary,fontSize:14}}>{o.discount}</td>
                <td style={{padding:"11px 10px",fontFamily:"monospace",fontSize:10,color:T.gray}}>{o.code}</td>
                <td style={{padding:"11px 10px",fontSize:11,color:T.gray,whiteSpace:"nowrap"}}>{o.validFrom}→{o.validTo}</td>
                <td style={{padding:"11px 10px",fontSize:12,fontWeight:600,textAlign:"center"}}>{o.maxBenef}</td>
                <td style={{padding:"11px 10px",fontSize:12,fontWeight:700,textAlign:"center",color:T.blue}}>{o.usedCount||0}</td>
                <td style={{padding:"11px 10px"}}><Tag color={o.approved?T.green:T.amber} sm>{o.approved?"✅ Approuvée":"⏳ En attente"}</Tag></td>
                <td style={{padding:"11px 10px",textAlign:"center"}}>{o.active?"🟢":"🔴"}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Card>
    </Desktop>
  );

  if(screen==="new") return (
    <Desktop sidebar={<Sidebar/>} title="Créer une offre" subtitle="L'offre sera publiée après validation par l'administrateur">
      <div style={{maxWidth:700}}>
        <Alert type="warning">Votre offre sera soumise à validation. Elle ne sera visible par les bénéficiaires qu'après approbation de l'administrateur.</Alert>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
          <Card style={{gridColumn:"1/-1"}}>
            <SectionTitle>📝 Informations générales</SectionTitle>
            <Field label="Titre de l'offre" value={form.title} onChange={f("title")} placeholder="Ex: Remise 25% sur consultation médicale" required/>
            <Field label="Description" value={form.description} onChange={f("description")} placeholder="Conditions, produits concernés, restrictions éventuelles..." textarea/>
          </Card>
          <Card>
            <SectionTitle>🏷️ Type & Remise</SectionTitle>
            <Sel label="Type d'offre" value={form.type} onChange={f("type")} options={OFFER_TYPES} required/>
            <Field label="Valeur de la remise" value={form.discount} onChange={f("discount")} placeholder="Ex: 20% ou 50 DH ou Gratuit" required/>
            <Sel label="Catégorie" value={form.category} onChange={f("category")} options={CATEGORIES} required/>
          </Card>
          <Card>
            <SectionTitle>📅 Durée & Bénéficiaires</SectionTitle>
            <Field label="Valide du" value={form.validFrom} onChange={f("validFrom")} placeholder="JJ/MM/AAAA"/>
            <Field label="Valide jusqu'au" value={form.validTo} onChange={f("validTo")} placeholder="JJ/MM/AAAA"/>
            <Field label="Nombre maximum de bénéficiaires" value={form.maxBenef} onChange={f("maxBenef")} placeholder="Ex: 500"/>
          </Card>
          <Card>
            <SectionTitle>📍 Magasin participant</SectionTitle>
            <Field label="Nom du magasin" value={form.shopName} onChange={f("shopName")} placeholder="Ex: Agence Centre-Ville"/>
            <Field label="Ville" value={form.shopCity} onChange={f("shopCity")} placeholder="Ex: Casablanca"/>
          </Card>
          <Card>
            <SectionTitle>🔲 Code QR</SectionTitle>
            <Field label="Code promo unique" value={form.code} onChange={e=>setForm(p=>({...p,code:e.target.value.toUpperCase()}))} placeholder="Ex: PHARMA25" required/>
            {form.code&&<div style={{textAlign:"center",marginTop:8}}><QR value={form.code} size={100}/><div style={{fontSize:10,color:T.gray,marginTop:6}}>Aperçu du QR Code</div></div>}
          </Card>
        </div>
        <div style={{display:"flex",gap:10,marginTop:4}}>
          <Btn variant="primary" onClick={submit}>📤 Soumettre pour validation</Btn>
          <Btn variant="outline" onClick={()=>setScreen("offers")}>Annuler</Btn>
        </div>
      </div>
    </Desktop>
  );

  if(screen==="stats") return (
    <Desktop sidebar={<Sidebar/>} title="Statistiques" subtitle="Performance de vos offres">
      <div style={{display:"flex",gap:11,marginBottom:22}}>
        <Stat icon="👁️" value="1,284" label="Vues totales" color={T.blue}/>
        <Stat icon="🎟️" value={myOffers.reduce((a,o)=>a+(o.usedCount||0),0)} label="Utilisations" color={T.green}/>
        <Stat icon="💰" value="18,450 DH" label="Remises accordées" color={T.primary}/>
        <Stat icon="⭐" value="4.7/5" label="Satisfaction" color={T.amber}/>
      </div>
      <Card>
        <SectionTitle>Performance par offre</SectionTitle>
        {myOffers.map(o=>(
          <div key={o.id} style={{marginBottom:14}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
              <span style={{fontSize:13,fontWeight:600,color:T.navy}}>{o.logo} {o.title}</span>
              <span style={{fontSize:12,fontWeight:700,color:T.primary}}>{o.usedCount||0} / {o.maxBenef} utilisations</span>
            </div>
            <div style={{background:T.grayXL,borderRadius:6,height:8}}>
              <div style={{width:`${Math.min(((o.usedCount||0)/Math.max(o.maxBenef,1))*100,100)}%`,height:"100%",background:`linear-gradient(90deg,${T.primary},#e74c3c)`,borderRadius:6,transition:"width .5s"}}/>
            </div>
          </div>
        ))}
      </Card>
    </Desktop>
  );

  return (
    <Desktop sidebar={<Sidebar/>} title="Paramètres" subtitle="Gérer votre compte partenaire">
      <div style={{maxWidth:560}}>
        <Card>
          <SectionTitle>👤 Informations du compte</SectionTitle>
          <Field label="Nom de l'organisation" value={partner.name} onChange={()=>{}}/>
          <Field label="Secteur d'activité" value={partner.category} onChange={()=>{}}/>
          <Field label="Email" value={partner.email} onChange={()=>{}}/>
          <Field label="Téléphone" value={partner.phone} onChange={()=>{}}/>
          <Field label="Description" value={partner.description} onChange={()=>{}} textarea/>
          <Btn variant="primary">💾 Enregistrer les modifications</Btn>
        </Card>
      </div>
    </Desktop>
  );
}

/* ═══════════════════════════════════════════════════════════
   SPACE 3 — ADMIN (DESKTOP)
═══════════════════════════════════════════════════════════ */
function AdminApp({allOffers,setAllOffers,appState,setAppState}) {
  const [screen,setScreen] = useState("dashboard");
  const {users,partners,notifications} = appState;
  const pendingOffers    = allOffers.filter(o=>!o.approved);
  const pendingPartners  = partners.filter(p=>p.status==="pending");
  const pendingUsers     = users.filter(u=>u.status==="pending");
  const [notifForm,setNF]= useState({title:"",body:"",target:"all"});

  const approveOffer  = id => setAllOffers(p=>p.map(o=>o.id===id?{...o,approved:true,active:true}:o));
  const rejectOffer   = id => setAllOffers(p=>p.filter(o=>o.id!==id));
  const approveUser   = id => setAppState(s=>({...s,users:s.users.map(u=>u.id===id?{...u,status:"active",cardId:`MA-H-2025-${10000+id}`}:u)}));
  const rejectUser    = id => setAppState(s=>({...s,users:s.users.filter(u=>u.id!==id)}));
  const approvePartner= id => setAppState(s=>({...s,partners:s.partners.map(p=>p.id===id?{...p,status:"active",verified:true}:p)}));
  const rejectPartner = id => setAppState(s=>({...s,partners:s.partners.filter(p=>p.id!==id)}));
  const sendNotif = () => {
    if(!notifForm.title||!notifForm.body) return;
    setAppState(s=>({...s,notifications:[{id:Date.now(),date:new Date().toLocaleDateString("fr-FR"),sent:true,...notifForm},...s.notifications]}));
    setNF({title:"",body:"",target:"all"});
  };

  const totalPending = pendingOffers.length+pendingPartners.length+pendingUsers.length;
  const navItems=[["🛡️","dashboard","Tableau de bord"],["♿","users","Utilisateurs"],["🤝","partners","Partenaires"],["🎁","offers","Offres"],["🔔","notifications","Notifications"],["📊","analytics","Analytics"]];

  const Sidebar = () => (
    <div style={{width:215,background:"#050E1A",display:"flex",flexDirection:"column",flexShrink:0}}>
      <div style={{padding:"24px 18px 16px"}}>
        <div style={{width:40,height:40,borderRadius:11,background:T.primary,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,marginBottom:10}}>🛡️</div>
        <div style={{fontWeight:800,fontSize:13,color:"white"}}>Administration</div>
        <div style={{fontSize:10,color:"rgba(255,255,255,.38)",marginTop:2}}>Wusul Platform</div>
      </div>
      <div style={{flex:1,padding:"0 10px"}}>
        {navItems.map(([ic,sc,lb])=>{
          const badge = sc==="offers"?pendingOffers.length:sc==="users"?pendingUsers.length:sc==="partners"?pendingPartners.length:0;
          return (
            <div key={sc} onClick={()=>setScreen(sc)} style={{display:"flex",alignItems:"center",gap:9,padding:"10px 12px",borderRadius:10,cursor:"pointer",marginBottom:3,background:screen===sc?"rgba(192,57,43,.35)":"transparent",color:screen===sc?"white":"rgba(255,255,255,.5)",fontWeight:screen===sc?700:500,fontSize:12}}>
              <span>{ic}</span><span style={{flex:1}}>{lb}</span>
              {badge>0&&<span style={{background:T.primary,color:"white",borderRadius:9,padding:"1px 6px",fontSize:9,fontWeight:800}}>{badge}</span>}
            </div>
          );
        })}
      </div>
      <div style={{padding:"14px 18px",borderTop:"1px solid rgba(255,255,255,.06)",color:"rgba(255,255,255,.2)",fontSize:9}}>Admin • v1.0 • 2025</div>
    </div>
  );

  /* DASHBOARD */
  if(screen==="dashboard") return (
    <Desktop sidebar={<Sidebar/>} title="Tableau de bord" subtitle="Vue globale de la plateforme">
      <div style={{display:"flex",gap:11,marginBottom:22}}>
        <Stat icon="♿" value={users.filter(u=>u.status==="active").length} label="Utilisateurs actifs" color={T.navy}/>
        <Stat icon="🤝" value={partners.filter(p=>p.status==="active").length} label="Partenaires actifs" color={T.green}/>
        <Stat icon="🎁" value={allOffers.filter(o=>o.approved).length} label="Offres publiées" color={T.blue}/>
        <Stat icon="⚠️" value={totalPending} label="En attente" color={T.primary}/>
      </div>
      {totalPending>0&&<Alert type="warning">{totalPending} élément(s) en attente de validation : {pendingUsers.length} utilisateur(s), {pendingPartners.length} partenaire(s), {pendingOffers.length} offre(s).</Alert>}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
        <Card>
          <SectionTitle>♿ Utilisateurs en attente</SectionTitle>
          {pendingUsers.length===0&&<div style={{color:T.gray,fontSize:12}}>✅ Aucun</div>}
          {pendingUsers.map(u=>(
            <div key={u.id} style={{padding:"10px 0",borderBottom:`1px solid ${T.grayXL}`}}>
              <div style={{fontWeight:600,fontSize:12}}>{u.name}</div>
              <div style={{fontSize:10,color:T.gray,marginTop:2}}>{u.handicapType} · {u.city}</div>
              <div style={{display:"flex",gap:6,marginTop:7}}>
                <Btn sm variant="success" onClick={()=>approveUser(u.id)}>✅ Activer</Btn>
                <Btn sm variant="danger" onClick={()=>rejectUser(u.id)}>❌</Btn>
              </div>
            </div>
          ))}
        </Card>
        <Card>
          <SectionTitle>🤝 Partenaires en attente</SectionTitle>
          {pendingPartners.length===0&&<div style={{color:T.gray,fontSize:12}}>✅ Aucun</div>}
          {pendingPartners.map(p=>(
            <div key={p.id} style={{padding:"10px 0",borderBottom:`1px solid ${T.grayXL}`}}>
              <div style={{display:"flex",gap:8,alignItems:"center"}}>
                <span style={{fontSize:20}}>{p.logo}</span>
                <div><div style={{fontWeight:600,fontSize:12}}>{p.name}</div><div style={{fontSize:10,color:T.gray}}>{p.category} · {p.city}</div></div>
              </div>
              <div style={{display:"flex",gap:6,marginTop:7}}>
                <Btn sm variant="success" onClick={()=>approvePartner(p.id)}>✅ Approuver</Btn>
                <Btn sm variant="danger" onClick={()=>rejectPartner(p.id)}>❌</Btn>
              </div>
            </div>
          ))}
        </Card>
        <Card>
          <SectionTitle>🎁 Offres en attente</SectionTitle>
          {pendingOffers.length===0&&<div style={{color:T.gray,fontSize:12}}>✅ Aucune</div>}
          {pendingOffers.map(o=>(
            <div key={o.id} style={{padding:"10px 0",borderBottom:`1px solid ${T.grayXL}`}}>
              <div style={{fontWeight:600,fontSize:12}}>{o.title}</div>
              <div style={{fontSize:10,color:T.gray,marginTop:2}}>{o.discount} · {o.partnerName}</div>
              <div style={{display:"flex",gap:6,marginTop:7}}>
                <Btn sm variant="success" onClick={()=>approveOffer(o.id)}>✅ Publier</Btn>
                <Btn sm variant="danger" onClick={()=>rejectOffer(o.id)}>❌</Btn>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </Desktop>
  );

  /* USERS */
  if(screen==="users") return (
    <Desktop sidebar={<Sidebar/>} title="Gestion des Utilisateurs" subtitle={`${users.length} inscrits — ${pendingUsers.length} en attente`}>
      {pendingUsers.length>0&&(
        <>
          <SectionTitle>⏳ En attente de validation ({pendingUsers.length})</SectionTitle>
          {pendingUsers.map(u=>(
            <Card key={u.id}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,fontSize:15,color:T.navy,marginBottom:6}}>{u.name}</div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:12}}>
                    {[["Type",u.handicapType,T.blue],["Ville",u.city,T.gray],["Email",u.email,T.gray],["Tél.",u.phone,T.gray]].map(([l,v,c])=>(
                      <div key={l} style={{background:T.grayL,borderRadius:9,padding:10}}>
                        <div style={{fontSize:9,color:T.gray,marginBottom:3,fontWeight:700,textTransform:"uppercase"}}>{l}</div>
                        <div style={{fontSize:12,fontWeight:700,color:c,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{v}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:10,background:T.amberL,borderRadius:10,padding:"10px 13px"}}>
                    <span style={{fontSize:20}}>📄</span>
                    <div>
                      <div style={{fontWeight:700,fontSize:12,color:T.amber}}>Carte de handicap jointe</div>
                      <div style={{fontSize:11,color:T.amber,opacity:.8}}>{u.cardFile}</div>
                    </div>
                    <div style={{marginLeft:"auto"}}><Btn sm variant="ghost">👁️ Voir le document</Btn></div>
                  </div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:8,marginLeft:18,flexShrink:0}}>
                  <Btn variant="success" sm onClick={()=>approveUser(u.id)}>✅ Valider & Activer</Btn>
                  <Btn variant="danger" sm onClick={()=>rejectUser(u.id)}>❌ Rejeter</Btn>
                </div>
              </div>
            </Card>
          ))}
          <Divider/>
        </>
      )}
      <SectionTitle>✅ Comptes actifs ({users.filter(u=>u.status==="active").length})</SectionTitle>
      <Card>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",minWidth:700}}>
            <thead><tr style={{borderBottom:`2px solid ${T.grayXL}`}}>
              {["Nom","Type","Ville","N° Carte","Inscrit","Économies","Offres","Statut"].map(h=>(
                <th key={h} style={{textAlign:"left",padding:"8px 11px",fontSize:9,fontWeight:700,color:T.gray,textTransform:"uppercase",whiteSpace:"nowrap"}}>{h}</th>
              ))}
            </tr></thead>
            <tbody>{users.filter(u=>u.status==="active").map(u=>(
              <tr key={u.id} style={{borderBottom:`1px solid ${T.grayL}`}}>
                <td style={{padding:"11px",fontWeight:600,fontSize:12}}>{u.name}</td>
                <td style={{padding:"11px"}}><Tag color={T.blue} sm>{u.handicapType}</Tag></td>
                <td style={{padding:"11px",fontSize:12,color:T.gray}}>{u.city}</td>
                <td style={{padding:"11px",fontFamily:"monospace",fontSize:10,color:T.gray}}>{u.cardId}</td>
                <td style={{padding:"11px",fontSize:11,color:T.gray}}>{u.joined}</td>
                <td style={{padding:"11px",fontWeight:700,color:T.green,fontSize:12}}>{u.savings} DH</td>
                <td style={{padding:"11px",fontWeight:700,color:T.navy,textAlign:"center"}}>{(u.history||[]).length}</td>
                <td style={{padding:"11px"}}><Tag color={T.green} sm>✅ Actif</Tag></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Card>
    </Desktop>
  );

  /* PARTNERS */
  if(screen==="partners") return (
    <Desktop sidebar={<Sidebar/>} title="Gestion des Partenaires" subtitle={`${partners.length} partenaires — ${pendingPartners.length} en attente`}>
      {pendingPartners.length>0&&(
        <>
          <SectionTitle>⏳ En attente de validation</SectionTitle>
          {pendingPartners.map(p=>(
            <Card key={p.id}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div style={{flex:1,display:"flex",gap:14,alignItems:"flex-start"}}>
                  <div style={{width:50,height:50,borderRadius:13,background:T.grayXL,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0}}>{p.logo}</div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,fontSize:15,color:T.navy}}>{p.name}</div>
                    <div style={{display:"flex",gap:7,marginTop:5}}><Tag color={T.blue} sm>{p.category}</Tag><Tag color={T.gray} sm>📍 {p.city}</Tag></div>
                    <div style={{fontSize:12,color:T.gray,marginTop:6}}>{p.email} · {p.phone}</div>
                    <div style={{fontSize:12,color:T.gray,marginTop:4,fontStyle:"italic"}}>{p.description}</div>
                  </div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:8,marginLeft:16,flexShrink:0}}>
                  <Btn variant="success" sm onClick={()=>approvePartner(p.id)}>✅ Approuver</Btn>
                  <Btn variant="danger" sm onClick={()=>rejectPartner(p.id)}>❌ Rejeter</Btn>
                </div>
              </div>
            </Card>
          ))}
          <Divider/>
        </>
      )}
      <SectionTitle>✅ Partenaires actifs</SectionTitle>
      <Card>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",minWidth:650}}>
            <thead><tr style={{borderBottom:`2px solid ${T.grayXL}`}}>
              {["Partenaire","Catégorie","Ville","Email","Depuis","Offres","Statut","Actions"].map(h=>(
                <th key={h} style={{textAlign:"left",padding:"8px 10px",fontSize:9,fontWeight:700,color:T.gray,textTransform:"uppercase",whiteSpace:"nowrap"}}>{h}</th>
              ))}
            </tr></thead>
            <tbody>{partners.filter(p=>p.status==="active").map(p=>(
              <tr key={p.id} style={{borderBottom:`1px solid ${T.grayL}`}}>
                <td style={{padding:"11px 10px"}}><div style={{display:"flex",gap:8,alignItems:"center"}}><span style={{fontSize:18}}>{p.logo}</span><span style={{fontWeight:600,fontSize:12}}>{p.name}</span></div></td>
                <td style={{padding:"11px 10px"}}><Tag color={T.blue} sm>{p.category}</Tag></td>
                <td style={{padding:"11px 10px",fontSize:12,color:T.gray}}>{p.city}</td>
                <td style={{padding:"11px 10px",fontSize:11,color:T.gray}}>{p.email}</td>
                <td style={{padding:"11px 10px",fontSize:11,color:T.gray}}>{p.since}</td>
                <td style={{padding:"11px 10px",fontWeight:700,color:T.navy,textAlign:"center"}}>{allOffers.filter(o=>o.partnerId===p.id&&o.approved).length}</td>
                <td style={{padding:"11px 10px"}}><Tag color={T.green} sm>✅ Actif</Tag></td>
                <td style={{padding:"11px 10px"}}><Btn sm variant="danger" onClick={()=>rejectPartner(p.id)}>Supprimer</Btn></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Card>
    </Desktop>
  );

  /* OFFERS */
  if(screen==="offers") return (
    <Desktop sidebar={<Sidebar/>} title="Validation & Gestion des Offres" subtitle={`${pendingOffers.length} en attente — ${allOffers.filter(o=>o.approved).length} publiées`}>
      {pendingOffers.length>0&&(
        <>
          <SectionTitle>⏳ Offres en attente de validation ({pendingOffers.length})</SectionTitle>
          {pendingOffers.map(o=>(
            <Card key={o.id}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:16}}>
                <div style={{flex:1}}>
                  <div style={{display:"flex",gap:11,alignItems:"center",marginBottom:12}}>
                    <span style={{fontSize:28}}>{o.logo}</span>
                    <div>
                      <div style={{fontWeight:700,fontSize:15,color:T.navy}}>{o.title}</div>
                      <div style={{display:"flex",gap:7,marginTop:4}}><Tag color={T.blue} sm>{o.category}</Tag><Tag color={T.purple} sm>{o.type?.split(" ")[0]}</Tag><Tag color={T.gray} sm>{o.partnerName}</Tag></div>
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:9,marginBottom:11}}>
                    {[["Remise",o.discount,T.primary],["Code",o.code,T.navy],["Du",o.validFrom,T.gray],["Au",o.validTo,T.gray],["Max bénéf.",o.maxBenef,T.blue]].map(([l,v,c])=>(
                      <div key={l} style={{background:T.grayL,borderRadius:9,padding:10}}>
                        <div style={{fontSize:9,color:T.gray,marginBottom:3,fontWeight:700,textTransform:"uppercase"}}>{l}</div>
                        <div style={{fontSize:12,fontWeight:700,color:c,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{v}</div>
                      </div>
                    ))}
                  </div>
                  {o.description&&<div style={{fontSize:12,color:T.gray,background:T.grayL,borderRadius:9,padding:10,lineHeight:1.5}}>{o.description}</div>}
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:9,flexShrink:0}}>
                  <Btn variant="success" sm onClick={()=>approveOffer(o.id)}>✅ Approuver & Publier</Btn>
                  <Btn variant="danger" sm onClick={()=>rejectOffer(o.id)}>❌ Rejeter</Btn>
                </div>
              </div>
            </Card>
          ))}
          <Divider/>
        </>
      )}
      <SectionTitle>✅ Offres publiées ({allOffers.filter(o=>o.approved).length})</SectionTitle>
      {allOffers.filter(o=>o.approved).map(o=>(
        <div key={o.id} style={{background:T.white,borderRadius:12,padding:"12px 16px",marginBottom:8,display:"flex",justifyContent:"space-between",alignItems:"center",boxShadow:`0 1px 4px rgba(13,31,60,.06)`}}>
          <div style={{display:"flex",gap:10,alignItems:"center"}}>
            <span style={{fontSize:20}}>{o.logo}</span>
            <div><div style={{fontWeight:600,fontSize:13}}>{o.title}</div><div style={{fontSize:11,color:T.gray}}>{o.partnerName} · {o.usedCount||0} utilisations · Exp: {o.validTo}</div></div>
          </div>
          <div style={{display:"flex",gap:9,alignItems:"center"}}>
            <span style={{fontWeight:800,color:T.primary,fontSize:15}}>{o.discount}</span>
            <Tag color={T.green} sm>✅ Publiée</Tag>
            <Btn sm variant="danger" onClick={()=>rejectOffer(o.id)}>Dépublier</Btn>
          </div>
        </div>
      ))}
    </Desktop>
  );

  /* NOTIFICATIONS */
  if(screen==="notifications") return (
    <Desktop sidebar={<Sidebar/>} title="Notifications Push" subtitle="Envoyer des alertes aux bénéficiaires">
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
        <Card>
          <SectionTitle>📣 Nouvelle notification</SectionTitle>
          <Field label="Titre" value={notifForm.title} onChange={e=>setNF(f=>({...f,title:e.target.value}))} placeholder="Ex: Nouvelle offre disponible" required/>
          <Field label="Message" value={notifForm.body} onChange={e=>setNF(f=>({...f,body:e.target.value}))} placeholder="Contenu de la notification..." textarea required/>
          <Sel label="Destinataires" value={notifForm.target} onChange={e=>setNF(f=>({...f,target:e.target.value}))} options={["Tous les utilisateurs","Casablanca","Rabat","Marrakech","Fès"]}/>
          {notifForm.title&&notifForm.body&&(
            <div style={{background:T.navyM,borderRadius:12,padding:14,marginBottom:14,color:"white"}}>
              <div style={{fontSize:9,opacity:.6,marginBottom:6,letterSpacing:1}}>APERÇU NOTIFICATION</div>
              <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
                <span style={{fontSize:20}}>♿</span>
                <div><div style={{fontWeight:700,fontSize:13}}>{notifForm.title}</div><div style={{fontSize:11,opacity:.8,marginTop:3}}>{notifForm.body}</div></div>
              </div>
            </div>
          )}
          <Btn variant="primary" full onClick={sendNotif} disabled={!notifForm.title||!notifForm.body}>📤 Envoyer la notification</Btn>
        </Card>
        <Card>
          <SectionTitle>📋 Historique des notifications ({notifications.length})</SectionTitle>
          {notifications.map(n=>(
            <div key={n.id} style={{padding:"11px 0",borderBottom:`1px solid ${T.grayXL}`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div style={{fontWeight:600,fontSize:13,color:T.navy}}>{n.title}</div>
                <Tag color={T.green} sm>✅ Envoyée</Tag>
              </div>
              <div style={{fontSize:12,color:T.gray,marginTop:3,lineHeight:1.5}}>{n.body}</div>
              <div style={{fontSize:10,color:T.gray,marginTop:5}}>📅 {n.date} · 👥 {n.target==="all"?"Tous":n.target}</div>
            </div>
          ))}
        </Card>
      </div>
    </Desktop>
  );

  /* ANALYTICS */
  return (
    <Desktop sidebar={<Sidebar/>} title="Analytics & Rapports" subtitle="Statistiques globales de la plateforme">
      <div style={{display:"flex",gap:11,marginBottom:22}}>
        <Stat icon="♿" value={users.filter(u=>u.status==="active").length} label="Bénéficiaires actifs" color={T.navy}/>
        <Stat icon="🤝" value={partners.filter(p=>p.status==="active").length} label="Partenaires" color={T.green}/>
        <Stat icon="💰" value="48 320 DH" label="Total remisé" color={T.primary}/>
        <Stat icon="🎟️" value="608" label="Coupons utilisés" color={T.blue}/>
        <Stat icon="📈" value="94%" label="Satisfaction" color={T.amber}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16}}>
        <Card>
          <SectionTitle>🏆 Top catégories d'offres</SectionTitle>
          {[["Santé","🏥",310],["Transport","🚆",178],["Grande Surface","🛒",89],["Culture","🎬",67],["Restauration","☕",31]].map(([cat,ic,n])=>(
            <div key={cat} style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{fontSize:12,fontWeight:600}}>{ic} {cat}</span>
                <span style={{fontSize:12,fontWeight:700,color:T.primary}}>{n}</span>
              </div>
              <div style={{background:T.grayXL,borderRadius:5,height:7}}>
                <div style={{width:`${(n/310)*100}%`,height:"100%",background:`linear-gradient(90deg,${T.primary},#e74c3c)`,borderRadius:5}}/>
              </div>
            </div>
          ))}
        </Card>
        <Card>
          <SectionTitle>🗺️ Couverture géographique</SectionTitle>
          {[["Casablanca",42,"🔴"],["Rabat",28,"🔵"],["Marrakech",16,"🟡"],["Fès",9,"🟢"],["Tanger",5,"🟣"]].map(([city,pct,dot])=>(
            <div key={city} style={{display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:`1px solid ${T.grayXL}`,fontSize:12}}>
              <span style={{fontWeight:600}}>{dot} {city}</span>
              <div style={{display:"flex",gap:9,alignItems:"center"}}>
                <div style={{width:70,background:T.grayXL,borderRadius:4,height:6}}><div style={{width:`${pct}%`,height:"100%",background:T.navy,borderRadius:4}}/></div>
                <span style={{fontWeight:700,color:T.gray,minWidth:28,textAlign:"right"}}>{pct}%</span>
              </div>
            </div>
          ))}
        </Card>
        <Card>
          <SectionTitle>📅 Activité mensuelle</SectionTitle>
          {[["Janvier",45],["Février",67],["Mars",112],["Avril",98],["Mai",143],["Juin",89]].map(([m,n])=>(
            <div key={m} style={{marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:3,fontSize:12}}>
                <span style={{color:T.gray}}>{m}</span><span style={{fontWeight:700,color:T.navy}}>{n} activations</span>
              </div>
              <div style={{background:T.grayXL,borderRadius:5,height:6}}>
                <div style={{width:`${(n/143)*100}%`,height:"100%",background:`linear-gradient(90deg,${T.navy},${T.blue})`,borderRadius:5}}/>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </Desktop>
  );
}

/* ═══════════════════════════════════════════════════════════
   ROOT
═══════════════════════════════════════════════════════════ */
export default function Root() {
  const [space,setSpace]   = useState(null);
  const [allOffers,setAllOffers] = useState(SEED_OFFERS);
  const [appState,setAppState]   = useState({users:SEED_USERS,partners:SEED_PARTNERS,notifications:SEED_NOTIFS});

  const spaces = [
    {id:"user",   icon:"♿", title:"Espace Bénéficiaire", sub:"Inscription · Offres · QR Code · Historique",       g:`linear-gradient(135deg,${T.navy},${T.navyL})`,   glow:T.navy},
    {id:"partner",icon:"🤝", title:"Espace Partenaire",   sub:"Créer & gérer vos offres · Statistiques",           g:`linear-gradient(135deg,${T.green},#0f5132)`,      glow:T.green},
    {id:"admin",  icon:"🛡️", title:"Administration",      sub:"Validation · Notifications · Rapports",             g:`linear-gradient(135deg,${T.primary},${T.primaryD})`,glow:T.primary},
  ];

  if(!space) return (
    <div style={{minHeight:"100vh",background:`linear-gradient(160deg,#060E1C 0%,#0D1F3C 50%,#060E1C 100%)`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",fontFamily:"'Segoe UI',system-ui,sans-serif",padding:24}}>
      <style>{`*{box-sizing:border-box}::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:#f1f5f9}::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:3px}@keyframes up{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%,100%{opacity:.7}50%{opacity:1}}`}</style>
      <div style={{textAlign:"center",marginBottom:52,animation:"up .5s ease"}}>
        <div style={{fontSize:58,marginBottom:10,animation:"shimmer 3s infinite"}}>♿</div>
        <div style={{fontSize:44,fontWeight:900,color:"white",letterSpacing:-1.5}}>Wusul</div>
        <div style={{fontSize:13,color:"rgba(255,255,255,.5)",marginTop:8,maxWidth:400,lineHeight:1.8}}>Plateforme nationale de remises et coupons<br/>pour les personnes en situation de handicap — 🇲🇦</div>
      </div>
      <div style={{display:"flex",gap:22,flexWrap:"wrap",justifyContent:"center"}}>
        {spaces.map((s,i)=>(
          <div key={s.id} onClick={()=>setSpace(s.id)} style={{background:s.g,borderRadius:22,padding:"34px 28px",width:236,textAlign:"center",cursor:"pointer",boxShadow:`0 20px 50px ${s.glow}55`,color:"white",animation:`up ${.4+i*.12}s ease`,transition:"transform .2s"}}
            onMouseEnter={e=>e.currentTarget.style.transform="translateY(-8px)"}
            onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
            <div style={{fontSize:46,marginBottom:14}}>{s.icon}</div>
            <div style={{fontWeight:800,fontSize:15,marginBottom:7}}>{s.title}</div>
            <div style={{fontSize:11,opacity:.7,lineHeight:1.6,marginBottom:20}}>{s.sub}</div>
            <div style={{background:"rgba(255,255,255,.14)",borderRadius:11,padding:"10px",fontWeight:700,fontSize:12}}>Accéder →</div>
          </div>
        ))}
      </div>
      <div style={{marginTop:48,color:"rgba(255,255,255,.2)",fontSize:11,textAlign:"center"}}>
        © 2025 Wusul · Conforme WCAG 2.1 · RGPD · Android & iOS
      </div>
    </div>
  );

  return (
    <div style={{minHeight:"100vh",background:`linear-gradient(160deg,#060E1C 0%,#0D1F3C 100%)`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:20,fontFamily:"'Segoe UI',system-ui,sans-serif"}}>
      <style>{`*{box-sizing:border-box}::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:#f1f5f9}::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:3px}`}</style>
      <div style={{marginBottom:18,display:"flex",gap:14,alignItems:"center"}}>
        <span onClick={()=>setSpace(null)} style={{color:"rgba(255,255,255,.55)",fontSize:12,cursor:"pointer",textDecoration:"underline"}}>← Changer d'espace</span>
        <span style={{color:"rgba(255,255,255,.2)"}}>|</span>
        <span style={{color:"rgba(255,255,255,.45)",fontSize:12}}>Espace : <b style={{color:"white"}}>{space==="user"?"Bénéficiaire":space==="partner"?"Partenaire":"Administration"}</b></span>
      </div>
      {space==="user"   &&<UserApp    allOffers={allOffers} setAllOffers={setAllOffers} appState={appState} setAppState={setAppState}/>}
      {space==="partner"&&<PartnerApp allOffers={allOffers} setAllOffers={setAllOffers}/>}
      {space==="admin"  &&<AdminApp   allOffers={allOffers} setAllOffers={setAllOffers} appState={appState} setAppState={setAppState}/>}
    </div>
  );
}
