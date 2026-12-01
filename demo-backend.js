// DEMO BACKEND — in-memory sample data, replaces Supabase for the shareable preview
(function(){
  const U = { id: 'demo', email: 'demo@maalenergy.com' };
  const iso = d => { const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); return x.toISOString().slice(0,10); };
  const ago = n => { const d = new Date(); d.setDate(d.getDate() - n); return iso(d); };
  const monthsAgo = (m, extra) => { const d = new Date(); d.setMonth(d.getMonth() - m); d.setDate(d.getDate() - (extra||0)); return iso(d); };
  let seq = 0; const id = () => 'd' + (++seq);
  const ts = n => new Date(Date.now() - n * 864e5).toISOString();

  const P = {};
  const prod = (k, name, category, brand, spec, cost, price, qty, min, war, ser, unit) => { P[k] = { id: id(), user_id: U.id, name, category, brand, spec, unit: unit || 'pcs', cost, price, qty, min_qty: min, warranty_months: war, has_serial: ser, active: true, created_at: ts(60) }; };
  prod('pan', 'Solar panel', 'Panel', 'Jinko', '550W', 88, 125, 34, 8, 120, true);
  prod('pan2', 'Solar panel', 'Panel', 'Longi', '450W', 72, 105, 6, 8, 120, true);
  prod('bat', 'Lithium battery', 'Battery', 'Felicity', '12.8V 200Ah', 410, 560, 9, 3, 36, true);
  prod('bat2', 'Gel battery', 'Battery', 'Narada', '12V 200Ah', 160, 215, 2, 3, 12, true);
  prod('inv', 'Hybrid inverter', 'Inverter', 'Growatt', '3kW 24V', 260, 360, 7, 2, 24, true);
  prod('inv2', 'Hybrid inverter', 'Inverter', 'Growatt', '5kW 48V', 520, 690, 3, 2, 24, true);
  prod('mppt', 'MPPT charge controller', 'Charge controller', 'Victron', '60A', 95, 140, 5, 2, 24, true);
  prod('cab', 'Solar DC cable', 'Cable', 'Generic', '6mm', 0.9, 1.5, 420, 100, 0, false, 'metre');
  prod('brk', 'DC breaker', 'Breaker / Fuse', 'Chint', '63A', 6, 12, 25, 6, 0, false);
  prod('mnt', 'Roof mounting kit', 'Mounting & accessories', 'Generic', '4 panels', 28, 45, 12, 4, 0, false);
  prod('led', 'LED bulb', 'Lights & appliances', 'Philips', '9W', 1.5, 3, 140, 30, 6, false);
  const PRODUCTS = Object.values(P).reverse();

  const PKG = [
    { id: id(), user_id: U.id, name: 'Small home 1kW', description: 'Runs 8 lights, TV, fans and phone charging, with power through the night.', items: [{ product_id: P.pan.id, qty: 2 }, { product_id: P.bat.id, qty: 1 }, { product_id: P.inv.id, qty: 1 }, { product_id: P.cab.id, qty: 20 }, { product_id: P.mnt.id, qty: 1 }], price: 1250, install_fee: 60, panel_w: 1100, battery_wh: 2560, inverter_w: 3000, created_at: ts(50) },
    { id: id(), user_id: U.id, name: 'Family home 2.2kW', description: 'Adds a fridge and water pump to a full household load.', items: [{ product_id: P.pan.id, qty: 4 }, { product_id: P.bat.id, qty: 2 }, { product_id: P.inv.id, qty: 1 }, { product_id: P.cab.id, qty: 30 }, { product_id: P.mnt.id, qty: 1 }, { product_id: P.brk.id, qty: 2 }], price: 2190, install_fee: 90, panel_w: 2200, battery_wh: 5120, inverter_w: 3000, created_at: ts(50) },
    { id: id(), user_id: U.id, name: 'Shop / office 3.3kW', description: 'For a shop or office with computers, fridge and AC part of the day.', items: [{ product_id: P.pan.id, qty: 6 }, { product_id: P.bat.id, qty: 3 }, { product_id: P.inv2.id, qty: 1 }, { product_id: P.cab.id, qty: 40 }, { product_id: P.mnt.id, qty: 2 }, { product_id: P.brk.id, qty: 2 }], price: 3450, install_fee: 120, panel_w: 3300, battery_wh: 7680, inverter_w: 5000, created_at: ts(50) }
  ];

  const C = ['Abdirahman Yusuf||Jigjiga Yar, Hargeisa', 'Hodan Ismail||26 June, Hargeisa', 'Farah Electronics||Main market, Hargeisa', 'Mustafe Ali||Masalaha, Hargeisa', 'Sahra Mohamed||Gacan Libaax, Hargeisa', 'Al-Huda School||Ahmed Dhagax, Hargeisa']
    .map((s, i) => { const [name, phone, address] = s.split('|'); return { id: id(), user_id: U.id, name, phone, address, notes: '', created_at: ts(40 - i) }; });

  let no = 1;
  const line = (k, qty, price, serials, pkg) => ({ product_id: P[k].id, name: P[k].name + ' ' + P[k].spec, qty, price: price ?? P[k].price, cost: P[k].cost, warranty_months: P[k].warranty_months, serials: serials || [], pkg: pkg || null });
  const sale = (daysAgo, cust, items, paid, method, discount) => { const total = items.reduce((a, i) => a + i.qty * i.price, 0) - (discount || 0); return { id: id(), no: ++no, user_id: U.id, customer_id: cust ? cust.id : null, date: ago(daysAgo), items, discount: discount || 0, total: Math.round(total * 100) / 100, paid: paid == null ? Math.round(total * 100) / 100 : paid, method, notes: '', created_at: ts(daysAgo) }; };
  const inst = fee => ({ product_id: null, name: 'Installation', qty: 1, price: fee, cost: 0, warranty_months: 0, serials: [] });
  const SALES = [
    sale(27, C[0], [line('pan', 2, 118, ['JK550-24A118', 'JK550-24A119'], 'Small home 1kW'), line('bat', 1, 528, ['FL200-88213'], 'Small home 1kW'), line('inv', 1, 340, ['GW3K-55120'], 'Small home 1kW'), line('cab', 20, 1.4, [], 'Small home 1kW'), line('mnt', 1, 42.6, [], 'Small home 1kW'), inst(60)], 1310, 'Zaad'),
    sale(22, C[2], [line('led', 40), line('brk', 4), line('cab', 50)], null, 'Cash'),
    sale(18, C[5], [line('pan', 6, 116, ['JK550-24B201','JK550-24B202','JK550-24B203','JK550-24B204','JK550-24B205','JK550-24B206'], 'Shop / office 3.3kW'), line('bat', 3, 522, ['FL200-90011','FL200-90012','FL200-90013'], 'Shop / office 3.3kW'), line('inv2', 1, 641, ['GW5K-71004'], 'Shop / office 3.3kW'), line('cab', 40, 1.39, [], 'Shop / office 3.3kW'), line('mnt', 2, 41.8, [], 'Shop / office 3.3kW'), line('brk', 2, 11.2, [], 'Shop / office 3.3kW'), inst(120)], 2500, 'Bank'),
    sale(12, C[1], [line('bat2', 1, null, ['ND200-4410']), line('mppt', 1, null, ['VC60-33019'])], 255, 'eDahab'),
    sale(9, null, [line('led', 10), line('cab', 15)], null, 'Cash'),
    sale(6, C[3], [line('pan', 4, 119, ['JK550-24C310','JK550-24C311','JK550-24C312','JK550-24C313'], 'Family home 2.2kW'), line('bat', 2, 531, ['FL200-91200','FL200-91201'], 'Family home 2.2kW'), line('inv', 1, 342, ['GW3K-55881'], 'Family home 2.2kW'), line('cab', 30, 1.42, [], 'Family home 2.2kW'), line('mnt', 1, 42.8, [], 'Family home 2.2kW'), line('brk', 2, 11.3, [], 'Family home 2.2kW'), inst(90)], 1500, 'Zaad'),
    sale(3, C[4], [line('pan2', 2, null, ['LG450-7781','LG450-7782']), line('mppt', 1, null, ['VC60-33102'])], null, 'Zaad'),
    sale(1, C[2], [line('led', 30), line('brk', 3)], null, 'Cash'),
    sale(0, null, [line('cab', 25), line('brk', 2)], null, 'Cash'),
    sale(0, C[0], [line('led', 6)], null, 'Zaad')
  ];
  // an older sale whose warranty ends soon
  const old = sale(0, C[1], [line('bat2', 1, 210, ['ND200-1987'])], null, 'Cash'); old.date = monthsAgo(12, -12); old.no = 1; old.created_at = new Date(old.date + 'T09:00:00').toISOString(); old.items[0].warranty_months = 12;
  SALES.unshift(old); SALES.reverse();
  const SUP = [{ id: id(), user_id: U.id, name: 'Sunrise Solar Trading (Dubai)', phone: '', notes: 'Panels & inverters', created_at: ts(70) }, { id: id(), user_id: U.id, name: 'Berbera Electrical Supply', phone: '', notes: 'Cable, breakers, bulbs', created_at: ts(70) }];
  const PUR = [
    { id: id(), user_id: U.id, supplier_id: SUP[0].id, date: ago(25), items: [{ product_id: P.pan.id, name: 'Solar panel 550W', qty: 30, cost: 88 }, { product_id: P.inv.id, name: 'Hybrid inverter 3kW 24V', qty: 6, cost: 260 }], total: 4200, paid: 3000, notes: 'Container #2', created_at: ts(25) },
    { id: id(), user_id: U.id, supplier_id: SUP[1].id, date: ago(14), items: [{ product_id: P.cab.id, name: 'Solar DC cable 6mm', qty: 300, cost: 0.9 }, { product_id: P.led.id, name: 'LED bulb 9W', qty: 100, cost: 1.5 }], total: 420, paid: 420, notes: '', created_at: ts(14) }
  ];
  const PAY = [{ id: id(), no: 1, user_id: U.id, customer_id: C[1].id, date: ago(5), amount: 40, method: 'eDahab', ref: 'ED-5528841', note: '', balance_after: 50, created_at: ts(5) }];
  const JOBS = [
    { id: id(), user_id: U.id, customer_id: C[0].id, sale_id: SALES.find(s => s.no === 2).id, date: ago(26), location: 'Jigjiga Yar, Hargeisa', technician: 'Mohamed', fee: 60, status: 'Done', notes: '', created_at: ts(26) },
    { id: id(), user_id: U.id, customer_id: C[5].id, sale_id: SALES.find(s => s.no === 4).id, date: ago(16), location: 'Ahmed Dhagax, Hargeisa', technician: 'Mohamed & Ilyas', fee: 120, status: 'Done', notes: 'Roof mounting, 2 strings', created_at: ts(16) },
    { id: id(), user_id: U.id, customer_id: C[3].id, sale_id: SALES.find(s => s.no === 7).id, date: ago(-1), location: 'Masalaha, Hargeisa', technician: 'Ilyas', fee: 90, status: 'Pending', notes: '', created_at: ts(6) },
    { id: id(), user_id: U.id, customer_id: C[4].id, sale_id: null, date: ago(0), location: 'Gacan Libaax, Hargeisa', technician: 'Mohamed', fee: 35, status: 'In progress', notes: 'Rewire panels to new controller', created_at: ts(1) }
  ];
  const CLAIMS = [{ id: id(), user_id: U.id, serial: 'FL200-88213', product_name: 'Lithium battery 12.8V 200Ah', customer_id: C[0].id, date: ago(4), issue: 'Battery shows 60% after a full sunny day', status: 'Open', resolution: '', created_at: ts(4) }];
  const EXP = [['Rent', 400, 28], ['Salaries', 900, 27], ['Electricity / water', 45, 15], ['Transport', 60, 6], ['Advertising', 30, 2]]
    .map(([category, amount, d]) => ({ id: id(), user_id: U.id, date: ago(d), category, amount, note: '', created_at: ts(d) }));

  const DB = {
    settings: [{ user_id: U.id, shop_name: 'Maal Energy', phone: '', address: 'Hargeisa, Somaliland', receipt_note: 'Thank you! Please keep this receipt for warranty.' }],
    products: PRODUCTS, packages: PKG, customers: C.slice().reverse(), sales: SALES.slice().sort((a, b) => b.created_at.localeCompare(a.created_at)),
    payments: PAY, suppliers: SUP, purchases: PUR, supplier_payments: [], jobs: JOBS, claims: CLAIMS, expenses: EXP
  };
  const clone = o => JSON.parse(JSON.stringify(o));
  function Q(t){ this.t = t; this.op = 'select'; this.f = []; this.one = false; this.payload = null; this.rng = null; }
  Q.prototype.select = function(){ return this; };
  Q.prototype.order = function(){ return this; };
  Q.prototype.range = function(a, b){ this.rng = [a, b]; return this; };
  Q.prototype.eq = function(k, v){ this.f.push([k, v]); return this; };
  Q.prototype.single = Q.prototype.maybeSingle = function(){ this.one = true; return this; };
  Q.prototype.insert = function(o){ this.op = 'insert'; this.payload = o; return this; };
  Q.prototype.update = function(o){ this.op = 'update'; this.payload = o; return this; };
  Q.prototype.delete = function(){ this.op = 'delete'; return this; };
  Q.prototype.then = function(res, rej){ try { res(this.exec()); } catch(e){ rej(e); } };
  Q.prototype.exec = function(){
    const T = DB[this.t] || (DB[this.t] = []), m = r => this.f.every(([k, v]) => r[k] === v);
    if(this.op === 'insert'){
      const r = Object.assign({ id: id(), user_id: U.id, created_at: new Date().toISOString() }, (this.t === 'sales' || this.t === 'payments') ? { no: Math.max(0, ...T.map(s => s.no || 0)) + 1 } : {}, clone(this.payload));
      T.unshift(r); return { data: clone(r), error: null };
    }
    if(this.op === 'update'){ const rows = T.filter(m); rows.forEach(r => Object.assign(r, clone(this.payload))); return { data: rows[0] ? clone(rows[0]) : null, error: rows[0] ? null : { message: 'Not found' } }; }
    if(this.op === 'delete'){ DB[this.t] = T.filter(r => !m(r)); return { error: null }; }
    let rows = T.filter(m); if(this.rng) rows = rows.slice(this.rng[0], this.rng[1] + 1);
    return { data: this.one ? (rows[0] ? clone(rows[0]) : null) : clone(rows), error: null };
  };
  window.supabase = { createClient: () => ({
    from: t => new Q(t),
    auth: {
      getSession: async () => ({ data: { session: { user: U } } }),
      signInWithPassword: async () => ({ data: { user: U }, error: null }),
      signOut: async () => {},
      updateUser: async () => ({ error: null })
    }
  }) };
})();
