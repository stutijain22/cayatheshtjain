/**
 * Quiz mailer for CA Yathesht Jain's website (Google Apps Script).
 *
 * Sends each quiz taker their result from YOUR Gmail account, and sends you a lead email.
 * Setup steps are in tools/quiz-mailer/README.md.
 *
 * Safety: the website only sends quiz data. This script builds the email itself, removes any
 * links or HTML from that data, sends the same quiz result to an address at most once every 2 minutes, and stops for
 * the day after DAILY_LIMIT emails (Gmail's free limit is about 100 a day).
 */

// ---- Settings: edit these two lines ----------------------------------------------------------
const OWNER_EMAIL = 'tradewithyathesht@gmail.com';   // where lead emails go
const SITE_URL = 'https://cayatheshtjain.com';        // your live website address, no trailing slash
// ------------------------------------------------------------------------------------------------

// SEBI registration number: keep in step with src/data/registration.js on the website
const SEBI_REG_NO = 'INH000022844';
const REPLY_TO = 'cayathesht@gmail.com';
const FROM_NAME = 'CA Yathesht Jain';
const DAILY_LIMIT = 90;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const email = String(d.email || '').trim().toLowerCase();
    const name = clean(d.name, 60) || 'there';
    if (!EMAIL_RE.test(email) || email.length > 120) return reply({ ok: false, error: 'invalid email' });

    const props = PropertiesService.getScriptProperties();
    const today = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd');
    const count = props.getProperty('day') === today ? Number(props.getProperty('count') || 0) : 0;
    if (count >= DAILY_LIMIT) return reply({ ok: false, error: 'daily limit reached' });

    const quiz = {
      title: clean(d.quizTitle, 40) || 'Market quiz',
      score: toInt(d.score, 0, 50),
      total: toInt(d.total, 1, 50),
      level: clean(d.level, 40),
      note: clean(d.levelNote, 200),
    };
    // Same quiz + level to the same address at most once every 2 minutes (stops double submits),
    // so a person can still take every quiz and level back to back.
    const cache = CacheService.getScriptCache();
    const key = 'q:' + email + '|' + quiz.title;
    if (cache.get(key)) return reply({ ok: true, throttled: true });

    const answers = (Array.isArray(d.answers) ? d.answers : []).slice(0, 20).map(function (a) {
      return {
        q: clean(a.q, 220),
        yours: clean(a.yours, 120),
        correct: clean(a.correct, 120),
        ok: a.ok === true,
        why: clean(a.why, 300),
        read: /^[a-z0-9-]{3,80}$/.test(String(a.read || '')) ? String(a.read) : '',
        readTitle: clean(a.readTitle, 120),
      };
    });
    const plans = (Array.isArray(d.plans) ? d.plans : []).slice(0, 5).map(function (p) {
      return { name: clean(p.name, 30), duration: clean(p.duration, 20), price: toInt(p.price, 0, 10000000), perMonth: toInt(p.perMonth, 0, 10000000) };
    });

    const subject = 'Your ' + quiz.title + ' result: ' + quiz.score + '/' + quiz.total + ' · CA Yathesht Jain';
    MailApp.sendEmail({
      to: email,
      subject: subject,
      htmlBody: buildHtml(name, quiz, answers, plans),
      body: buildText(name, quiz, answers, plans),
      inlineImages: { yjphoto: Utilities.newBlob(Utilities.base64Decode(PHOTO_B64), 'image/jpeg', 'ca-yathesht-jain.jpg') },
      name: FROM_NAME,
      replyTo: REPLY_TO,
    });

    MailApp.sendEmail({
      to: OWNER_EMAIL,
      subject: 'New quiz lead: ' + name + ' scored ' + quiz.score + '/' + quiz.total + ' (' + quiz.title + ')',
      body: [
        'Name: ' + name,
        'Email: ' + email,
        'Quiz: ' + quiz.title,
        'Score: ' + quiz.score + '/' + quiz.total + ' (' + quiz.level + ')',
        'Consent to email: Yes',
        '',
        answers.map(function (a, i) { return (i + 1) + '. ' + (a.ok ? '✓' : '✗') + ' ' + a.yours; }).join('\n'),
      ].join('\n'),
      name: 'Website quiz',
      replyTo: email,
    });

    cache.put(key, '1', 120);
    props.setProperties({ day: today, count: String(count + 2) });
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

