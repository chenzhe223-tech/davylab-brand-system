// Explicit opt-in. Call only in a personal product's footer or about view.
export function endorse(target,scope,url='https://chenzhe223-tech.github.io/'){
 if(scope!=='personal-product'||!target||/By DAVYLAB|DAVYLAB 出品/i.test(target.textContent))return false
 const a=target.ownerDocument.createElement('a')
 a.textContent='By DAVYLAB'
 a.href=new URL(url).href
 if(a.protocol!=='https:')throw Error('HTTPS required')
 a.style.cssText='font:500 12px/1.6 system-ui;color:inherit;text-transform:none;white-space:nowrap'
 target.append(a)
 return true
}
