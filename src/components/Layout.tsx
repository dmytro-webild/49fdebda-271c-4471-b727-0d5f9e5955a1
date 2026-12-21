import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="deep" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="The Algorithm is the key"
          navItems={[
            {
              name: "Investment Models",
              href: "#platform"
            },
            {
              name: "How It Works",
              href: "#process"
            },
            {
              name: "FAQ",
              href: "#faq-lime-accordion-1"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Start Investing",
            href: "#contact"
          }}
          secondaryButton={{
            text: "How It Works",
            href: "#process"
          }}
        />
      </header>
      <main className="flex-grow" data-button="lime" data-card="deep" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="GOLDENFELLER"
          note="Professional trading and transparent profit-sharing models for serious investors. Choose direct capital investment or API account management."
          columns={[
            {
              title: "Partnerships",
              links: [
                {
                  text: "Direct Capital Investment",
                  href: "#platform"
                },
                {
                  text: "API Broker Account",
                  href: "#platform"
                },
                {
                  text: "56/44 Profit Split Model",
                  href: "#process"
                }
              ]
            },
            {
              title: "Navigation",
              links: [
                {
                  text: "How Capital Grows",
                  href: "#process"
                },
                {
                  text: "Trading Performance",
                  href: "#work"
                },
                {
                  text: "Investor FAQ",
                  href: "#faq-lime-accordion-1"
                },
                {
                  text: "Get In Touch",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Contact Emails",
              links: [
                {
                  text: "illia@goldenfeller.com (Personal)",
                  href: "mailto:illia@goldenfeller.com"
                },
                {
                  text: "ir@goldenfeller.com (Investors)",
                  href: "mailto:ir@goldenfeller.com"
                },
                {
                  text: "info@goldenfeller.com (Info & Press)",
                  href: "mailto:info@goldenfeller.com"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "YouTube",
              href: "https://youtube.com/@goldenfeller?si=_LFs98K48JQcua9A"
            },
            {
              text: "Telegram",
              href: "https://t.me/GOLDENFELLER"
            },
            {
              text: "Instagram",
              href: "https://www.instagram.com/goldenfeller?avpt=bmhuMXZvbGNvMTg="
            },
            {
              text: "TikTok",
              href: "https://www.tiktok.com/@goldenfeller?_r=1&_t=ZS-9CMBGQK02lS"
            }
          ]}
          copyright="© 2026 GOLDENFELLER. All rights reserved."
          legal="Privacy Policy, Terms of Service, Risk Disclosure"
        />
      </footer>
    </div>
  );
}
