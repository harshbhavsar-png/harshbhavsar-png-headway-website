# Headway Business Solutions LLP

[Wix Harmony page](https://harshbhavsar4.wixsite.com/suvarna-saubhagya-ut) · [Headless website and full directory](https://headless-wsuptievohb-harshbhavsar4-140d.wix-site-host.com/) · [Original campaign website](https://www.headway.guru/)

Suvarna Saubhagya Utsav – Samruddhi Mahotsav  
સુવર્ણ સૌભાગ્ય ઉત્સવ – સમૃદ્ધિ મહોત્સવ

Shoppers can find participating jewellers in Gujarat, estimate free Lucky Coupons, browse prizes and check event information in English or Gujarati. Showroom owners can reach Headway’s member registration portal from the same page.

## Editing the Harmony page

Open **Suvarna Saubhagya Utsav | Harmony** in Wix to edit the Home page. This repository holds the source for the headless edition and shared campaign materials. The native Harmony layout is saved and published in Wix. The two versions have separate release histories.

- Keep the campaign logo alone at the left of the header. Use the [wide jewellery portrait](hero.webp) across the hero, with the title on its blush left side. Keep campaign text and links editable.
- Use the [Fortuner panorama](harmony/fortuner.webp) at the top of Grand Prizes. Keep the title and Leader Edition text editable on the left. On mobile, check the whole car is visible. Keep the three other models and variants aligned with the [prize records](data/media.json).
- The How It Works examples are static. Check that ₹10,000, ₹50,000 and ₹1,00,000 show 1, 5 and 10 coupons respectively. Keep the rule about whole ₹10,000 increments and the chance to win.
- The three featured shops on Home have separate address and phone links. When changing a listing, update the displayed text and both link destinations. The search button opens the [full directory](https://headless-wsuptievohb-harshbhavsar4-140d.wix-site-host.com/#jewellers).
- The [gold bangle panorama](harmony/bangles.webp) is the background for the jeweller registration invitation. Keep the link to the existing registration service.
- Both panoramas are AI-generated campaign illustrations. The [Fortuner original](https://static.wixstatic.com/media/b9741f_66284baacd7f40588993a053fc606bb3~mv2.png) and [bangle original](https://static.wixstatic.com/media/b9741f_16ac88eb5e034b22a01dad1b187679aa~mv2.png) are hosted on Wix. The WebP backups in this repository contain no baked-in text.
- The Wix CMS collection **Jewellers** and [the JSON directory](data/jewellers.json) are separate copies. Match the CMS field `title` to JSON `name`. The fields `city`, `phone` and `address` have the same names in both copies. Update both when details change. Keep contact numbers as strings.
- Test the header, prize and jeweller shortcuts, membership link and contact details in both desktop and mobile previews. After publishing through the editor, open the public link and check the changes there too.

## Headless magenta edition

The headless version uses Headway’s magenta `#DE027E`, purple `#47017D` and pale pink `#FFF1FF`. Edit the shared colours under `:root` at the top of [style.css](style.css). The same magenta jewellery portrait appears in the hero and in social sharing metadata. The coupon calculator highlights a matching preset, and **Clear filters** resets both the search field and city selection.

[Browse the previous burgundy edition](https://github.com/harshbhavsar-png/harshbhavsar-png-headway-website/tree/3348fdf9699ea00332d3fcc66da1d964db02739b) for comparison or recovery.

## Run locally

From the repository root, run `python3 -m http.server 8000` or `py -m http.server 8000` on Windows. Visit [localhost](http://localhost:8000/). A local HTTP server lets the browser read the JSON files and SVG icons. No framework, build step, package manager, API key or database is required. Images and video playback require internet access.

## Content map

| File | What it contains |
| --- | --- |
| [index.html](index.html) | English text, Gujarati translations in `data-gu`, navigation, FAQs, organiser, partners, registration and contact links |
| [style.css](style.css) | Typography, colour variables, responsive layouts and reduced-motion behaviour |
| [app.js](app.js) | Language switch, coupon calculation, city names, shop filtering, pagination, media viewer and sharing |
| [data/jewellers.json](data/jewellers.json) | 356 published business listings across 12 city filters. Each entry has a name, city, phone and address |
| [data/media.json](data/media.json) | 9 prize images, 2 four-page brochures, 17 press images, 56 event photos, 4 distinct draw video IDs and 4 earlier highlights |
| [hero.webp](hero.webp) | Optimised copy of the AI-generated pink jewellery campaign portrait for reuse |
| [icons.svg](icons.svg) and [ornament.svg](ornament.svg) | Local navigation icons and decorative marks |
| [fonts](fonts/) | Latin and Gujarati font subsets and accompanying open font licences |

## Campaign information

| Topic | Website content |
| --- | --- |
| Shopping period | 15 August 2026 through 25 February 2027, inclusive |
| Coupon rule | One free Lucky Coupon for each complete ₹10,000 of eligible gold jewellery from a member jeweller. Each coupon is a chance to win |
| Examples | ₹9,999 gives 0, ₹10,000 gives 1, ₹25,000 gives 2, ₹50,000 gives 5 and ₹1,00,000 gives 10 |
| Final draw | 18–21 March 2027, Bhavnagar, from the updated campaign brief. Regional events can have separate dates |
| Main prizes | Toyota Fortuner Leader Edition, Mahindra Thar AXT 2WD, Maruti Suzuki Baleno Sigma, Alto K10, Honda Activa, iPhone 16, HP laptop, smartphones and appliances |
| Organiser | Headway Business Solutions LLP, 101 Shree Kashi Parekh Complex, behind Bhagavati Chambers, near Swastik Cross Road, C.G. Road, Navrangpura, Ahmedabad, Gujarat 380009 |
| Contact | +91 90812 41916 · info@headway.org.in · Monday–Saturday, 10 am–7 pm IST |

The [homepage](https://www.headway.guru/) shows the extended shopping deadline. The [original brochures](https://www.headway.guru/prizesofssu2026) retain earlier dates and regional prize schedules. The reader displays a date notice. The [older FAQ](https://www.headway.guru/faq) contains a separate Surat schedule. Confirm the local draw calendar with the organiser before moving the main domain. The site makes no universal prize-count or discount-voucher promise.

## Directory maintenance

The [member directory](https://www.headway.guru/members-2026) was reviewed on 24 December 2026. The 15 main listings and 341 Surat-region listings are combined. Surat includes Amroli and Kamrej. Repeated lines and misplaced phone numbers were cleaned up. Prince Jewellers and Shree Kambeshwar Jewellers had emails in their address fields, so their entries offer a call without a map link. The site uses Google Maps searches, with no claim of verified coordinates.

Edit the local JSON snapshot when membership changes. Keep the phone as a ten-digit string without the country code. Use an empty address when unknown. Add the Gujarati name to `cityNames` in `app.js` for a new city. Search and coupon estimates run in the browser. The site does not submit these values or store buyer records.

## Sources and services

- [About](https://www.headway.guru/about), [partners](https://www.headway.guru/partners), [contact](https://www.headway.guru/contact) and [membership](https://www.headway.guru/be-a-member)
- [Event gallery](https://www.headway.guru/memory-2022) and [press coverage](https://www.headway.guru/news). The original homepage repeats one draw video, which appears once in the new viewer.
- [Registration](https://ssu.headway.guru/member-register) and [2025 results](https://www.headway.guru/draw-result-2025) use the existing services. Private forms, customer data and winner records are excluded from this repository.
- [Declaration](https://www.headway.guru/declaration), [terms](https://www.headway.guru/terms-and-conditions) and [privacy policy](https://www.headway.guru/privacy-policy) open the authoritative documents.
- Images are served by Wix Media. Keep the logo, gallery and prize images in the Wix account. The portrait also has a backup here. Video embeds are loaded only when a visitor selects an album.

## Publishing and reviewing the headless site

The public review URL is separate from the existing domain. Search indexing is disabled through the robots tag for this review copy. GitHub stores the source. A commit alone does not publish it to Wix. Upload the root HTML, CSS, JavaScript, SVG files and both the `data` and `fonts` directories to the same Wix site for a complete static release. The README and backup portrait do not need to be uploaded. If the production domain moves, migrate or preserve the official links above and review the robots tag.

To check a change, switch languages, test ₹9,999 and ₹10,000, search for Surat with PIN 395004, try a no-match search, open both prize guides, step through the gallery and confirm the mobile menu and phone links.
