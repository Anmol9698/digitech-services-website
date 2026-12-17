"use client";

import { useState } from "react";
import { industries } from "../industries";

const options = {
  property: {
    ERP: ["Property inventory & payments", "Track available units, reserve plots and reconcile instalments against payment schedules."],
    CRM: ["Buyer enquiries & site visits", "Match buyers to listings, schedule viewings and follow up on offers."],
  },
  education: {
    ERP: ["Campus administration", "Organise class timetables, attendance, fee collection and outstanding balances."],
    CRM: ["Admissions management", "Assign enquiries to counsellors, book campus tours and track applications through enrolment."],
  },
  construction: {
    ERP: ["Project costing & procurement", "Compare site budgets with actual costs, approve material orders and track contractor bills."],
    CRM: ["Tender & bid tracking", "Plan pre-bid meetings, manage quotation revisions and follow up before tender deadlines."],
  },
  healthcare: {
    ERP: ["Clinic operations", "Coordinate staff rosters, monitor supply levels and reconcile invoices across locations."],
    CRM: ["Appointment coordination", "Route appointment requests, manage rescheduling and organise reminders by communication preference."],
  },
  storefront: {
    ERP: ["Service jobs & billing", "Assign technicians, reserve parts and turn completed job sheets into invoices."],
    CRM: ["Local customer follow-up", "Log calls, send estimates and schedule callbacks for recurring maintenance."],
  },
  office: {
    ERP: ["Time & project billing", "Allocate consultants, review billable hours and invoice against milestones or retainers."],
    CRM: ["Client accounts & proposals", "Record discovery calls, track proposal approvals and plan contract renewals."],
  },
  retail: {
    ERP: ["Stock & order management", "Reconcile store and online orders, transfer stock between branches and plan replenishment."],
    CRM: ["Loyalty & repeat sales", "Manage rewards, track returns and group shoppers by purchase history for relevant offers."],
  },
  hospitality: {
    ERP: ["Rooms & housekeeping", "Track room availability, schedule cleaning and consolidate guest charges at checkout."],
    CRM: ["Guest relations & events", "Manage group booking enquiries, record guest preferences and follow up after stays."],
  },
};

export default function Catalogue() {
  const [sector, setSector] = useState("");
  const [type, setType] = useState("");
  const visible = industries.filter(({ scene }) => !sector || sector === scene);
  const types = type ? [type] : ["ERP", "CRM"];

  return (
    <div className="container product-directory">
      <div className="product-filters">
        <label>Sector
          <select value={sector} onChange={e => setSector(e.target.value)}>
            <option value="">All sectors</option>
            {industries.map(({ name, scene }) => <option key={scene} value={scene}>{name}</option>)}
          </select>
        </label>
        <div role="group" aria-label="Product type">
          {["", "ERP", "CRM"].map(value => (
            <button key={value} aria-pressed={value === type} onClick={() => setType(value)}>
              {value || "All products"}
            </button>
          ))}
        </div>
        <span role="status">{visible.length * types.length} {sector && type ? "option" : "options"}</span>
      </div>
      <div className="product-grid">
        {visible.map(({ name, scene }) => (
          <article id={`industry-${scene}`} key={scene}>
            <div className="sector-photo">
              <img src={"/products/" + scene + ".webp"} alt="" width="508" height="380" loading="lazy" />
              <h2>{name}</h2>
            </div>
            {types.map(key => {
              const [title, description] = options[scene][key];
              return (
                <div className="product-row" key={key}>
                  <span data-type={key}>{key}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </div>
              );
            })}
            <a href={"/?sector=" + scene + "&product=" + (type || "both") + "#contact"}>
              Discuss {name.toLowerCase()} {type || "solutions"} &rarr;
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
