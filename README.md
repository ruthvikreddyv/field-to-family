# Field to Family

A mobile-first produce shop for Hyderabad. Customers browse vegetables and fruit with English, Telugu, and Hindi labels, check delivery eligibility, and build an order that opens as a WhatsApp draft. With the Google Sheets integration connected, the shop can also track orders and manage the catalog from `/admin`.

[Open the storefront](https://field-to-family.vercel.app/) · [Store photo guide](public/gallery/README.txt)

## Run locally

Use Node.js 20 or newer. The built-in catalog lets you explore the storefront before connecting a spreadsheet.

~~~bash
npm ci
npm run dev
~~~

Open [localhost:3000](http://localhost:3000). Run `npm test` for basket and checkout logic and `npm run build` for the production build.

## Connect a shop spreadsheet

1. Create a Google Sheet and open **Extensions → Apps Script**. Paste [Code.gs](google-apps-script/Code.gs) into the editor.
2. In Apps Script, open **Project Settings → Script properties** and set `ADMIN_PASSWORD` to a new random password of at least 16 characters. Run `setupSheets` and grant the script permission to create the **Products** and **Orders** tabs.
3. Deploy the script as a web app. Choose **Execute as me** and **Anyone** for access. Copy the web app URL ending in `/exec` into the Vercel environment variable `NEXT_PUBLIC_FIELD_TO_FAMILY_APPS_SCRIPT_URL`. Redeploy after setting it.
4. Review the order phone number, contact details, delivery settings, and payment options in the same config. Deploy the current branch through Vercel.
5. Place an order using test contact details. Check the WhatsApp draft and match its reference with the Orders tab. Sending the WhatsApp message requires the customer to tap **Send**.

When updating an existing sheet, review `updateProducts` before running it. It can remove old non-vegetarian rows and add produce items. Keep a copy of the sheet first. After editing the Apps Script, deploy a new version under the existing deployment to retain its URL.

Without a valid Apps Script deployment URL, the storefront uses its built-in catalog and still opens WhatsApp at checkout. The spreadsheet-backed catalog, order log, and admin portal need the deployment URL. Use the web app URL from Apps Script, since a spreadsheet edit URL cannot serve the order API.

The optional order log records a checkout as **Pending WhatsApp** when the customer opens the chat. Match the order ID to the incoming WhatsApp message before marking the request **Confirmed**. A WhatsApp order can still arrive if the sheet write fails. Existing order statuses are preserved.

## Run the shop

| Task | Where to do it |
| --- | --- |
| Change a price or hide an item | Products tab in the Sheet or the catalog settings in `/admin` |
| Add a produce item | Give it a unique ID, names, a price and unit. Leave the ID stable after creation. |
| Add a product photo | Set the item's Image URL. Without one, the shop uses its built-in illustration. |
| Review and confirm an order | Use `/admin` or the Orders tab and confirm unusual orders directly. |
| Change delivery terms or contact details | Edit [lib/config.mjs](lib/config.mjs). Keep checkout and Apps Script pricing aligned. |
| Audit basket and pincode logic | See [lib/order.mjs](lib/order.mjs) and [lib/pincodes.mjs](lib/pincodes.mjs). |

Restrict access to the Sheet because the Orders tab contains customer contact and delivery details. Keep the admin password in Script properties. The admin page keeps it in memory only, so a reload requires signing in again. The site has no customer OTP verification and does not collect payment online.
