'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'), vm=require('node:vm');
const records=require('./evidence.json'), model=require('./evidence-model.js');
test('all records conform to the schema, with unique stable IDs and HTTPS sources',()=>assert.deepEqual(model.validate(records),[]));
test('duplicate IDs, invalid source protocol, missing metadata, impossible dates fail',()=>{
  const bad=structuredClone(records);
  bad[1].id=bad[0].id; bad[2].url='http://invalid.example'; delete bad[3].authority; bad[4].reviewedOn='2026-02-30';
  const errors=model.validate(bad).join(';');
  for(const s of ['duplicate ID','invalid HTTPS','missing authority','invalid review date']) assert.ok(errors.includes(s),s);
});
test('workstream, gate, region and case-insensitive keyword filters intersect',()=>{
  assert.equal(model.filter(records).length,records.length);
  assert.deepEqual(model.filter(records,{region:'VA',category:'Curb access & GIS',gate:'Curb & right-of-way',q:'FREDERICKSBURG'}).map(r=>r.id),['fxbg-curb']);
  assert.equal(model.filter(records,{region:'MD',q:'unfindable-test'}).length,0);
});
test('all supported regions, categories and gates are represented',()=>{
  for(const [field,values] of [['region',model.regions],['category',model.categories],['gate',model.gates]]) for(const value of values) assert.ok(records.some(r=>r[field]===value),value);
});
test('recommendations are labeled, not presented as authorization',()=>{
  const r=records.find(x=>x.id==='va-ctb-2026');
  assert.equal(r.kind,'policy'); assert.match(r.status,/not enacted/i); assert.match(r.evidence,/do not grant/i);
});
test('CSV escapes quotes, mitigates spreadsheet formula injection, preserves review status',()=>{
  assert.equal(model.csvCell('a"b'),'"a""b"'); assert.equal(model.csvCell('=1+1'),'"\'=1+1"');
  const text=model.csv([records[0]],new Set([records[0].id]));
  assert.ok(text.endsWith('"Yes"')); assert.ok(text.includes('"Decision gate"')); assert.ok(text.includes(records[0].reviewedOn));
});
test('browser data is exactly consistent with canonical JSON',()=>{
  const ctx={};vm.createContext(ctx);vm.runInContext(fs.readFileSync(require.resolve('./evidence.generated.js'),'utf8'),ctx);
  assert.equal(JSON.stringify(ctx.CIVICSPAN_EVIDENCE),JSON.stringify(records));
});

test('Pennsylvania spans all decision gates and separates certification from passenger service',()=>{
  const pa=model.filter(records,{region:'PA'});
  assert.equal(pa.length,9);
  for(const gate of model.gates) assert.ok(pa.some(r=>r.gate===gate),gate);
  assert.equal(model.filter(records,{region:'PA',q:'passenger-service authority'})[0].id,'pa-passenger-service');
  assert.equal(pa.find(r=>r.id==='pa-passenger-service').kind,'verify');
});
