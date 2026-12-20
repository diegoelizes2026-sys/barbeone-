// Optimistic synchronization. Each change carries the data that the editor saw.
(() => {
  const clone = value => JSON.parse(JSON.stringify(value));
  const stable = value => JSON.stringify(value, function(k,v) {
    return v && typeof v === 'object' && !Array.isArray(v)
      ? Object.keys(v).sort().reduce((o,key)=>(o[key]=v[key],o),{}) : v;
  });
  const same = (a,b) => stable(a) === stable(b);
  const key = (type,id) => JSON.stringify([type,String(id)]);
  const bases = new Map(), ownWrites = new Map();
  function base(tenantId) { if(!bases.has(tenantId)) bases.set(tenantId,{}); return bases.get(tenantId); }
  function seed(tenantId, rows) {
    const data={};
    for(const row of rows) data[key(row.entity_type,row.entity_id)]=clone(row.data||{});
    bases.set(tenantId,data);ownWrites.set(tenantId,{});
  }
  function received(tenantId,type,id,data) {
    const k=key(type,id);
    if(data===null) delete base(tenantId)[k]; else base(tenantId)[k]=clone(data);
    delete (ownWrites.get(tenantId)||{})[k];
  }
  function capture(account) {
    const snapshot=clone(account);
    snapshot.__syncBase=clone(base(account.tenant.id));
    return snapshot;
  }
  function changes(account, collections) {
    const tenantId=account.tenant.id;
    if(!account.__syncBase) throw new Error('Recarregue a página para sincronizar com segurança.');
    const payload={}, captured=account.__syncBase, writes=ownWrites.get(tenantId)||{};
    for(const [type,items] of Object.entries(collections)) {
      const present=new Set(); const edits=[];
      const expectedFor=k=>{
        let expected=captured[k]??null;
        for(const step of writes[k]||[]) if(same(expected,step.before)) expected=step.after;
        return clone(expected);
      };
      for(const item of items) {
        const k=key(type,item.id);present.add(k);
        if(same(captured[k],item.data)) continue;
        edits.push({...item,expected:expectedFor(k)});
      }
      if(!['orders','appointments'].includes(type)) {
        for(const k of Object.keys(captured)) {
          const [t,id]=JSON.parse(k);
          if(t===type&&!present.has(k)) edits.push({id,op:'delete',expected:expectedFor(k)});
        }
      }
      if(edits.length) payload[type]=edits;
    }
    return payload;
  }
  function committed(tenantId,payload) {
    const writes=ownWrites.get(tenantId)||{};ownWrites.set(tenantId,writes);
    for(const [type,items] of Object.entries(payload)) for(const item of items) {
      const k=key(type,item.id), after=item.op==='delete'?null:clone(item.data);
      (writes[k]||(writes[k]=[])).push({before:clone(item.expected),after});
      // A realtime update received while this request was pending stays authoritative.
      if(same(base(tenantId)[k]??null,item.expected)||same(base(tenantId)[k]??null,after)) {
        if(after===null) delete base(tenantId)[k]; else base(tenantId)[k]=after;
      }
    }
  }
  window.BarbeSync={seed,received,capture,changes,committed};
})();
