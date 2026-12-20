/**
 * BarbeOne — Núcleo & Utilitários
 * Funções auxiliares genéricas ($ , $$, formatação de moeda/data, id único) e o objeto global "state" que guarda a tela atual e os filtros da sessão.
 * Parte do app.js original (V4.8.10), dividido por assunto para facilitar manutenção.
 */
const $ = (s, root) => (root||document).querySelector(s);
const $$ = (s, root) => [...(root||document).querySelectorAll(s)];
const fmtBRL = v => new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(Number(v||0));
const fmtDate = d => new Date(d+'T12:00:00').toLocaleDateString('pt-BR');
const uid = () => Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
const todayISO = () => {const d=new Date(),y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return `${y}-${m}-${day}`};
const dateISO = d => {const x=d instanceof Date?d:new Date(d),y=x.getFullYear(),m=String(x.getMonth()+1).padStart(2,'0'),day=String(x.getDate()).padStart(2,'0');return `${y}-${m}-${day}`};
const esc = (s='') => String(s).replace(/[&<>'"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':'&quot;'}[m]));
const strongPassword = s => /[a-z]/.test(s||'') && /[A-Z]/.test(s||'') && /\d/.test(s||'') && /[^A-Za-z0-9]/.test(s||'') && String(s||'').length>=12;

const CLOUD_MODE=Boolean(window.BarbeCloud?.enabled);
let volatileSession=null;
let cloudSyncTimer=null;
let cloudSyncChain=Promise.resolve();
let tenantRealtimeStop=null;
let realtimeOrdersRefreshTimer=null;
const state={route:'dashboard',account:null,tenant:null,actor:null,agendaDate:todayISO(),cashDate:todayISO(),agendaView:'day',agendaProfessionalFilter:'',agendaCategoryFilter:'',barberAnalyticsRange:null,expensesMonth:todayISO().slice(0,7),expenseFilter:'all',expenseCategory:'all',expenseTab:'list',inventoryMonth:todayISO().slice(0,7),inventoryTab:'stock',inventorySearch:'',inventoryCategory:'all',payrollStart:todayISO().slice(0,8)+'01',payrollEnd:todayISO(),payrollTab:'overview',payrollSelectedId:'',payrollProfessionalFilter:''};

