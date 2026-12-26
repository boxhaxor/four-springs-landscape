# Four Springs Landscape & Garden website

A static website built with [Astro](https://astro.build) and hosted free on GitHub Pages.
Every change saved to the `main` branch is published automatically, usually within a few minutes.

## Change the website

You can do all of this on github.com. Open a file, click the pencil, edit, then click **Commit changes**.

| To change | Edit |
| --- | --- |
| Phone, email, headline, credentials, Facebook link | `src/content/settings.yaml` |
| List of services | `src/content/services.yaml` |
| Text beside the services | `src/content/services-intro.md` |
| Common questions | `src/content/questions.yaml` |
| About text | `src/content/about.md` |
| Gallery photos and captions | `src/content/gallery.yaml` |
| Plant warranty | `src/content/warranty.md` |
| Resource links | `src/content/resources.yaml` |

In `.yaml` files, keep the spacing at the start of each line. If a text contains a colon followed by a space, put the whole text in "double quotes".

### Add a photo

1. **Remove the location from the photo first.** Phone photos can record where they were taken, and anyone can download files from this repository.
   - iPhone: in Photos, tap Share, then Options, and turn off Location.
   - Other devices: take a screenshot of the photo and use that.
2. Open `src/assets/photos`, click **Add file**, then **Upload files**. JPG and PNG work; HEIC does not.
3. Add the file name, a caption, and a short description to `src/content/gallery.yaml`.

Photos are resized for the web automatically.

### If a change doesn't show up

Open the **Actions** tab. A red X means the change has a mistake, such as a misspelled photo name. Click it to read the message. The website keeps its last good version until it's fixed.

## One-time setup

### Turn on hosting

In **Settings > Pages**, set **Source** to **GitHub Actions**. Then open **Actions > Publish website** and click **Run workflow**.

### Turn on the contact form

1. Go to [web3forms.com](https://web3forms.com) and enter the email address that should receive messages. They email you an access key.
2. Paste it between the quotes after `form_key:` in `src/content/settings.yaml`.
3. Send yourself a test message from the website.

The form stays hidden until a key is added.

### Connect fourspringsct.com

1. In **Settings > Pages > Custom domain**, enter `fourspringsct.com` and save.
2. At the company where the domain was bought, add the DNS records listed in [GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
3. When GitHub shows the DNS check has passed, turn on **Enforce HTTPS**. This can take up to a day.
4. Run **Actions > Publish website** once more so page addresses use the new domain.

If the domain also handles email, leave its MX records alone.

## Run it on a computer

Needs Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```
