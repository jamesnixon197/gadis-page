# Gadis – personal page

One link to send to new people. Edit **only `content.js`** to change it.

> ## ⚠️ Before you share the link
> - Check **Nu Skin Indonesia's distributor website policy**, including whether you may mention incentive trips.
> - Replace everything marked **SAMPLE** in `content.js` (name, number, photos, bio, products).

## Edit the words
1. Open `content.js`.
2. Change text **inside the quotes**. Keep the quotes and commas.
3. Most text has two languages: `{ id: "Indonesia", en: "English" }`. Edit both.

Example:
```js
tagline: { id: "Halo!", en: "Hello!" }
```

## WhatsApp number
Digits only, country code first, no `+`, no leading `0`.
`0812 3456 7890` → `"6281234567890"`

## Products
- Each product is one `{ ... },` block in `products.items`.
- Copy a block to add one. Delete a block to remove one.
- `price: ""` shows a green "Ask for price" link that opens WhatsApp.

## Rules in plain words
- Say you are an **independent** distributor. Keep the footer disclaimer.
- No Nu Skin logo, no Nu Skin photos. Mention the brand in words only.
- No income promises, no earnings figures, no "financial freedom".
- No medical or health claims about products (no "cures", "treats", "clinically proven").
- Trips are **your own goals** only. Never "join me on this trip".
- "Earn and travel with us" may only be added if your upline or Nu Skin Indonesia confirms it is allowed on a website.

## Photos
- Put them in the `images/` folder. Use simple names, like `gadis-hero.jpg`.
- Then change the path in `content.js`, e.g. `photo: "images/gadis-hero.jpg"`.
- Keep each under about 500 KB. Use **your own photos only**.

| Where | Shape |
|---|---|
| Hero | tall, 4:5 |
| About | square |
| My work | wide, 16:10 |
| Products | square |
| Trips | tall, 4:5 |

## Add the video (optional)
1. Upload to YouTube as **Unlisted**.
2. Copy the link.
3. Paste it into `video.youtubeId` in `content.js`. Save.
4. Wait 1 to 2 minutes.

Empty `""` = the video section is hidden.

## Trip section
- Swap photos: change `image:` in `trips.items`.
- Hide it: set `show: false`.

## Update the live page
**A. On github.com**
1. Open `content.js` → pencil icon → edit → **Commit changes**.
2. Photos: open `images` → **Add file** → **Upload files** → commit.
3. Wait 1 to 2 minutes.

**B. With gh and git**
```
gh repo clone gadis-landing
# edit files
git add .
git commit -m "Update content"
git push
```

## Tip
Add `?lang=en` to the link to open it in English.