/* ---------- helpers ---------- */
function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function clean(v, max) {
  return String(v == null ? '' : v)
    .replace(/<[^>]*>/g, '')
    .replace(/\b(https?:\/\/|www\.)\S+/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}
function toInt(v, min, max) {
  const n = Math.round(Number(v));
  return isFinite(n) ? Math.min(max, Math.max(min, n)) : min;
}
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function inr(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}
function link(path) {
  return SITE_URL.indexOf('YOUR-DOMAIN') === -1 ? SITE_URL + path : '';
}

const ABOUT = 'Yathesht Jain is a Chartered Accountant and a SEBI Registered Research Analyst (Reg. No. ' + SEBI_REG_NO + ') with 7+ years in trading and investing. He studies businesses the way a CA reads a balance sheet, and turns that work into clear, research-backed stock ideas for everyday investors.';
const MODEL = [
  ['We study the business', 'Annual reports, numbers, management and the industry, the way a CA reads a balance sheet.'],
  ['We pick the idea', 'Only stocks with a clear reason to own them, plus an entry, a stop-loss and a target.'],
  ['You get the research', 'A detailed research report for every idea, with timely buy & sell alerts.'],
  ['We keep you updated', 'Regular market updates, and we track every idea until it is closed.'],
];
const DISCLAIMER = 'This quiz and email are for education only and are not investment advice. Investments in the securities market are subject to market risks. Read all related documents carefully before investing. Registration granted by SEBI and certification from NISM in no way guarantee the performance of the intermediary or provide any assurance of returns to investors.';

function buildText(name, quiz, answers, plans) {
  const L = [
    'Hi ' + name + ',', '',
    'Thank you for taking the ' + quiz.title + '. Here are your results.', '',
    'YOUR SCORE: ' + quiz.score + '/' + quiz.total + '   ·   YOUR LEVEL: ' + quiz.level,
    quiz.note, '',
    'YOUR ANSWERS, EXPLAINED',
  ];
  answers.forEach(function (a, i) {
    L.push('', (i + 1) + '. ' + a.q, '   ' + (a.ok ? '✓' : '✗') + ' Your answer: ' + a.yours);
    if (!a.ok) L.push('   Correct answer: ' + a.correct);
    L.push('   Why: ' + a.why);
  });
  L.push('', 'HOW OUR RESEARCH WORKS');
  MODEL.forEach(function (m, i) { L.push((i + 1) + '. ' + m[0] + ': ' + m[1]); });
  L.push('', ABOUT, '', 'RESEARCH PLANS');
  plans.forEach(function (p) { L.push('• ' + p.name + ' (' + p.duration + '): ' + inr(p.price) + ', about ' + inr(p.perMonth) + '/month'); });
  L.push(link('') ? 'See the plans: ' + link('/#pricing') : 'To get started, write to us at ' + REPLY_TO + '.');
  L.push('', 'Warm regards,', 'CA Yathesht Jain', 'SEBI Registered Research Analyst', '', DISCLAIMER);
  return L.join('\n');
}

function buildHtml(name, quiz, answers, plans) {
  const TEAL = '#0f2e36', TEAL2 = '#174550', MINT = '#7fcab8', GOLD = '#c9a24d', GOLD2 = '#f2dfae', INK = '#334155', MUTED = '#64748b';
  const F = 'font-family:Arial,Helvetica,sans-serif;';
  const SERIF = 'font-family:Georgia,\'Times New Roman\',serif;';
  const kicker = function (t) {
    return '<div style="' + F + 'font-size:11px;font-weight:700;letter-spacing:2.5px;color:' + GOLD + ';text-transform:uppercase">' + t + '</div>';
  };
  const heading = function (t) {
    return '<div style="' + SERIF + 'font-size:24px;line-height:1.25;color:' + TEAL + ';margin:6px 0 16px">' + t + '</div>';
  };

  // score bar: one segment per question
  var bar = '';
  for (var i = 0; i < quiz.total; i++) {
    bar += '<td style="padding:0 2px"><div style="height:8px;border-radius:4px;background:' + (i < quiz.score ? GOLD : '#dfe7e5') + '"></div></td>';
  }

  // answers
  const reads = {};
  const answerRows = answers.map(function (a, i) {
    if (!a.ok && a.read) reads[a.read] = a.readTitle || a.read;
    const badge = '<div style="width:26px;height:26px;border-radius:13px;text-align:center;line-height:26px;font-weight:700;font-size:14px;color:#ffffff;background:' + (a.ok ? '#2b8f86' : '#d9706f') + '">' + (a.ok ? '✓' : '✗') + '</div>';
    return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 10px;border:1px solid ' + (a.ok ? '#d6ebe4' : '#f3d9cc') + ';border-radius:12px;background:' + (a.ok ? '#f4faf8' : '#fdf6f2') + '"><tr>' +
      '<td valign="top" style="padding:14px 0 14px 14px;width:26px">' + badge + '</td>' +
      '<td style="padding:13px 16px 14px 12px;' + F + '">' +
      '<div style="font-size:14px;font-weight:700;color:' + TEAL + ';line-height:1.4">' + (i + 1) + '. ' + esc(a.q) + '</div>' +
      '<div style="margin-top:5px;font-size:13px;color:' + (a.ok ? '#1f6f63' : '#b45309') + '">Your answer: <b>' + esc(a.yours) + '</b>' +
      (a.ok ? '' : '&nbsp;&nbsp;·&nbsp;&nbsp;<span style="color:#1f6f63">Correct: <b>' + esc(a.correct) + '</b></span>') + '</div>' +
      '<div style="margin-top:5px;font-size:13px;line-height:1.5;color:' + MUTED + '">' + esc(a.why) + '</div></td></tr></table>';
  }).join('');
  const readIds = link('') ? Object.keys(reads) : [];
  const readList = readIds.map(function (id) {
    return '<a href="' + esc(link('/blog/' + id)) + '" style="display:block;margin:6px 0;color:#2b6777;font-weight:700;text-decoration:none">→ ' + esc(reads[id]) + '</a>';
  }).join('');

  // our model
  const steps = MODEL.map(function (m, i) {
    return '<tr><td valign="top" style="padding:0 14px 16px 0;width:34px"><div style="width:34px;height:34px;border-radius:17px;background:' + TEAL + ';color:' + GOLD2 + ';text-align:center;line-height:34px;' + SERIF + 'font-size:16px">' + (i + 1) + '</div></td>' +
      '<td valign="top" style="padding:2px 0 16px;' + F + '"><div style="font-size:15px;font-weight:700;color:' + TEAL + '">' + m[0] + '</div>' +
      '<div style="margin-top:3px;font-size:13px;line-height:1.5;color:' + MUTED + '">' + m[1] + '</div></td></tr>';
  }).join('');

  // pricing ad
  const best = plans.reduce(function (b, p) { return !b || p.perMonth < b.perMonth ? p : b; }, null);
  const planRows = plans.map(function (p) {
    const isBest = best && p.name === best.name;
    return '<tr><td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.12);' + F + '">' +
      '<div style="font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:' + (isBest ? GOLD2 : MINT) + '">' + esc(p.name) +
      (isBest ? ' <span style="display:inline-block;margin-left:4px;padding:2px 7px;border-radius:9px;background:' + GOLD + ';color:' + TEAL + ';font-size:9px;letter-spacing:1px">BEST VALUE</span>' : '') + '</div>' +
      '<div style="font-size:12px;color:#a7c3cb;margin-top:2px">' + esc(p.duration) + ' · about ' + inr(p.perMonth) + '/month</div></td>' +
      '<td align="right" style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.12);' + SERIF + 'font-size:22px;color:#ffffff">' + inr(p.price) + '</td></tr>';
  }).join('');
  const ctaHref = link('/#pricing') || ('mailto:' + REPLY_TO + '?subject=' + encodeURIComponent('Research plans enquiry'));
  const cta = '<a href="' + esc(ctaHref) + '" style="display:inline-block;margin-top:16px;padding:13px 24px;border-radius:999px;background:' + GOLD2 + ';color:' + TEAL + ';' + F + 'font-size:13px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;text-decoration:none">Get started →</a>';

  return '<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head>' +
    '<body style="margin:0;padding:0;background:#eef3f2">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef3f2;padding:24px 10px"><tr><td align="center">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #e6dcc0">' +

    // header
    '<tr><td style="background:' + TEAL + ';padding:30px 28px 26px;text-align:center">' +
    '<div style="' + SERIF + 'font-style:italic;font-size:28px;color:#ffffff">CA Yathesht Jain</div>' +
    '<div style="margin:10px auto 0;width:60px;height:2px;background:' + GOLD + '"></div>' +
    '<div style="' + F + 'margin-top:10px;font-size:11px;letter-spacing:3px;color:#a7c3cb;text-transform:uppercase">SEBI Registered Research Analyst</div></td></tr>' +

    // 1. results
    '<tr><td style="padding:30px 28px 8px;text-align:center;' + F + 'color:' + INK + '">' +
    '<div style="font-size:16px">Hi ' + esc(name) + ' 👋</div>' +
    '<div style="margin-top:4px;font-size:14px;color:' + MUTED + '">Thank you for taking the ' + esc(quiz.title) + '. Here are your results.</div>' +
    '<table role="presentation" align="center" cellpadding="0" cellspacing="0" style="margin:20px auto 0;width:100%;max-width:380px;background:' + TEAL + ';border-radius:16px"><tr><td style="padding:24px 22px 22px;text-align:center">' +
    kicker('Your score') +
    '<div style="' + SERIF + 'font-size:60px;line-height:1.05;color:' + GOLD2 + ';margin-top:6px">' + quiz.score + '<span style="font-size:24px;color:#a7c3cb">/' + quiz.total + '</span></div>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:12px 0 14px"><tr>' + bar + '</tr></table>' +
    '<div style="display:inline-block;padding:6px 16px;border-radius:999px;background:' + GOLD + ';color:' + TEAL + ';font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase">' + esc(quiz.level) + '</div>' +
    '<div style="margin-top:12px;font-size:14px;line-height:1.5;color:#d6e6ea">' + esc(quiz.note) + '</div></td></tr></table></td></tr>' +

    // 2. explanations
    '<tr><td style="padding:30px 28px 8px">' + kicker('Your answers, explained') + heading('Here is how you did') + answerRows +
    (readList ? '<div style="margin-top:14px;padding:14px 16px;border-radius:12px;background:#f8fafc;' + F + 'font-size:13px"><b style="color:' + TEAL + '">Read next</b>' + readList + '</div>' : '') + '</td></tr>' +

    // 3. our model
    '<tr><td style="padding:26px 28px 6px">' + kicker('Our model') + heading('How our research works') +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' + steps + '</table>' +
    '<div style="margin-top:2px;padding:14px 16px;border-left:3px solid ' + GOLD + ';background:#fbf8f1;' + F + 'font-size:13px;line-height:1.6;color:' + INK + '">' + esc(ABOUT) + '</div></td></tr>' +

    // 4. pricing ad with photo
    '<tr><td style="padding:28px 28px 10px">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:' + TEAL + ';border-radius:18px;border:1px solid ' + GOLD + ';overflow:hidden"><tr>' +
    '<td valign="bottom" width="200" style="width:200px;padding:0;background:' + TEAL2 + '"><img src="cid:yjphoto" width="200" alt="CA Yathesht Jain" style="display:block;width:200px;height:auto;border:0"></td>' +
    '<td valign="middle" style="padding:22px 22px 22px 20px;' + F + '">' +
    kicker('Research plans') +
    '<div style="' + SERIF + 'font-size:24px;line-height:1.2;color:#ffffff;margin:6px 0 10px">Research you can <i style="color:' + GOLD2 + '">act on.</i></div>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' + planRows + '</table>' + cta +
    '</td></tr></table></td></tr>' +

    // sign-off
    '<tr><td style="padding:22px 28px 26px;' + F + 'font-size:13px;line-height:1.6;color:' + INK + '">Questions? Write to us at <a href="mailto:' + REPLY_TO + '" style="color:#2b6777">' + REPLY_TO + '</a>.<br><br>Warm regards,<br><b style="color:' + TEAL + '">CA Yathesht Jain</b><br>SEBI Registered Research Analyst</td></tr>' +
    '<tr><td style="padding:16px 28px 20px;background:#f8fafc;border-top:1px solid #eef2f4;' + F + 'font-size:11px;line-height:1.55;color:#94a3b8">' + esc(DISCLAIMER) + '</td></tr>' +
    '</table></td></tr></table></body></html>';
}

// CA Yathesht Jain photo for the pricing ad (JPEG, embedded so it shows without loading external images)
const PHOTO_B64 = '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';
