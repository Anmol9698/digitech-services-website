import LegalPage from "../legal-page";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms for using the DigiTech Services Limited website and requesting services.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function Terms() {
  return (
    <LegalPage title={metadata.title}>
      <h2>Using this website</h2>
      <p>
        You may browse our work and contact us about a project. Please provide
        accurate contact details and only share material you have permission to
        send. Do not submit spam or interfere with the website or its services.
      </p>
      <h2>Enquiries and project agreements</h2>
      <p>
        Sending an enquiry does not place an order or commit you to a fee.
        Chat replies are automated and do not constitute a quote. Confirm the
        scope, fees, delivery schedule and payment terms with our team before
        starting a project.
      </p>
      <h2>Portfolio and results</h2>
      <p>
        The examples on this site illustrate previous work. Results vary by
        project, audience and budget. Please ask before reusing project images,
        logos or other content belonging to DigiTech or our clients.
      </p>
      <h2>External links</h2>
      <p>
        Other websites and social platforms have their own terms. For details
        about information you submit here, read our{" "}
        <a href="/privacy-policy">Privacy Policy</a>.
      </p>
    </LegalPage>
  );
}
