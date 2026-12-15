# Zambezi Iron Sheets — Netlify website package

A responsive iron-sheet storefront with a product catalogue, cart, order enquiry form, password-protected catalogue admin, Netlify Functions and Netlify Blobs storage.

## Included

- Public storefront: `index.html`
- Catalogue search, profile filters, sorting and cart: `app.js`
- Business contact settings: `config.js`
- Admin page: `admin.html` (also available at `/admin`)
- Admin logic: `admin.js`
- Netlify Functions: `netlify/functions/`
- Starter product range based on the current MRM roofing catalogue: MaxCover, Covermax, Dumu Rangi Box Profile, Versatile, Orientile, Elegantile, Lifestile Waves, Lifestile Shingles, Lifestile Roman, Galsheet Resincot, Dumuzas and Dumu Rangi Corrugated.

Polycarbonate sheets, tanks, insulation, solar products, ventilation and building accessories are intentionally excluded because this business is focused strictly on iron/steel roofing sheets.

## Important product and pricing notes

The product names and roofing families are based on MRM's published online catalogue: https://shop.mabati.com/roofing-solutions.html and https://shop.mabati.com/.

The starter catalogue uses original AI-generated illustrative roofing visuals and profile illustrations, not copied MRM product photographs or logos. These are visual stand-ins, not verified photographs of a specific MRM SKU or reject-stock batch. Replace them with authorised MRM images or your own actual stock photographs when available. The names are used to identify the product range. Zambezi Iron Sheets is not presented as MRM or as an authorised MRM dealer.

All starter prices are set to `0`, which displays **Request a quote**. Do not publish a price, gauge, thickness, warranty, colour, condition or availability unless you have confirmed it for the actual Zambian batch you are selling. The admin allows you to update each field. Identify reject/discounted stock honestly and confirm its condition with each customer. Do not promise an MRM warranty for reject stock unless the warranty provider has confirmed it applies.

## Deploy to Netlify

1. Extract this ZIP on your computer.
2. Create a new GitHub repository, for example `zambezi-iron-sheets`.
3. Upload the **contents** of the extracted folder to the repository root. `index.html`, `netlify.toml`, `package.json`, `config.js`, `app.js`, `styles.css`, `admin.html`, `admin.js`, `assets/` and `netlify/` should be at the top level as shown below.
4. In Netlify, choose **Add new site → Import an existing project**, connect GitHub and select the repository.
5. Build command: leave blank. Publish directory: `.`
6. Deploy. Netlify will install the `@netlify/blobs` dependency and deploy the functions.
7. In Netlify site settings, open **Environment variables** and add the variables below. Redeploy after adding or changing them.

### Required Netlify environment variables

| Variable | Value |
|---|---|
| `ADMIN_PASSWORD` | A strong, unique admin password. Do not use a password you use elsewhere. |
| `ADMIN_TOKEN` | A separate long random secret (at least 32 random characters). |
| `ORDER_EMAIL` | The email address where new order enquiries should arrive. |

### Email delivery variables

For automatic email notifications, create a Resend account at https://resend.com, verify a domain/sender you control, then add:

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | Your private Resend API key |
| `ORDER_FROM` | A verified sender, e.g. `Zambezi Orders <orders@yourdomain.com>` |

Do not put API keys or admin passwords in `config.js`, HTML, GitHub or any public file. Resend's test sender may only deliver to approved recipients; use a verified domain for production.

## Set WhatsApp and Facebook Messenger

Open `config.js` and change:

```js
whatsappNumber: '260XXXXXXXXX',
facebookPageUrl: 'https://m.me/YOUR_FACEBOOK_PAGE_USERNAME',
```

Use your WhatsApp number with country code and digits only (no `+`, spaces or dashes). Replace the Messenger URL with the actual Facebook Page Messenger link. Save and push the changed file to GitHub; Netlify redeploys it.

The customer submits the order form. Email is sent automatically when email delivery is configured. After submission, the customer can click the WhatsApp and/or Messenger link to send the prepared order message. These messaging services require the customer to click and send; a website cannot silently send a WhatsApp or Facebook message from the customer's account.

## Admin guide

1. Visit `https://YOUR-SITE.netlify.app/admin`.
2. Sign in with the `ADMIN_PASSWORD` you configured in Netlify.
3. Add, edit or delete products. Update names, brand, profile, gauge, thickness, price in ZMW, unit, condition, colours, description, image URL or uploaded image.
4. Click **Save product** or **Save catalogue**. The catalogue is stored in Netlify Blobs and is shared by visitors to the live site.
5. Product image uploads are limited to 1 MB each. Compress large images before uploading.

## What this release does and does not do

**Included:** shared hosted catalogue storage, protected admin sign-in, public catalogue, cart saved in the customer's browser, order enquiry form, automatic email delivery when configured, and click-to-send WhatsApp/Messenger order summaries.

**Not included:** card/mobile-money payments, automatic stock deduction, customer accounts, a searchable order-history dashboard, staff roles, delivery-rate calculation, accounting/inventory integration, or guaranteed WhatsApp/Messenger delivery. Orders are enquiries until your team confirms stock, condition, price, delivery and payment. Email is the only channel that can be sent automatically by this package; WhatsApp and Messenger open a prepared message for the customer to send.

## Local preview

Because the backend uses Netlify Functions and Netlify Blobs, test the complete site after deploying to Netlify. Opening `index.html` directly from your computer will not run the backend endpoints.
