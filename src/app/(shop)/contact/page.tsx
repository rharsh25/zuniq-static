import PageHero from "@/components/ui/PageHero";
import Card from "@/components/ui/Card";
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from "@/components/ui/Icons";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_TEL, BUSINESS_EMAIL } from "@/lib/contact";

export const metadata = {
  title: "Contact Us | Zuniq",
};

const DETAILS = [
  {
    icon: PhoneIcon,
    title: "Phone",
    value: BUSINESS_PHONE_DISPLAY,
    href: `tel:${BUSINESS_PHONE_TEL}`,
  },
  {
    icon: MailIcon,
    title: "Email",
    value: BUSINESS_EMAIL,
    href: `mailto:${BUSINESS_EMAIL}`,
  },
  {
    icon: MapPinIcon,
    title: "Address",
    value: "Near Bhiwani Chungi, Rohtak, Haryana — 124001",
  },
  {
    icon: ClockIcon,
    title: "Business Hours",
    value: "Mon–Sat, 10am–7pm",
  },
];

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Us"
        description="Have a question about an order, product, or warranty? Reach out to us directly."
        image="/hero/contact.png"
      />

      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 sm:grid-cols-2">
          {DETAILS.map(({ icon: Icon, title, value, href }) => (
            <Card key={title} className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-amber-50 text-blue-800 shadow-sm">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">{title}</h2>
                {href ? (
                  <a href={href} className="mt-1 block text-gray-600 hover:text-blue-700">
                    {value}
                  </a>
                ) : (
                  <p className="mt-1 text-gray-600">{value}</p>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
