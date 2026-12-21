import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import ProcessParticleGate from "@/components/sections/features/ProcessParticleGate";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        variant="finance"
      />

      <LoaderNotchSplit
        brand="GOLDENFELLER"
      />

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="GOLDENFELLER"
          title="Your
 passive income
with
Goldenfeller"
          description="Partner with a professional trader. Keep 56% of net trading profits monthly with transparent direct or API options."
          primaryButton={{
            text: "Explore Options",
            href: "#platform"
          }}
          secondaryButton={{
            text: "Contact Trader",
            href: "#contact"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Trading Models"
          title="Build Wealth with GOLDENFELLER"
          description="Professional trading strategies designed for consistent growth and transparent profit sharing for serious investors."
          items={[
            {
              label: "Lead Trader",
              title: "ILLIA — Quantitative Strategy",
              description: "Proprietary XAUUSD market models developed and executed by Illia, designed for steady monthly returns and strict capital preservation.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Nke5rZaTSvjAyBqPLQJCG0OYYV/uploaded-1797797820960-6xb10p6m.jpg",
              imageAlt: "Illia - Quantitative Lead Trader",
              cta: {
                text: "Meet Trader",
                href: "#process"
              }
            },
            {
              label: "Direct Model",
              title: "Direct Investment",
              description: "Deposit capital directly into our trading pool. Profit is calculated monthly with transparent account management.",
              imageSrc: "https://img.b2bpic.net/free-photo/forex-trader-analyzing-market-growth_482257-121086.jpg",
              imageAlt: "Forex trader analyzing market growth",
              cta: {
                text: "Start Direct",
                href: "#process"
              }
            },
            {
              label: "API Solution",
              title: "API Management",
              description: "Keep funds in your personal broker account while connecting via API for automated trading execution and risk controls.",
              imageSrc: "https://img.b2bpic.net/free-photo/graphic-investment-stock-market-data-analysis-business_53876-167115.jpg",
              imageAlt: "Graphic of investment stock market data analysis business",
              cta: {
                text: "Connect API",
                href: "#process"
              }
            },
            {
              label: "Profit Split",
              title: "Monthly Returns",
              description: "Enjoy automated monthly profit distributions based on actual performance without hidden management fees.",
              imageSrc: "https://img.b2bpic.net/free-photo/digital-devices-displaying-company-data_482257-119238.jpg",
              imageAlt: "Digital devices displaying company data",
              cta: {
                text: "Learn Settlement",
                href: "#process"
              }
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessParticleGate" data-webild-section-id="ProcessParticleGate-1" data-section="process" data-scene>
        <ProcessParticleGate
          label="Our Simple Process"
          title="How Your Money Grows"
          items={[
            {
              title: "Choose Model & Fund",
              description: "Select direct investment or broker API management, then fund your account securely to begin."
            },
            {
              title: "Disciplined Daily Trading",
              description: "Golden Feller executes calculated market strategies while your account balance grows consistently throughout the month."
            },
            {
              title: "Monthly Profit Split",
              description: "At the end of each month, total trading gains are split 56% to the investor and 44% to the trader."
            },
            {
              title: "Secure Payout & Reinvest",
              description: "Withdraw your profits directly to your bank account or choose to reinvest for continuous compound growth."
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="work">
        <GalleryParticleYard
          label="Track Record"
          title="Transparent Performance and Split Ratios"
          description="Key metrics reflecting consistent market execution, investor payouts, and active trading experience with Golden Feller."
          items={[
            {
              value: 82,
              suffix: "%",
              label: "Historical Win Rate"
            },
            {
              value: 5,
              suffix: "+",
              label: "Years Active Trading"
            },
            {
              value: 56,
              suffix: "%",
              label: "Investor Profit Share"
            },
            {
              value: 44,
              suffix: "%",
              label: "Trader Profit Share"
            }
          ]}
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Common Questions"
          title="Frequently Asked Questions"
          description="Clear answers regarding our profit models, trading approach, and partner expectations."
          contactLabel="Have Questions?"
          contactTitle="Speak directly with Goldenfeller about partnership details."
          contactButton={{
            text: "Contact Us",
            href: "#contact"
          }}
          items={[
            {
              title: "How do we split profits?",
              description: "Profits are realized at the end of every trading month. We calculate the growth, subtract fees if any, and apply the agreed-upon split percentage immediately."
            },
            {
              title: "What is API trading?",
              description: "You retain control of your own broker account. We connect via API to replicate our professional trading strategies on your funds, keeping your capital safe."
            },
            {
              title: "Can I withdraw my money anytime?",
              description: "Yes, your funds remain yours. While we recommend staying for a full trading month to realize profits, you can close the agreement when needed."
            },
            {
              title: "What is the split ratio for partners?",
              description: "For both direct investment and API management, net monthly profit is distributed with 56% for the investor and 44% for the trader."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Ready to Trade?"
          title="Contact 
GOLDENFELLER 
Today"
          description="Start your partnership with Goldenfeller today and secure your financial future."
          itemsTitle="What Happens Next"
          items={[
            "We review your preferred capital model",
            "Confirm API setup or direct investment",
            "Begin trading with monthly profit split"
          ]}
          emailsTitle="Official Email Contacts"
          emails={[
            {
              label: "Personal Email",
              email: "illia@goldenfeller.com",
              description: "Direct contact"
            },
            {
              label: "Investor Relations",
              email: "ir@goldenfeller.com",
              description: "For investors"
            },
            {
              label: "General & Press",
              email: "info@goldenfeller.com",
              description: "Info, press & reports"
            }
          ]}
          socialsTitle="Official Social Channels"
          socials={[
            {
              name: "YouTube",
              href: "https://youtube.com/@goldenfeller?si=_LFs98K48JQcua9A"
            },
            {
              name: "Telegram",
              href: "https://t.me/GOLDENFELLER"
            },
            {
              name: "Instagram",
              href: "https://www.instagram.com/goldenfeller?avpt=bmhuMXZvbGNvMTg="
            },
            {
              name: "TikTok",
              href: "https://www.tiktok.com/@goldenfeller?_r=1&_t=ZS-9CMBGQK02lS"
            }
          ]}
          note="Transparent monthly profit splits"
          topics={[
            "Direct Investment",
            "API Broker Management",
            "Partnership Questions"
          ]}
          submitText="Contact Us"
          labels={{
            name: "Full name",
            role: "Investor status",
            phone: "Phone number",
            email: "Email address",
            company: "Target investment amount",
            topic: "Partnership model"
          }}
          placeholders={{
            name: "Your full name",
            role: "Private Investor",
            phone: "+00 000 000 000",
            email: "illia@goldenfeller.com",
            company: "$10,000",
            topic: "Select direct or API option"
          }}
          successText="Thank you. We will respond from illia@goldenfeller.com shortly."
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </div>
    </>
  );
}
