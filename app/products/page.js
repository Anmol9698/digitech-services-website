import SiteHeader from "../site-header";
import Catalogue from "./catalogue";
import "./products.css";

export const metadata = {
  title: "ERP & CRM Products by Industry",
  description: "Explore ERP and CRM options for real estate, education, construction, healthcare, local businesses, professional services, retail and hospitality.",
  alternates: { canonical: "/products" },
  openGraph: { title: "DigiTech ERP & CRM Products", url: "/products" },
  twitter: { title: "DigiTech ERP & CRM Products" },
};

export default function Products() {
  return (
    <>
      <SiteHeader />
      <main className="products">
        <div className="product-intro">
          <div className="container">
            <div className="eyebrow">DigiTech Products</div>
            <h1>ERP &amp; CRM <span>by industry</span></h1>
            <p>Compare enterprise resource planning (ERP) tools for daily operations with customer relationship management (CRM) tools for enquiries, sales and follow-ups.</p>
          </div>
        </div>
        <Catalogue />
      </main>
    </>
  );
}
