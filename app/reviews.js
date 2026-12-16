import { useState } from "react";
import { StarIcon as Star } from "@animateicons/react/lucide/star-icon";

const sampleReviews = [
  {
    name: "Priya Sharma",
    rating: 5,
    service: "Website Development",
    quote: "The new site made it easier to explain our services, and customers could find the enquiry form without having to call us first.",
  },
  {
    name: "Arjun Patel",
    rating: 5,
    service: "Google Ads",
    quote: "The campaign reports helped us understand which searches were bringing in enquiries and where to focus our budget.",
  },
  {
    name: "Neha Iyer",
    rating: 5,
    service: "SEO",
    quote: "The SEO plan gave us a clear order of priorities. We started with the pages customers relied on most and had a practical checklist for each one.",
  },
  {
    "name": "Rohan Mehta",
    "rating": 5,
    "service": "Lead Generation",
    "quote": "The form and WhatsApp links gave visitors clearer ways to reach us. We could also see where each enquiry originated."
  },
  {
    "name": "Meera Nair",
    "rating": 4,
    "service": "Meta Ads",
    "quote": "The team suggested testing two messages before increasing the budget. That made it easier to decide which creative to keep."
  },
  {
    "name": "Siddharth Rao",
    "rating": 5,
    "service": "Website Development",
    "quote": "The mobile preview made it easy for us to review the site. We could check the layout and enquiry flow before launch."
  },
  {
    "name": "Ananya Gupta",
    "rating": 5,
    "service": "SEO",
    "quote": "We received plain-language explanations for the technical changes, along with a list of pages to update first."
  },
  {
    "name": "Vikram Singh",
    "rating": 4,
    "service": "Google Ads",
    "quote": "Organizing the ads around specific services made the campaign easier to review. We could also see which searches to exclude."
  },
  {
    "name": "Kavya Reddy",
    "rating": 5,
    "service": "Website Development",
    "quote": "The product pages gave customers the details they usually asked for over the phone. The site was also easier for our team to update."
  },
  {
    "name": "Aditya Joshi",
    "rating": 5,
    "service": "Lead Generation",
    "quote": "The landing page and follow-up form worked together, so our team had the details it needed when replying to enquiries."
  },
  {
    "name": "Sneha Kulkarni",
    "rating": 4,
    "service": "Meta Ads",
    "quote": "We appreciated seeing the ad variations side by side before launch. The review helped us choose messaging that sounded like our business."
  },
  {
    "name": "Rahul Verma",
    "rating": 5,
    "service": "SEO",
    "quote": "The local search checklist helped us bring our location pages and business information into line."
  },
  {
    "name": "Ishita Das",
    "rating": 5,
    "service": "Website Development",
    "quote": "The handover covered how to make common updates and test the enquiry form, which helped us handle those tasks ourselves."
  },
];

function ReviewCards({ duplicate = false }) {
  return (
    <div className="reviews-track-group" aria-hidden={duplicate || undefined}>
      {sampleReviews.map(({ name, rating, service, quote }) => (
        <figure className="review-card" key={name}>
          <div className="review-stars" role="img" aria-label={rating + " out of 5 stars"}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={14} className={star <= rating ? "rating-star-filled" : undefined} aria-hidden="true" />
            ))}
          </div>
          <blockquote><p>{quote}</p></blockquote>
          <figcaption>
            <span className="review-initials" aria-hidden="true">{name.split(" ").map((part) => part[0]).join("")}</span>
            <span><strong>{name}</strong><small>{service}</small></span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function Reviews() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="reviews" className="section reviews-section" aria-labelledby="reviews-title">
      <div className="container reviews-heading">
        <div>
          <h2 id="reviews-title">Client Testimonials</h2>
          <p>From the first brief to launch day, here’s what working with DigiTech looks like.</p>
        </div>
        <button
          className="reviews-toggle"
          aria-label={paused ? "Resume testimonials" : "Pause testimonials"}
          onClick={() => setPaused(value => !value)}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M4 2L14 8L4 14Z" : "M3 2h4v12H3zM9 2h4v12H9z"} />
          </svg>
        </button>
      </div>
      <div className="reviews-carousel" tabIndex={0} role="region" aria-label="Browse client testimonials">
        <div className="reviews-track" data-paused={paused}>
          <ReviewCards />
          <ReviewCards duplicate />
        </div>
      </div>
    </section>
  );
}
