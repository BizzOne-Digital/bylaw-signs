import Container from "@/components/ui/Container";

export const metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <Container className="max-w-3xl flex flex-col gap-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-sm text-text/70 leading-relaxed">
          BYLAW SIGNS respects your privacy. Information submitted through
          our website, such as contact and quote request details, is used
          only to respond to your enquiry and is not sold or shared with
          third parties. If you have questions about how your information is
          handled, please contact us directly.
        </p>
      </Container>
    </section>
  );
}
