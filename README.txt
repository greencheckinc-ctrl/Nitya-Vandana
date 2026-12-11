NITYA VANDANA - GitHub Pages folder
===================================
index.html       -> app (aa j Median ma URL tarike vaparvu)
book.pdf         -> pustak ni PDF. Aa file badlo = badha ne auto update
book-index.json  -> anukramanika + page kram (optional)
.nojekyll        -> GitHub ne kahe chhe ke koi processing na kare

Update kevi rite:
1. GitHub repo ma book.pdf par jao -> pencil/upload -> navi PDF mukho -> Commit.
2. 1-2 minute ma GitHub Pages update thay. Pachhi app khule tyare navi PDF aapo-aap aave.
3. Jo pages no kram / titles badalya hoy to book-index.json pan edit karo:
   - "p"      = pustak ma niche dekhato page number
   - "order"  = PDF page no. no kram (khali [] = PDF no j kram)
   - "offset" = shuruaat na number vagar na page (cover+chitra = 2)

PWA (phone ma "Install / Add to Home screen"):
sw.js                 -> service worker (offline chale; book.pdf hamesha taja)
manifest.webmanifest  -> app nu naam, icon, rang
icons: ab badha icon files sidha root ma chhe
Dhyan: PWA/service worker fakt https (GitHub Pages) par chale.
Jo index.html ma moto ferfar karo to sw.js ma VERSION (nv-v1 -> nv-v2) vadharjo.

MICROSOFT STORE (PWABuilder) mate:
1. Pehla GitHub Pages par site live karo (https link joiye).
2. https://www.pwabuilder.com ma jao -> tamaro GitHub Pages link nakho -> Start.
3. Manifest, Service Worker, Icons, Screenshots - badha green hova joiye (aa folder ma taiyar chhe).
4. Package for stores -> Windows -> Microsoft Store (MSIX). Android (Play Store) mate pan tya j option chhe.
5. Microsoft Partner Center ma developer account joiye (aa Microsoft nu chhe, fee lage). Package upload karo.
Publisher/Identity (Package ID, Publisher ID) Partner Center mathi malshe - PWABuilder ma e nakhvana.
