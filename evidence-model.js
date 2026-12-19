(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CivicSpanEvidence = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  const fields = ['id','region','location','category','status','kind','title','evidence','next','source','url','sourceType','authority','gate','deliverable','reviewedOn'];
  const regions = ['VA','DC','MD','PA','US'];
  const categories = ['Policy & testing','Right-of-way','Curb access & GIS','Charging & site','Power & connectivity','Safety reporting'];
  const gates = ['Operating authority','Curb & right-of-way','Site & electrical','Operations & reporting'];
  function validate(records) {
    if (!Array.isArray(records) || !records.length) return ['Records must be a nonempty array'];
    const errors = [], ids = new Set();
    for (const [i,r] of records.entries()) {
      const prefix = 'record ' + i;
      if (!r || typeof r !== 'object' || Array.isArray(r)) { errors.push(prefix + ': invalid object'); continue; }
      for (const field of fields) if (typeof r[field] !== 'string' || !r[field].trim()) errors.push(prefix + ': missing ' + field);
      for (const field of Object.keys(r)) if (!fields.includes(field)) errors.push(prefix + ': unexpected ' + field);
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.id || '')) errors.push(prefix + ': invalid ID');
      if (ids.has(r.id)) errors.push(prefix + ': duplicate ID ' + r.id);
      ids.add(r.id);
      if (!regions.includes(r.region)) errors.push(prefix + ': invalid region');
      if (!categories.includes(r.category)) errors.push(prefix + ': invalid category');
      if (!gates.includes(r.gate)) errors.push(prefix + ': invalid gate');
      if (!['path','policy','verify'].includes(r.kind)) errors.push(prefix + ': invalid kind');
      try { const u = new URL(r.url); if (u.protocol !== 'https:' || u.username || u.password) throw Error(); } catch { errors.push(prefix + ': invalid HTTPS source URL'); }
      const d = new Date(r.reviewedOn + 'T00:00:00Z');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(r.reviewedOn || '') || !Number.isFinite(+d) || d.toISOString().slice(0,10) !== r.reviewedOn) errors.push(prefix + ': invalid review date');
    }
    return errors;
  }
  function filter(records, {region='all',category='all',gate='all',q=''}={}) {
    q=q.toLowerCase().trim();
    return records.filter(r=>(region==='all'||r.region===region)&&(category==='all'||r.category===category)&&(gate==='all'||r.gate===gate)&&(!q||Object.values(r).join(' ').toLowerCase().includes(q)));
  }
  function csvCell(x) {
    let value = String(x);
    if (/^[\s\uFEFF]*[=+\-@]/.test(value) || /^[\t\r\n]/.test(value)) value = "'" + value;
    return '"' + value.replace(/"/g,'""') + '"';
  }
  function csv(records, reviewed=new Set()) {
    const headers=['ID','Jurisdiction','Location','Workstream','Decision gate','Evidence status','Source type','Title','Evidence','Authority','Next verification step','Suggested deliverable','Official source','Source URL','Evidence reviewed date','Marked reviewed'];
    const rows=records.map(r=>[r.id,r.region,r.location,r.category,r.gate,r.status,r.sourceType,r.title,r.evidence,r.authority,r.next,r.deliverable,r.source,r.url,r.reviewedOn,reviewed.has(r.id)?'Yes':'No']);
    return [headers,...rows].map(row=>row.map(csvCell).join(',')).join('\r\n');
  }
  return {fields,regions,categories,gates,validate,filter,csvCell,csv};
});
