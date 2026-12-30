const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/sql-wasm-inline-hPG93BKy.js","assets/rolldown-runtime-hePW80VL.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-hePW80VL.js";import{o as t,u as n}from"./boundary-log-DUxLPlqO.js";import{t as r}from"./preload-helper-Cysa2YVg.js";import{i,n as a}from"./cairo-time-BdNWkynr.js";import{a as o}from"./invoice-order-oKwUt8-l.js";import{H as s,b as c,et as l,nt as u}from"./accounting-jFhbrLNZ.js";import{i as d,n as f,o as p,r as m}from"./balance-keys-cMW3ToLV.js";var h=`
CREATE TABLE IF NOT EXISTS invoices (
  id TEXT PRIMARY KEY, number TEXT, type TEXT, party_id TEXT, party_name TEXT,
  -- آخر رقم في رقم المستند كعدد: ترتيب «الأحدث» في البرنامج بيفرّق بين الفواتير اللي
  -- ليها نفس الوقت برقمها (الأعلى هو الأحدث)، فالقاعدة لازم تعرف نفس الرقم عشان الصفحة
  -- اللي بتطلع منها تبقى بنفس ترتيب الشاشة بالحرف.
  number_tail INTEGER,
  total REAL, paid REAL, created_at TEXT, updated_at TEXT, ref_invoice_id TEXT,
  created_by TEXT, branch_id TEXT, payload TEXT,
  -- أثر المستند على رصيد طرفه (٢٧ ديسمبر ٢٠٢٦): نفس invoiceEffect بتتحسب وقت الإدخال وبتتخزن
  -- جاهزة، فمجموع الرصيد في SQL بيساوي حساب JS بالحرف. kept = 0 للمستند اللي uniqueInvoicesByIdentity
  -- شالته (نسخة تانية لنفس المستند)، و party_key = المفتاح بعد توحيد المعرّفات (canonicalPartyMap).
  party_key TEXT, party_side TEXT, party_effect REAL, kept INTEGER DEFAULT 1,
  -- أعمدة محسوبة بنفس دوال البرنامج عند الإدخال: يوم وشهر القاهرة وأثر البيع.
  -- كده أي تجميع في SQL بيساوي حساب JS بالحرف، ومفيش نسخة تانية من قاعدة الحساب.
  cairo_day TEXT, cairo_month TEXT, sales_effect REAL
);
CREATE TABLE IF NOT EXISTS index_meta (key TEXT PRIMARY KEY, value TEXT);
CREATE TABLE IF NOT EXISTS invoice_items (
  id TEXT PRIMARY KEY, invoice_id TEXT, product_id TEXT, qty REAL, price REAL, total REAL,
  unit_factor REAL, unit TEXT, unit_cost REAL
);
CREATE TABLE IF NOT EXISTS parties (
  id TEXT PRIMARY KEY, kind TEXT, name TEXT, phone TEXT, opening_balance REAL, payload TEXT,
  side TEXT
);
CREATE TABLE IF NOT EXISTS payments (
  id TEXT PRIMARY KEY, party_id TEXT, party_type TEXT, amount REAL, method TEXT,
  paid_at TEXT, invoice_id TEXT, payload TEXT,
  party_key TEXT, party_side TEXT, voucher_delta REAL
);
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY, name TEXT, code TEXT, qty REAL, sale_price REAL, cost_price REAL, payload TEXT
);
CREATE INDEX IF NOT EXISTS i_inv_date ON invoices(created_at);
-- ترتيب الصفحة بيفضل ثابت مع الحجم (٢٠ ديسمبر ٢٠٢٦): pageInvoices بترتّب بأربع مفاتيح
-- (created_at · number_tail · id)، ومن غير فهرس مطابق كان SQLite بيعمل ترتيب كامل لكل صفحة —
-- ٣٠٨ مللي على ٢٠٠ ألف صف، وبيكبر خطيًا مع العدد. الفهرس ده بيخلّي الترتيب يمشي على الفهرس.
CREATE INDEX IF NOT EXISTS i_inv_page ON invoices(created_at DESC, number_tail DESC, id DESC);
CREATE INDEX IF NOT EXISTS i_inv_party ON invoices(party_id);
CREATE INDEX IF NOT EXISTS i_inv_type ON invoices(type);
CREATE INDEX IF NOT EXISTS i_inv_day ON invoices(cairo_day);
CREATE INDEX IF NOT EXISTS i_inv_month ON invoices(cairo_month);
CREATE INDEX IF NOT EXISTS i_line_inv ON invoice_items(invoice_id);
CREATE INDEX IF NOT EXISTS i_line_prod ON invoice_items(product_id);
CREATE INDEX IF NOT EXISTS i_pay_party ON payments(party_id);
CREATE INDEX IF NOT EXISTS i_pay_date ON payments(paid_at);
CREATE INDEX IF NOT EXISTS i_prod_name ON products(name);
CREATE INDEX IF NOT EXISTS i_prod_code ON products(code);
`,g=null,_=0;function v(){return _}var y=class extends Error{constructor(e){super(`local database engine could not start: ${e}`),this.name=`WasmInitError`}},b=!1;function x(){return g||=(async()=>{try{let{default:t}=await r(async()=>{let{default:t}=await import(`./sql-wasm-inline-hPG93BKy.js`).then(t=>e(t.t(),1));return{default:t}},__vite__mapDeps([0,1]));return await t()}catch(e){let r=String(e?.message??e);throw b||(b=!0,t({kind:`error`,message:`wasm-init: ${r}`.slice(0,300),screen:n()})),new y(r.slice(0,200))}})(),g}function S(e){try{let t=e.prepare(`SELECT value FROM index_meta WHERE key = 'lean'`);try{return t.step()?String(t.get()[0]??``)===`1`:!1}finally{t.free()}}catch{return!1}}async function C(){let e=new(await(x())).Database;return e.run(h),e}function w(e,t,n,r){let l=c(t);e.run(`INSERT OR REPLACE INTO invoices
       (id, number, type, party_id, party_name, number_tail, total, paid, created_at, updated_at,
        ref_invoice_id, created_by, branch_id, payload, cairo_day, cairo_month, sales_effect,
        party_key, party_side, party_effect, kept)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,[t.id,t.number??null,t.invoice_type,t.party_id??null,t.party_name??null,o(t.number),Number(t.total)||0,Number(t.paid_amount)||0,t.created_at??null,t.updated_at??null,t.ref_invoice_id??null,t.created_by??null,t.branch_id??null,JSON.stringify(t),a(t.created_at),i(t.created_at),s(t),n,l?l.side:null,l?.amount??0,+!!r])}function T(e,t,n){let r=t.party_type===`supplier`?`supplier`:`customer`;e.run(`INSERT OR REPLACE INTO payments
       (id, party_id, party_type, amount, method, paid_at, invoice_id, payload, party_key, party_side, voucher_delta)
     VALUES (?,?,?,?,?,?,?,?,?,?,?)`,[t.id,t.party_id??null,t.party_type??null,Number(t.amount)||0,t.method??null,t.paid_at??t.created_at??null,t.invoice_id??null,JSON.stringify(t),n,r,u(t.party_type,t.direction??null,Number(t.amount)||0)])}function E(e,t){let n=o(t.number);if(n===null)return!1;let r=e.prepare(`SELECT id FROM invoices WHERE number_tail = ? AND kept = 1 AND id <> ? LIMIT 1`);try{return r.bind([n,String(t.id??``)]),r.step()}finally{r.free()}}async function D(e){let t=await C(),n=e.invoices??[],r=e.lean===!0,h=r?[]:e.invoice_items??[],g=p(e.customers??[],e.suppliers??[]),_=e.payments??[],v=e.products??[],y=m(g),b=new Set(l(n).map(e=>String(e.id??``))),x=new Map;for(let e of g){let t=String(e.id??``);t&&x.set(t,d(e))}t.run(`BEGIN`);let S=t.prepare(`INSERT OR REPLACE INTO invoices
       (id, number, type, party_id, party_name, number_tail, total, paid, created_at, updated_at,
        ref_invoice_id, created_by, branch_id, payload, cairo_day, cairo_month, sales_effect,
        party_key, party_side, party_effect, kept)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);for(let e of n)S.run([e.id,e.number??null,e.invoice_type,e.party_id??null,e.party_name??null,o(e.number),Number(e.total)||0,Number(e.paid_amount)||0,e.created_at??null,e.updated_at??null,e.ref_invoice_id??null,e.created_by??null,e.branch_id??null,r?null:JSON.stringify(e),a(e.created_at),i(e.created_at),s(e),f(y,e.party_id??null),(()=>{let t=c(e);return t?t.side:null})(),c(e)?.amount??0,+!!b.has(String(e.id??``))]);S.free(),t.run(`INSERT OR REPLACE INTO index_meta (key, value) VALUES ('built_at', ?), ('lean', ?), ('invoices', ?), ('payments', ?)`,[new Date().toISOString(),r?`1`:`0`,String(n.length),String(_.length)]);let w=t.prepare(`INSERT OR REPLACE INTO invoice_items
       (id, invoice_id, product_id, qty, price, total, unit_factor, unit, unit_cost)
     VALUES (?,?,?,?,?,?,?,?,?)`);for(let e of h)w.run([String(e.id??``),String(e.invoice_id??``),e.product_id?String(e.product_id):null,Number(e.qty)||0,Number(e.price)||0,Number(e.total)||0,Number(e.unit_factor)||1,e.unit?String(e.unit):null,Number.isFinite(Number(e.unit_cost))?Number(e.unit_cost):null]);w.free();let T=t.prepare(`INSERT OR REPLACE INTO parties (id, kind, name, phone, opening_balance, payload, side) VALUES (?,?,?,?,?,?,?)`);for(let e of g)T.run([e.id,e.kind??e.party_type??null,e.name??null,e.phone??null,Number(e.opening_balance)||0,JSON.stringify(e),d(e)]);T.free();let E=t.prepare(`INSERT OR REPLACE INTO payments
       (id, party_id, party_type, amount, method, paid_at, invoice_id, payload, party_key, party_side, voucher_delta)
     VALUES (?,?,?,?,?,?,?,?,?,?,?)`);for(let e of _)E.run([e.id,e.party_id??null,e.party_type??null,Number(e.amount)||0,e.method??null,e.paid_at??e.created_at??null,e.invoice_id??null,JSON.stringify(e),f(y,e.party_id??null),e.party_type===`supplier`?`supplier`:`customer`,u(e.party_type===`supplier`?`supplier`:`customer`,e.direction??null,Number(e.amount)||0)]);E.free();let D=t.prepare(`INSERT OR REPLACE INTO products VALUES (?,?,?,?,?,?,?)`);for(let e of v)D.run([e.id,e.name??null,e.code??null,Number(e.qty)||0,Number(e.sale_price)||0,Number(e.cost_price)||0,JSON.stringify(e)]);return D.free(),t.run(`COMMIT`),t}var O=(e,t,n=[])=>{let r=e.prepare(t);try{if(r.bind(n),!r.step())return 0;let e=r.get();return Number(e[0])||0}finally{r.free()}},k=e=>O(e,`SELECT COUNT(*) FROM invoices`),A=e=>O(e,`SELECT COALESCE(SUM(sales_effect),0) FROM invoices`),j=e=>O(e,`SELECT COALESCE(SUM(paid),0) FROM invoices`),M=e=>O(e,`SELECT COALESCE(SUM(qty),0) FROM products`),N=e=>O(e,`SELECT COALESCE(SUM(CASE WHEN type = 'purchase' THEN total WHEN type = 'purchase_return' THEN -total ELSE 0 END),0) FROM invoices`),P=(e,t)=>O(e,`SELECT COALESCE(SUM(sales_effect),0) FROM invoices WHERE cairo_month = ?`,[t]),F=(e,t)=>O(e,`SELECT COALESCE(SUM(sales_effect),0) FROM invoices WHERE cairo_day = ?`,[t]);function I(e,t,n){let r=e.prepare(`SELECT COALESCE(SUM(CASE WHEN sales_effect > 0 THEN sales_effect ELSE 0 END),0),
            COALESCE(SUM(CASE WHEN sales_effect < 0 THEN -sales_effect ELSE 0 END),0)
       FROM invoices WHERE kept = 1 AND ${t} = ?`);try{if(r.bind([n]),!r.step())return{sales:0,returns:0,net:0};let e=r.get(),t=Math.round((Number(e[0])||0)*100)/100,i=Math.round((Number(e[1])||0)*100)/100;return{sales:t,returns:i,net:Math.round((t-i)*100)/100}}finally{r.free()}}var L=(e,t)=>I(e,`cairo_day`,t),R=(e,t)=>I(e,`cairo_month`,t),z=e=>O(e,`SELECT COUNT(*) FROM invoices WHERE kept = 1`);function B(e,t=0,n=50){let r=e.prepare(`SELECT payload FROM invoices ORDER BY created_at DESC, number_tail DESC, id DESC LIMIT ? OFFSET ?`);try{r.bind([n,t]);let e=[];for(;r.step();)e.push(JSON.parse(String(r.get()[0])));return e}finally{r.free()}}function V(e){let t=new Map,n=(e,n)=>{if(!Number.isFinite(n)||n===0){t.has(e)||t.set(e,0);return}t.set(e,(t.get(e)??0)+n)},r=e.prepare(`
    SELECT side, key, delta FROM (
      SELECT side, id AS key, COALESCE(opening_balance,0) AS delta FROM parties WHERE id IS NOT NULL
      UNION ALL
      SELECT party_side AS side, party_key AS key, party_effect AS delta
        FROM invoices WHERE kept = 1 AND party_key IS NOT NULL AND party_side IS NOT NULL
      UNION ALL
      SELECT party_side AS side, party_key AS key, voucher_delta AS delta
        FROM payments WHERE party_key IS NOT NULL AND party_side IS NOT NULL
    )`);try{for(;r.step();){let e=r.get();n(`${String(e[0])}:${String(e[1])}`,Number(e[2])||0)}}finally{r.free()}return t}function H(e){let t=new Map,n=e.prepare(`
    SELECT key, MAX(at) AS last FROM (
      SELECT party_id AS key, created_at AS at FROM invoices WHERE kept = 1 AND party_id IS NOT NULL
      UNION ALL
      SELECT party_id AS key, paid_at AS at FROM payments WHERE party_id IS NOT NULL
    ) WHERE at IS NOT NULL GROUP BY key`);try{for(;n.step();){let e=n.get(),r=Date.parse(String(e[1]??``));Number.isFinite(r)&&t.set(String(e[0]),r)}}finally{n.free()}return t}function U(e,t=50){let n=e.prepare(`
    SELECT p.id,
           COALESCE(p.opening_balance,0)
           + COALESCE((SELECT SUM(i.total) FROM invoices i WHERE i.party_id = p.id AND i.type IN ('cash_sale','credit_sale','purchase')),0)
           - COALESCE((SELECT SUM(pay.amount) FROM payments pay WHERE pay.party_id = p.id),0)
           AS balance
    FROM parties p
    ORDER BY balance DESC
    LIMIT ?`);try{n.bind([t]);let e=[];for(;n.step();){let t=n.get();e.push({id:String(t[0]),balance:Number(t[1])||0})}return e}finally{n.free()}}var W=e=>Math.round(e*100)/100;function G(e,t,n,r){let i={invoices:{js:n.count,sql:k(e)},salesTotal:{js:n.sales,sql:A(e)},paidTotal:{js:n.paid,sql:j(e)},stock:{js:n.stock,sql:M(e)},monthSales:{js:n.monthSales,sql:P(e,n.month)},daySales:{js:n.daySales,sql:F(e,n.day)}},a=[];for(let[e,t]of Object.entries(i))W(t.js)!==W(t.sql)&&a.push(`${e}: ${t.js} ≠ ${t.sql}`);let o=[...t.customers??[],...t.suppliers??[]],s=t.invoices??[],c=t.payments??[],l=e=>{let t=Number(o.find(t=>t.id===e)?.opening_balance)||0,n=s.filter(t=>t.party_id===e&&[`cash_sale`,`credit_sale`,`purchase`].includes(t.invoice_type)).reduce((e,t)=>e+(Number(t.total)||0),0),r=c.filter(t=>t.party_id===e).reduce((e,t)=>e+(Number(t.amount)||0),0);return t+n-r};for(let t of U(e,50)){let e=r?.get(t.id),n=W(e===void 0?l(t.id):e),i=W(t.balance);n!==i&&a.push(`balance ${t.id}: ${n} ≠ ${i}`)}if(r){let t=V(e),n=new Set([...r.keys(),...t.keys()]);for(let e of n){let n=W(r.get(e)??0),i=W(t.get(e)??0);n!==i&&a.push(`partyBalance ${e}: ${n} ≠ ${i}`)}}return{ok:a.length===0,diffs:a,numbers:i}}function K(e,t){let n=e=>{let t=e;for(let e of[`updated_at`,`created_at`,`paid_at`]){let n=Date.parse(String(t?.[e]??``));if(Number.isFinite(n)&&n>0)return n}return 0},r=null;try{r=typeof t==`string`?JSON.parse(t):t}catch{r=null}let i=n(r);if(i===0)return!1;let a=n(e);return a!==0&&a<i}function q(e,t,n){e.run(`DELETE FROM invoice_items WHERE invoice_id = ?`,[t]);let r=e.prepare(`INSERT OR REPLACE INTO invoice_items
       (id, invoice_id, product_id, qty, price, total, unit_factor, unit, unit_cost)
     VALUES (?,?,?,?,?,?,?,?,?)`);try{for(let e of n){let n=String(e.id??``);n&&r.run([n,String(e.invoice_id??t),e.product_id?String(e.product_id):null,Number(e.qty)||0,Number(e.price)||0,Number(e.total)||0,Number(e.unit_factor)||1,e.unit?String(e.unit):null,e.unit_cost===void 0||e.unit_cost===null?null:Number(e.unit_cost)])}}finally{r.free()}}function J(e,t){try{switch(t.kind){case`count`:return{ok:!0,value:k(e)};case`page`:return{ok:!0,value:B(e,t.offset,t.limit??50)};case`balances`:return{ok:!0,value:U(e,t.limit??50)};case`upsertInvoice`:e.run(`BEGIN`);try{w(e,t.row,t.partyKey,!E(e,t.row)),t.lines&&q(e,String(t.row.id),t.lines),e.run(`COMMIT`)}catch(t){throw e.run(`ROLLBACK`),t}return{ok:!0,value:!0};case`deleteInvoice`:return e.run(`DELETE FROM invoice_items WHERE invoice_id = ?`,[t.id]),e.run(`DELETE FROM invoices WHERE id = ?`,[t.id]),{ok:!0,value:!0};case`upsertPayment`:return T(e,t.row,t.partyKey),{ok:!0,value:!0};case`linesForInvoices`:{if(S(e))return{ok:!0,value:null};if(t.ids.length===0)return{ok:!0,value:[]};let n=[],r=t.ids.map(()=>`?`).join(`,`),i=e.prepare(`SELECT id, invoice_id, product_id, qty, price, total, unit_factor, unit, unit_cost
             FROM invoice_items WHERE invoice_id IN (${r})`);try{for(i.bind(t.ids);i.step();){let[e,t,r,a,o,s,c,l,u]=i.get();n.push({id:e,invoice_id:t,product_id:r,qty:a,price:o,total:s,unit_factor:c,unit:l,unit_cost:u})}}finally{i.free()}return{ok:!0,value:n}}case`deletePayment`:return e.run(`DELETE FROM payments WHERE id = ?`,[t.id]),{ok:!0,value:!0};case`missingInvoices`:{let n=new Set,r=e.prepare(`SELECT id FROM invoices`);try{for(;r.step();)n.add(String(r.get()[0]))}finally{r.free()}return{ok:!0,value:t.ids.filter(e=>!n.has(e))}}case`missingPayments`:{let n=new Set,r=e.prepare(`SELECT id FROM payments`);try{for(;r.step();)n.add(String(r.get()[0]))}finally{r.free()}return{ok:!0,value:t.ids.filter(e=>!n.has(e))}}case`changedPayments`:{let n=[],r=e.prepare(`SELECT voucher_delta, party_side, party_id, amount, invoice_id, payload FROM payments WHERE id = ?`);try{for(let e of t.rows){let t=String(e?.id??``);if(!t)continue;r.bind([t]);let i=null;if(r.step()&&(i=r.get()),r.reset(),!i||K(e,i[5]))continue;let a=e,o=a.party_type===`supplier`?`supplier`:`customer`,s=u(a.party_type,a.direction??null,Number(a.amount)||0),c=Math.abs(Number(i[0])-Number(s))>.005,l=String(i[1]??``)!==o,d=String(i[2]??``)!==String(a.party_id??``),f=Math.abs(Number(i[3])-(Number(a.amount)||0))>.005;(c||l||d||f)&&n.push(t)}}finally{r.free()}return{ok:!0,value:n}}case`changedInvoices`:{let n=[],r=e.prepare(`SELECT party_effect, party_side, party_id, kept, payload FROM invoices WHERE id = ?`);try{for(let e of t.rows){let t=String(e?.id??``);if(!t)continue;r.bind([t]);let i=null;if(r.step()&&(i=r.get()),r.reset(),!i||K(e,i[4]))continue;let a=c(e),o=a&&Number(a.amount)||0,s=Math.abs(Number(i[0])-o)>.005,l=String(i[2]??``)!==String(e.party_id??``);(s||l)&&n.push(t)}}finally{r.free()}return{ok:!0,value:n}}case`balancesExact`:return{ok:!0,value:[...V(e).entries()].map(([e,t])=>({key:e,balance:t}))};case`partyLastAt`:return{ok:!0,value:[...H(e).entries()].map(([e,t])=>({key:e,at:t}))};case`salesTotal`:return{ok:!0,value:A(e)};case`purchasesTotal`:return{ok:!0,value:N(e)};case`paidTotal`:return{ok:!0,value:j(e)};case`stockTotal`:return{ok:!0,value:M(e)};case`salesMonth`:return{ok:!0,value:P(e,t.month)};case`salesDay`:return{ok:!0,value:F(e,t.day)};case`salesDaySplit`:return{ok:!0,value:L(e,t.day)};case`salesMonthSplit`:return{ok:!0,value:R(e,t.month)};case`countKept`:return{ok:!0,value:z(e)};case`countPayments`:return{ok:!0,value:O(e,`SELECT COUNT(*) FROM payments`)};case`paymentRow`:{let n=e.prepare(`SELECT payload FROM payments WHERE id = ?`);try{return n.bind([t.id]),n.step()?{ok:!0,value:JSON.parse(String(n.get()[0]))}:{ok:!0,value:null}}finally{n.free()}}default:return{ok:!1,error:`unknown request`}}}catch(e){return{ok:!1,error:e?.message??`query failed`}}}export{v as i,G as n,J as r,D as t};