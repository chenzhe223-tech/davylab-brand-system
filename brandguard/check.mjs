export function checkBrand(m,evidence){
 const errors=[],notes=[], excluded=['professional','employer','business-document','private','ordinary-chat','third-party'];
 const result=(status,visual_status='NOT VERIFIED')=>({status,errors,notes,visual_status});
 if(!m||typeof m!=='object'||Array.isArray(m)){errors.push('Manifest must be an object');return result('FAIL')}
 if(excluded.includes(m.scope)){notes.push('Excluded: skip brand checks and asset loading');return result('SKIP','NOT APPLICABLE')}
 if(!['personal-product','public-creative','brand-infrastructure'].includes(m.scope))errors.push('Explicit supported scope required');
 const name=typeof m.product_name==='string'?m.product_name.trim():'';
 if(!name)errors.push('Product/title required');
 if(m.scope==='personal-product'&&/^DAVYLAB(?:[\s:：·—–_-]|$)/i.test(name)&&m.explicit_prefix_approval!==true)errors.push('Unauthorized DAVYLAB product prefix');
 if(!['independent','standard'].includes(m.ui_mode))errors.push('Choose independent or standard UI');
 if(!['By DAVYLAB','DAVYLAB 出品'].includes(m.endorsement))errors.push('Use approved endorsement');
 if(m.scope!=='brand-infrastructure'&&m.endorsement_hierarchy!=='secondary')errors.push('Endorsement must be secondary');
 if(!['new','existing','creative','infrastructure'].includes(m.integration))errors.push('Integration type required');
 if(m.integration==='existing'&&m.preserve_existing!==true)errors.push('Existing app requires preservation plan');
 if(typeof evidence==='string'){
  if(!evidence.includes(name)||!evidence.includes(m.endorsement))errors.push('Evidence text lacks name or endorsement');
  notes.push('Text presence only; not visual or functional verification');
 }else notes.push('No artifact text evidence');
 notes.push('Actual UI, functionality and deployment require independent evidence');
 return result(errors.length?'FAIL':typeof evidence==='string'?'PASS':'NOT VERIFIED');
}
