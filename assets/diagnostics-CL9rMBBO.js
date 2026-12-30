var e=[];function t(t,n={}){try{e.push({at:new Date().toISOString(),tag:t,payload:n}),e.length>200&&e.shift()}catch{}}function n(){return[...e]}function r(){e.length=0}function i(e={}){return[Object.entries(e).map(([e,t])=>`${e}: ${typeof t==`string`?t:JSON.stringify(t)}`).join(`
`),n().map(e=>`${e.at} · ${e.tag} · ${JSON.stringify(e.payload)}`).join(`
`)].filter(Boolean).join(`

`)}export{t as i,n,i as r,r as t};