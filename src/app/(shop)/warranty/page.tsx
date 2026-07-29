import PageHero from "@/components/ui/PageHero";
import Card from "@/components/ui/Card";

export const metadata = {
  title: "Warranty | Zuniq",
};

const SECTIONS = [
  {
    title: "What's Covered",
    body: "Manufacturing defects in materials or workmanship under normal household or commercial use.",
  },
  {
    title: "What's Not Covered",
    body: "Damage from misuse, unauthorized repairs, incorrect installation, electrical surges beyond rated capacity, or normal wear and tear.",
  },
  {
    title: "How to Claim",
    body: "Reach out with your order number and a description of the issue via our",
    link: { href: "/contact", label: "Contact Us page" },
    after: ". We'll guide you through inspection, repair, or replacement.",
  },
];

export default function WarrantyPage() {
  return (
    <div>
      <PageHero
        eyebrow="Peace of Mind"
        title="Warranty Policy"
        description="Zuniq products are covered against manufacturing defects for the warranty period listed on the product page or packaging."
        image="/hero/warranty.png"
      />

      <div className="mx-auto max-w-3xl px-4 py-14">
        <div className="flex flex-col gap-6">
          {SECTIONS.map((section, i) => (
            <Card key={section.title} className="flex gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-800 to-blue-950 text-sm font-bold text-white shadow-sm">
                {i + 1}
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">{section.title}</h2>
                <p className="mt-2 text-sm text-gray-600">
                  {section.body}
                  {section.link && (
                    <>
                      {" "}
                      <a href={section.link.href} className="text-blue-700 underline">
                        {section.link.label}
                      </a>
                      {section.after}
                    </>
                  )}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
