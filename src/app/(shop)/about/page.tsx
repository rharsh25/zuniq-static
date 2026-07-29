import PageHero from "@/components/ui/PageHero";
import Card from "@/components/ui/Card";
import { ShieldIcon, PackageIcon, PhoneIcon } from "@/components/ui/Icons";

export const metadata = {
  title: "About Zuniq",
};

const PILLARS = [
  {
    icon: ShieldIcon,
    title: "Our Mission",
    body: "Deliver safe, reliable electrical products that homes and electricians can trust, at a fair price.",
  },
  {
    icon: PackageIcon,
    title: "Quality",
    body: "Every product is built to meet electrical safety standards, tested for durability under everyday use.",
  },
  {
    icon: PhoneIcon,
    title: "Support",
    body: "Our team is available to help with product questions, warranty claims, and order tracking.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="Our Story"
        title="About Zuniq"
        description="Zuniq makes everyday electrical accessories for homes and businesses — switches, sockets, wiring accessories, circuit protection, and safety alarms designed to be dependable and easy to install."
        image="/hero/about.png"
      />

      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 sm:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, body }) => (
            <Card key={title}>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-amber-50 text-blue-800 shadow-sm">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-semibold text-gray-900">{title}</h2>
              <p className="mt-2 text-sm text-gray-600">{body}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
