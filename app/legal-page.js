export default function LegalPage({ title, children }) {
  return (
    <main className="container legal-page">
      <a href="/#home">Back to DigiTech</a>
      <h1>{title}</h1>
      {children}
      <h2>Contact us</h2>
      <p>
        Email DigiTech Services Limited at{" "}
        <a href="mailto:anmoldeep0190@gmail.com">anmoldeep0190@gmail.com</a>{" "}
        or call <a href="tel:+918860272855">+91 8860272855</a>.
      </p>
    </main>
  );
}
