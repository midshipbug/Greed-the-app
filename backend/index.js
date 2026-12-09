require('dotenv').config();
const express = require('express');
const { Configuration, PlaidApi, PlaidEnvironments } = require('plaid');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(express.json());

const plaid = new PlaidApi(new Configuration({
  basePath: PlaidEnvironments.sandbox,
  baseOptions: {
    headers: {
      'PLAID-CLIENT-ID': process.env.PLAID_CLIENT_ID,
      'PLAID-SECRET': process.env.PLAID_SECRET,
    },
  },
}));


const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY);


const TEST_USER = 'test-user';


app.post('/api/create_link_token', async (req, res) => {
  try {
    const response = await plaid.linkTokenCreate({
      user: { client_user_id: TEST_USER },
      client_name: 'Greed',
      products: ['transactions'],
      country_codes: ['US'],
      language: 'en',
    });
    res.json({ link_token: response.data.link_token });
  } catch (err) { handleError(res, err); }
});


async function saveConnection(publicToken) {
  const exchange = await plaid.itemPublicTokenExchange({ public_token: publicToken });
  const { access_token, item_id } = exchange.data;
  const { error } = await supabase
    .from('plaid_connections')
    .insert({ user_id: TEST_USER, access_token, item_id });
  if (error) throw error;
  return item_id;
}

app.post('/api/exchange_public_token', async (req, res) => {
  try {
    const itemId = await saveConnection(req.body.public_token);
    res.json({ saved: true, item_id: itemId });
  } catch (err) { handleError(res, err); }
});

app.post('/api/sandbox/link', async (req, res) => {
  try {
    const pt = await plaid.sandboxPublicTokenCreate({
      institution_id: 'ins_109508', // fake sandbox bank
      initial_products: ['transactions'],
    });
    const itemId = await saveConnection(pt.data.public_token);
    res.json({ saved: true, item_id: itemId });
  } catch (err) { handleError(res, err); }
});


async function getTransactions() {
  const { data: conn, error } = await supabase
    .from('plaid_connections')
    .select('access_token')
    .eq('user_id', TEST_USER)
    .order('created_at', { ascending: false })
    .limit(1)
    .single();
  if (error) throw error;

  let cursor = null, added = [], hasMore = true, tries = 0;
  while (hasMore) {
    const r = await plaid.transactionsSync({ access_token: conn.access_token, cursor });
    added = added.concat(r.data.added);
    hasMore = r.data.has_more;
    cursor = r.data.next_cursor;

    if (!hasMore && added.length === 0 && tries < 5) {
      tries++; hasMore = true; cursor = null;
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  return added;
}

app.get('/api/transactions', async (req, res) => {
  try {
    const txns = await getTransactions();
    res.json(txns.map(t => ({
      name: t.name,
      amount: t.amount, // positive = money out, negative = money in
      date: t.date,
      category: t.personal_finance_category?.primary,
    })));
  } catch (err) { handleError(res, err); }
});

app.get('/api/spending', async (req, res) => {
  try {
    const month = req.query.month || new Date().toISOString().slice(0, 7);
    const cap = Number(req.query.cap) || 1500;
    const notSpending = ['TRANSFER_IN', 'TRANSFER_OUT', 'LOAN_PAYMENTS', 'INCOME'];

    const txns = await getTransactions();
    const byCategory = {};
    let total = 0;

    for (const t of txns) {
      const category = t.personal_finance_category?.primary || 'OTHER';
      if (!t.date.startsWith(month) || t.amount <= 0 || notSpending.includes(category)) continue;
      byCategory[category] = (byCategory[category] || 0) + t.amount;
      total += t.amount;
    }

    const round = n => Math.round(n * 100) / 100;
    res.json({
      month,
      total: round(total),
      cap,
      overBudget: total > cap,
      byCategory: Object.fromEntries(Object.entries(byCategory).map(([k, v]) => [k, round(v)])),
    });
  } catch (err) { handleError(res, err); }
});

app.post('/api/debts', async (req, res) => {
  try {
    const { lender_id, borrower_id, amount, description, interest_rate, interest_after_days } = req.body;

    if (!lender_id || !borrower_id || !amount) {
      return res.status(400).json({ error: 'lender_id, borrower_id, and amount are required' });
    }
    if (lender_id === borrower_id) {
      return res.status(400).json({ error: "you can't owe yourself money" });
    }

    let rate = interest_rate;
    if (rate === undefined) {
      const { data: lender, error: lenderError } = await supabase
        .from('profiles')
        .select('default_interest_rate')
        .eq('id', lender_id)
        .single();
      if (lenderError) throw lenderError;
      rate = lender.default_interest_rate;
    }

    const { data, error } = await supabase
      .from('debts')
      .insert({
        lender_id,
        borrower_id,
        amount,
        description,
        interest_rate: rate,
        interest_after_days: interest_after_days ?? 30,
      })
      .select()
      .single();
    if (error) throw error;

    res.json(data);
  } catch (err) { handleError(res, err); }
});

app.get('/api/debts', async (req, res) => {
  try {
    const userId = req.query.user_id;
    if (!userId) return res.status(400).json({ error: 'user_id is required' });

    const { data: debts, error } = await supabase
      .from('debts')
      .select('*')
      .or(`lender_id.eq.${userId},borrower_id.eq.${userId}`)
      .order('created_at', { ascending: false });
    if (error) throw error;

    const round = n => Math.round(n * 100) / 100;
    const now = new Date();

    const result = debts.map(d => {
      const daysOld = Math.floor((now - new Date(d.created_at)) / (1000 * 60 * 60 * 24));
      const isLate = d.status !== 'paid' && daysOld > d.interest_after_days;

      const interest = isLate ? d.amount * (d.interest_rate / 100) : 0;

      return {
        ...d,
        direction: d.lender_id === userId ? 'owed_to_you' : 'you_owe',
        days_old: daysOld,
        interest_started: isLate,
        interest: round(interest),
        total_owed: round(d.amount + interest),
      };
    });

    res.json(result);
  } catch (err) { handleError(res, err); }
});

// Helper: look up one debt by its id
async function getDebt(id) {
  const { data, error } = await supabase.from('debts').select('*').eq('id', id).single();
  if (error) throw error;
  return data;
}

// Borrower says "I paid"
app.post('/api/debts/:id/paid', async (req, res) => {
  try {
    const { user_id } = req.body;
    const debt = await getDebt(req.params.id);

    if (debt.borrower_id !== user_id) {
      return res.status(403).json({ error: 'only the borrower can mark this as paid' });
    }
    if (debt.status !== 'open') {
      return res.status(400).json({ error: `this debt is already ${debt.status}` });
    }

    const { data, error } = await supabase
      .from('debts').update({ status: 'pending_confirm' }).eq('id', debt.id).select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) { handleError(res, err); }
});

app.post('/api/debts/:id/confirm', async (req, res) => {
  try {
    const { user_id } = req.body;
    const debt = await getDebt(req.params.id);

    if (debt.lender_id !== user_id) {
      return res.status(403).json({ error: 'only the lender can confirm payment' });
    }
    if (debt.status !== 'pending_confirm') {
      return res.status(400).json({ error: 'the borrower has to mark it paid first' });
    }

    const { data, error } = await supabase
      .from('debts').update({ status: 'paid' }).eq('id', debt.id).select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) { handleError(res, err); }
});

function handleError(res, err) {
  console.error(err.response?.data || err);
  res.status(500).json({ error: err.response?.data || err.message });
}

app.listen(4000, () => console.log('Greed backend running on port 4000'));