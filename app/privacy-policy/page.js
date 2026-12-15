import LegalPage from "../legal-page";

export const metadata = {
  title: "Privacy Policy",
  description: "How DigiTech Services Limited handles website enquiries and chat messages.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
  return (
    <LegalPage title={metadata.title}>
      <h2>Project enquiries</h2>
      <p>
        When you submit our contact form, we store your name, email address,
        phone or WhatsApp number, selected service, message and any company name
        you provide in our Supabase database. We use these details to understand
        your project and respond to your enquiry.
      </p>
      <h2>Website chat</h2>
      <p>
        The chat assistant generates replies in your browser. It does not send
        your conversation to our team. To reach us directly, use the contact
        form, phone or email.
      </p>
      <h2>Other services</h2>
      <p>
        Your browser requests website content from Vercel and fonts from Google
        Fonts. These requests include technical details such as your IP address.
        When you open WhatsApp or a social media link, that platform's privacy
        policy applies to your activity there.
      </p>
      <h2>Your information</h2>
      <p>
        To ask about, correct or request deletion of an enquiry, contact us
        using the email address you entered on the form. Include the approximate
        date of your enquiry so we can locate it.
      </p>
    </LegalPage>
  );
}
