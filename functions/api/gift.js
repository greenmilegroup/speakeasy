/* Cloudflare Pages Function — GET /api/gift?amount=50
 *
 * The gift certificate buttons come here rather than going straight to Stripe,
 * so the four payment links live in the dashboard and not in the markup. A
 * link can be replaced without a code change, the English and French pages
 * cannot drift apart because both carry the same href, and a link that cannot
 * take money is caught before anyone is sent to it.
 *
 * It also means the page can ship before the links exist: until a variable is
 * filled in, that button sends the buyer to the phone number rather than to a
 * checkout that is not there.
 *
 * Environment, one per denomination:
 *   GIFT_50_URL  GIFT_100_URL  GIFT_150_URL  GIFT_200_URL
 */
import { payable } from './join.js';

/* The denominations the site sells. A request for anything else — a typo, a
   crawler, somebody trying ?amount=1 — is not an error page, just the gift
   page again. */
export const AMOUNTS = ['50', '100', '150', '200'];

const redirect = (to) => new Response(null, {
  status: 302,
  // Never cached: a changed payment link has to take effect at once.
  headers: { location: to, 'cache-control': 'no-store' },
});

export function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const amount = String(url.searchParams.get('amount') || '').trim();

  /* The language is read from the page they clicked from, not from anything
     they can set, so this cannot be turned into an open redirect. */
  let fr = false;
  try { fr = new URL(request.headers.get('referer') || '').pathname.startsWith('/fr/'); }
  catch { /* no referer, or an unparseable one: English */ }
  const back = (hash) => redirect(new URL(`${fr ? '/fr' : ''}/gift-cards${hash}`, request.url).toString());

  if (!AMOUNTS.includes(amount)) return back('');

  const link = payable(env[`GIFT_${amount}_URL`]);
  if (link && link !== 'test') return redirect(link);

  console.error(link === 'test'
    ? `gift: GIFT_${amount}_URL is a Stripe TEST link — no real card can pay it`
    : `gift: GIFT_${amount}_URL is not a Stripe payment link`);
  /* #by-phone is the "call us" block on the gift page: a real way to buy one
     rather than a dead button. */
  return back('#by-phone');
}
