/**
 * BarbeOne — Personalização (marca) & Menu
 * Marca/branding da barbearia (logo, cores) e a lista de itens do menu lateral (NAV).
 * Parte do app.js original (V4.8.10), dividido por assunto para facilitar manutenção.
 */
const DEFAULT_BRANDING={enabled:false,displayName:'',logoUrl:'',logoPath:'',logoDataUrl:'',primaryColor:'#1473ff',secondaryColor:'#0d5ed7'};
function isHexColor(v){return /^#[0-9a-f]{6}$/i.test(String(v||''))}
function isSafeBrandLogoUrl(v){return /^https:\/\//i.test(String(v||''))}
function normalizeBranding(){
 const t=tenant();if(!t.settings)t.settings={};const raw=t.settings.branding&&typeof t.settings.branding==='object'?t.settings.branding:{};
 const logoUrl=isSafeBrandLogoUrl(raw.logoUrl)?String(raw.logoUrl):'';
 const logoPath=typeof raw.logoPath==='string'?raw.logoPath.slice(0,500):'';
 const logoDataUrl=typeof raw.logoDataUrl==='string'&&/^data:image\/(?:png|jpe?g|webp);base64,/i.test(raw.logoDataUrl)?raw.logoDataUrl:'';
 const displayName=String(raw.displayName||'').slice(0,60),primaryColor=isHexColor(raw.primaryColor)?raw.primaryColor:DEFAULT_BRANDING.primaryColor,secondaryColor=isHexColor(raw.secondaryColor)?raw.secondaryColor:DEFAULT_BRANDING.secondaryColor;
 const hasLogo=Boolean(logoUrl||logoDataUrl),hasCustom=Boolean(displayName.trim()||hasLogo||primaryColor.toLowerCase()!==DEFAULT_BRANDING.primaryColor||secondaryColor.toLowerCase()!==DEFAULT_BRANDING.secondaryColor);
 t.settings.branding={enabled:raw.enabled===true||hasCustom,displayName,logoUrl,logoPath,logoDataUrl,primaryColor,secondaryColor};
 return t.settings.branding;
}
function brandLogoSrc(b){return b?.logoUrl||b?.logoDataUrl||''}
function brandInitials(name=''){const x=String(name||'B').trim().split(/\s+/).filter(Boolean).map(v=>v[0]).slice(0,2).join('').toUpperCase();return x||'B'}
function applyTenantBranding(){
 if(!state.account?.tenant)return;const b=normalizeBranding(),t=tenant(),app=$('#appView');if(!app)return;
 const enabled=b.enabled===true,primary=enabled?b.primaryColor:DEFAULT_BRANDING.primaryColor,secondary=enabled?b.secondaryColor:DEFAULT_BRANDING.secondaryColor;
 [app,$('#modal'),$('#toast')].filter(Boolean).forEach(el=>{el.style.setProperty('--blue',primary);el.style.setProperty('--blue2',secondary);el.style.setProperty('--tenant-primary',primary);el.style.setProperty('--tenant-secondary',secondary)});
 app.dataset.customBranding=enabled?'true':'false';
 const custom=$('#tenantBrandCustom'),mark=$('#tenantBrandMark'),logo=$('#tenantBrandLogo'),name=$('#tenantBrandName'),byline=$('#tenantBrandByline');
 if(!mark||!logo||!name)return;
 const label=b.displayName.trim()||t.name||'Minha barbearia',logoSrc=brandLogoSrc(b);name.textContent=label;mark.textContent=brandInitials(label);
 if(custom)custom.classList.toggle('hidden',!enabled);
 if(enabled&&logoSrc){logo.src=logoSrc;logo.classList.remove('hidden');mark.classList.add('hidden')}else{logo.removeAttribute('src');logo.classList.add('hidden');mark.classList.remove('hidden')}
 if(byline)byline.classList.toggle('hidden',!enabled);
}
function optimizeLogoForUpload(file){
 return new Promise((resolve,reject)=>{
  if(!file)return reject(new Error('Selecione uma imagem.'));
  if(!String(file.type||'').startsWith('image/'))return reject(new Error('Selecione um arquivo de imagem.'));
  if(file.size>8*1024*1024)return reject(new Error('A imagem deve ter no máximo 8 MB.'));
  const reader=new FileReader();reader.onerror=()=>reject(new Error('Não foi possível ler a imagem.'));reader.onload=()=>{
   const img=new Image();img.onerror=()=>reject(new Error('Formato de imagem não suportado neste navegador. Use JPG, PNG ou WEBP.'));img.onload=()=>{
    const maxW=900,maxH=420,scale=Math.min(1,maxW/img.naturalWidth,maxH/img.naturalHeight),w=Math.max(1,Math.round(img.naturalWidth*scale)),h=Math.max(1,Math.round(img.naturalHeight*scale));
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d');ctx.clearRect(0,0,w,h);ctx.drawImage(img,0,0,w,h);
    canvas.toBlob(blob=>{if(!blob)return reject(new Error('Não foi possível preparar a logo.'));if(blob.size>5*1024*1024)return reject(new Error('A logo ficou muito pesada. Use uma imagem menor.'));resolve(blob)},'image/webp',.88);
   };img.src=String(reader.result||'');
  };reader.readAsDataURL(file);
 });
}

const NAV=[
 ['agenda','📅','Agenda'],['clientes','👤','Clientes'],['comandas','🧾','Comandas'],['caixa','💵','Caixa'],
 ['dashboard','🏠','Resumo'],['profissionais','👥','Equipe'],['servicos','✂️','Serviços'],['produtos','🧴','Produtos'],['estoque','📦','Estoque'],
 ['despesas','📉','Despesas'],['comissoes','🤝','Comissões'],['metas','🎯','Metas'],['relatorios','📋','Relatórios'],
 ['ia-recepcionista','🤖','Iara IA (em breve)'],['lembretes','⏰','Lembretes'],
 ['pacotes','🎁','Pacotes'],['categorias','🏷️','Categorias'],['clube','⭐','Fidelidade'],['cupons','🎟️','Cupons'],['assinaturas','🔄','Assinaturas'],
 ['mensagens','✉️','Mensagens'],['promocoes','📢','Promoções'],['satisfacao','😊','Satisfação'],['analitico','📊','Meu analítico'],['crescimento','📈','Meu crescimento'],
 ['folha','💰','Folha Digital'],['planos','💳','Planos'],['suporte','🎧','Suporte'],['configuracoes','⚙️','Configurações']
];
const NAV_GROUPS=[
 {label:'PRINCIPAL',routes:['agenda','clientes','comandas','caixa']},
 {label:'GESTÃO',routes:['dashboard','profissionais','servicos','produtos','estoque','despesas','comissoes','metas','relatorios']},
 {label:'AUTOMAÇÃO',routes:['ia-recepcionista','lembretes']}
];

