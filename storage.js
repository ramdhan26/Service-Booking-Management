const K={users:'sb_users',bookings:'sb_bookings',services:'sb_services',mechanics:'sb_mechanics',settings:'sb_settings'};
const STATUS=['Menunggu Konfirmasi','Booking Dikonfirmasi','Menunggu Antrean','Sedang Dikerjakan','Menunggu Suku Cadang','Servis Selesai','Kendaraan Sudah Diambil','Ditolak'];
const SLOTS=['08.00–09.00','09.00–10.00','10.00–11.00','13.00–14.00','14.00–15.00'];
const $=i=>document.getElementById(i);
const getData=k=>JSON.parse(localStorage.getItem(K[k]||k)||'[]');
const saveData=(k,d)=>localStorage.setItem(K[k]||k,JSON.stringify(d));
const updateData=(k,id,p)=>saveData(k,getData(k).map(x=>x.id===id?{...x,...p}:x));
const deleteData=(k,id)=>saveData(k,getData(k).filter(x=>x.id!==id));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rp=n=>'Rp '+(+n||0).toLocaleString('id-ID');
const today=()=>new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
const normWA=x=>String(x).replace(/\D/g,'').replace(/^(62|0)/,'');
const svcNames=b=>b.services.map(id=>(getData('services').find(s=>s.id===id)||{}).name).filter(Boolean).join(', ');
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2500)}
function generateBookingCode(){const b=getData('bookings');let c;do{c='BK'+Date.now().toString(36).toUpperCase().slice(-5)+(10+Math.floor(Math.random()*90))}while(b.some(x=>x.id===c));return c}
function guard(role){const s=JSON.parse(sessionStorage.sb_session||'null');if(!s||s.role!==role)location='login.html';return s}
function logout(){sessionStorage.removeItem('sb_session');location=location.pathname.match(/admin|mekanik/)?'login.html':'login.html'}
function initializeDefaultData(){
if(!localStorage[K.services])saveData('services',[['Servis Ringan','Pemeriksaan dan penyetelan umum',75000,'1 jam'],['Servis Lengkap','Servis menyeluruh mesin dan kaki-kaki',150000,'3 jam'],['Ganti Oli','Oli mesin + filter',60000,'30 menit'],['Servis CVT','Bersih CVT, roller, V-belt',120000,'2 jam'],['Tune Up','Busi, karburator/injeksi, setel katup',100000,'2 jam'],['Ganti Kampas Rem','Kampas rem depan/belakang',80000,'1 jam'],['Perbaikan Mesin','Overhaul dan perbaikan mesin',350000,'2 hari'],['Servis Kelistrikan','Aki, lampu, kiprok, kabel',90000,'1 jam']].map((x,i)=>({id:'S'+(i+1),name:x[0],desc:x[1],price:x[2],dur:x[3],active:true})));
if(!localStorage[K.users])saveData('users',[{id:'U1',username:'admin',password:'admin123',role:'admin',name:'Admin'},{id:'U2',username:'mekanik',password:'mekanik123',role:'mekanik',name:'Budi'}]);
if(!localStorage[K.mechanics])saveData('mechanics',[{id:'M1',name:'Budi'},{id:'M2',name:'Andi'}]);
if(!localStorage[K.settings])localStorage[K.settings]=JSON.stringify({capacity:2,wa:'6281234567890'});}
const settings=()=>JSON.parse(localStorage[K.settings]);
initializeDefaultData();
