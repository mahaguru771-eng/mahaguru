import "./globals.css";
import type { Metadata } from "next";
import { SiteProvider } from "@/lib/site";
import { fetchRemoteSite } from "@/lib/remote";
import { withDefaults } from "@/lib/siteData";
import { fontHref, themeToCssVars } from "@/lib/theme";
import { supabaseEnabled } from "@/lib/supabase/config";
export const metadata: Metadata = {
  title: "Maha Guru — School of Music & Cultural Arts",
  description: "Learn, create, connect. Music, culture, community in Irving, TX.",
};
// Runs before the page paints so a customised palette never flashes the default colours.
const themeBoot = `(function(){try{if(location.pathname.indexOf("/admin")===0)return;var s=JSON.parse(localStorage.getItem("mg:site6")||"{}"),t=s.theme;if(!t)return;var r=document.documentElement.style;function h(x){x=x.replace("#","");return parseInt(x.slice(0,2),16)+" "+parseInt(x.slice(2,4),16)+" "+parseInt(x.slice(4,6),16)}for(var k in (t.colors||{}))r.setProperty("--c-"+k,h(t.colors[k]));if(t.textScale)r.setProperty("--text-scale",t.textScale);if(t.headingScale)r.setProperty("--h-scale",t.headingScale)}catch(e){}})();`;
const ld = {
  "@context": "https://schema.org",
  "@type": "MusicSchool",
  name: "Maha Guru School of Music & Cultural Arts",
  telephone: "(469) 708-9579",
  address: {
    "@type": "PostalAddress",
    streetAddress: "3007 Skyway Cir N",
    addressLocality: "Irving",
    addressRegion: "TX",
    postalCode: "75038",
  },
};
export default async function Root({ children }: { children: React.ReactNode }) {
  // With Supabase, the saved theme is applied on the server so there is no flash of the default look.
  const published = await fetchRemoteSite();
  const theme = published ? withDefaults(published).theme : null;
  const fontLinks = theme
    ? [...new Set([theme.fonts.display, theme.fonts.body, theme.fonts.mono])]
        .map(fontHref)
        .filter(Boolean)
    : [];
  return (
    <html lang="en" suppressHydrationWarning style={theme ? themeToCssVars(theme) : undefined}>
      <head>
        {!supabaseEnabled && <script dangerouslySetInnerHTML={{ __html: themeBoot }} />}
        {fontLinks.map((href) => (
          <link key={href} rel="stylesheet" href={href!} />
        ))}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      </head>
      <body>
        <SiteProvider initial={published}>{children}</SiteProvider>
      </body>
    </html>
  );
}
