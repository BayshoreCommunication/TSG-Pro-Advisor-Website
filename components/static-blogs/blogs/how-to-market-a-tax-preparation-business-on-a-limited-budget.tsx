import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { marketTaxBusinessPost } from "@/components/static-blogs/blogs-metadata";

type RecentPost = {
  title: string;
  slug: string;
  featuredImage?: {
    altText?: string;
    image?: {
      url?: string;
    };
  };
};

const inlineLinkClass =
  "font-semibold text-[#F26422] underline underline-offset-4 hover:text-[#d45318] transition-colors";

const keyTakeaways = [
  "Create a free Google Business Profile. Profiles attract clients.",
  "Use local SEO. SEO improves visibility.",
  "Satisfied customers generate referrals. Local partnerships build trust.",
  "Share tax information. Platforms build reach.",
  "Use email marketing. Marketing maintains relationships.",
  "Track marketing costs. Costs identify channels.",
];

const audienceQuestions = [
  "Who needs your tax preparation services most?",
  "Which customers can you serve most effectively?",
  "What problems do these customers want to solve?",
  "Which competitors already serve your target audience?",
];

const gbpChecklist = [
  "Businesses list names. Profiles show addresses. Owners add contacts.",
  "Hours guide customers. Categories display services.",
  "Website link and appointment booking information.",
  "Clear photos of your office and team.",
  "A detailed description of your tax preparation services.",
];

const localSeoExamples = [
  "Tax preparation services in Dallas, Texas.",
  "Affordable tax preparer in Houston.",
  "Small business tax preparation in Miami.",
  "Individual tax preparation services in Chicago.",
];

const socialMediaContentTypes = [
  "Short educational videos explaining common tax topics.",
  "Simple graphics highlighting important filing reminders.",
  "Frequently asked questions about your services.",
  "Customer testimonials shared with proper permission.",
];

const potentialPartners = [
  "Bookkeeping and accounting service providers.",
  "Small business consultants.",
  "Payroll service companies.",
  "Insurance agencies.",
  "Local business associations.",
  "Coworking spaces and entrepreneurial communities.",
];

const emailCampaignIdeas = [
  "Annual tax preparation reminders.",
  "Important filing deadline notifications.",
  "Document preparation checklists.",
  "Updates about your business services.",
  "Appointment availability announcements.",
];

const contentTopics = [
  "Documents needed for tax preparation.",
  "Taxpayers avoid mistakes.",
  "Freelancers follow tips.",
  "Small businesses understand taxes.",
  "Clients select preparers.",
];

const marketingTrackingRows = [
  {
    channel: "Google Business Profile",
    track: "Calls, directions, and inquiries",
    cost: "Free",
  },
  {
    channel: "Local SEO",
    track: "Organic traffic and leads",
    cost: "Low",
  },
  {
    channel: "Social Media",
    track: "Engagement and inquiries",
    cost: "Free to Low",
  },
  {
    channel: "Email Marketing",
    track: "Clicks and appointments",
    cost: "Free to Low",
  },
  {
    channel: "Referral Marketing",
    track: "Referred customers",
    cost: "Low",
  },
  {
    channel: "Google Ads",
    track: "Cost per qualified lead",
    cost: "Adjustable",
  },
  {
    channel: "Local Partnerships",
    track: "Referral inquiries",
    cost: "Low",
  },
];

const monthlyBudgetRows = [
  { activity: "Google Business Profile", budget: "$0" },
  { activity: "Website And Basic SEO", budget: "$30–50" },
  { activity: "Social Media Content", budget: "$0–30" },
  { activity: "Email Marketing", budget: "$0–20" },
  { activity: "Local Networking", budget: "$20–50" },
  { activity: "Paid Advertising", budget: "$50–100" },
  { activity: "Total", budget: "$100–250", isTotal: true },
];

const budgetAllocationSummary = [
  "Organic & Free Channels (SEO, GBP, Social, Email): ~40-50% effort, minimal capital",
  "Paid Local Advertising: ~$50–$100 / month (targeted local search & ads)",
  "Total Recommended Starter Budget: $100 – $250 / month",
];

const faqs = [
  {
    question:
      "1. How Can I Get Tax Preparation Clients Without Spending Money?",
    answer:
      "Create a free Google Business Profile and boost your local SEO. Ask happy clients for references, post tax tips on Facebook, and join local community boards.",
  },
  {
    question:
      "2. What Is The Best Marketing Strategy For A New Tax Preparation Business?",
    answer:
      "Initial steps include local SEO and Google Business Profile improvement to get your name in front of people online. References and positive reviews from your satisfied clients, and relevant educational content that you put out about the tax industry, are inexpensive ways to establish a new business.",
  },
  {
    question:
      "3. How Can Social Media Help Grow A Tax Preparation Business?",
    answer:
      "You can use social media to engage your potential customers with interesting and helpful tax tips and provide details in answer to their common questions. Showcase your abilities through educational posts and videos on social media platforms. Your potential customers will become familiar with you if you do this over time.",
  },
  {
    question:
      "4. When Should I Start Marketing My Tax Preparation Services?",
    answer:
      "Promote tax prep services early. Begin marketing before tax season arrives to let potential customers know about your company early on so they can plan. Be aggressive and stay consistent with marketing so you have new customers and appointments locked in before your competition does.",
  },
  {
    question:
      "5. How Can I Measure The Success Of My Tax Preparation Marketing?",
    answer:
      "You can gauge your marketing success by a count of inquiries, phone calls, booked appointments, or referrals from your website. By tracking the number of new clients generated by each channel and comparing that to marketing spends, you'll be able to pinpoint the channels that are working well and make necessary changes.",
  },
];

function postDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function BulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-5 space-y-3 rounded-2xl bg-gray-50 p-5 text-justify text-gray-700">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F26422]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://www.tsgproadvisor.com/blogs/how-to-market-a-tax-preparation-business-on-a-limited-budget#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.tsgproadvisor.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blogs",
          item: "https://www.tsgproadvisor.com/blogs",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "How To Market A Tax Preparation Business On A Limited Budget",
          item:
            "https://www.tsgproadvisor.com/blogs/how-to-market-a-tax-preparation-business-on-a-limited-budget",
        },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id":
        "https://www.tsgproadvisor.com/blogs/how-to-market-a-tax-preparation-business-on-a-limited-budget#blogposting",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id":
          "https://www.tsgproadvisor.com/blogs/how-to-market-a-tax-preparation-business-on-a-limited-budget",
      },
      headline:
        "How To Market A Tax Preparation Business On A Limited Budget",
      name: "Tax Preparation Business Marketing On A Budget",
      description:
        "Learn how to market a tax preparation business on a limited budget using local SEO, referrals, social media, and affordable advertising.",
      url:
        "https://www.tsgproadvisor.com/blogs/how-to-market-a-tax-preparation-business-on-a-limited-budget",
      image: {
        "@type": "ImageObject",
        url:
          "https://www.tsgproadvisor.com/images/static-blogs/how-to-market-a-tax-preparation-business-on-a-limited-budget.webp",
      },
      isPartOf: {
        "@type": "Blog",
        "@id": "https://www.tsgproadvisor.com/blogs#blog",
        name: "TSG ProAdvisor Blog",
        url: "https://www.tsgproadvisor.com/blogs",
      },
      about: {
        "@type": "Thing",
        name: "Tax Preparation Business Marketing on a Limited Budget",
      },
      keywords: [
        "tax preparation business marketing",
        "market a tax preparation business on a limited budget",
        "local SEO for tax preparers",
        "Google Business Profile for tax firms",
        "tax business referral marketing",
        "social media marketing for tax preparers",
        "email marketing for tax clients",
        "low-cost tax firm marketing",
        "Google Ads for tax preparation",
        "tax preparation marketing budget",
      ],
      author: {
        "@type": "Organization",
        name: "TSG ProAdvisor",
        url: "https://www.tsgproadvisor.com/",
      },
      publisher: {
        "@type": "Organization",
        name: "TSG ProAdvisor",
        url: "https://www.tsgproadvisor.com/",
        logo: {
          "@type": "ImageObject",
          url: "https://www.tsgproadvisor.com/images/logo.png",
        },
      },
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://www.tsgproadvisor.com/blogs/how-to-market-a-tax-preparation-business-on-a-limited-budget#faq",
      url:
        "https://www.tsgproadvisor.com/blogs/how-to-market-a-tax-preparation-business-on-a-limited-budget",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function HowToMarketATaxPreparationBusinessOnALimitedBudget({
  recentPosts = [],
}: {
  recentPosts?: RecentPost[];
}) {
  const sidebarPosts = recentPosts.filter(
    (item, index, arr) =>
      item.slug !== marketTaxBusinessPost.slug &&
      arr.findIndex((post) => post.slug === item.slug) === index
  );

  return (
    <div className="max-w-[1640px] mx-auto px-4 sm:px-8 w-full py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="grid gap-12 mb-10 grid-cols-1 lg:grid-cols-3">
        <article className="lg:col-span-2 text-justify">
          {/* Featured Image */}
          <figure className="mt-4">
            <div className="relative overflow-hidden rounded-2xl bg-[#131B2A]">
              <Image
                width={1200}
                height={720}
                src={marketTaxBusinessPost.featuredImage.image.url}
                alt={marketTaxBusinessPost.featuredImage.altText}
                title={marketTaxBusinessPost.featuredImage.title}
                aria-describedby="featured-image-description"
                className="w-full h-auto object-cover object-top"
                priority
              />
            </div>
            <figcaption className="mt-3 text-sm italic text-gray-600 text-left">
              {marketTaxBusinessPost.featuredImage.caption}
            </figcaption>
            <p id="featured-image-description" className="sr-only">
              {marketTaxBusinessPost.featuredImage.description}
            </p>
          </figure>

          {/* Published and Updated Dates (American format) */}
          <p className="text-sm italic text-black mt-4 text-left">
            Published: {postDate(marketTaxBusinessPost.createdAt)} | Updated:{" "}
            {postDate(marketTaxBusinessPost.updatedAt)}
          </p>

          {/* Title (H1) */}
          <h1 className="text-2xl md:text-4xl font-bold text-[#1B2639] my-6 text-left">
            How To Market A Tax Preparation Business On A Limited Budget
          </h1>

          {/* Subtitle / Intro Callout */}
          <div className="mt-6 rounded-2xl border border-[#F26422]/20 bg-[#FFF4ED] p-5 md:p-7 text-justify">
            <p className="text-gray-700 leading-relaxed font-semibold text-lg">
              If you&apos;re looking to market a tax preparation business on a
              tight budget, you have to focus on high-return, hyper-local
              organic strategies that use your expertise as your main marketing
              tool. Because tax preparation is a trust-based business, your best
              low-cost tools are direct community networking, local search
              optimization, and strategic referral systems.
            </p>
          </div>

          {/* Key Takeaways (H2) */}
          <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 md:p-7 shadow">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
              Key Takeaways
            </h2>
            <BulletList items={keyTakeaways} />
          </section>

          {/* 1. Identify Your Target Audience Before Spending Money (H2) */}
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
              1. Identify Your Target Audience Before Spending Money
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-8 text-gray-700 text-justify">
              <p>
                To improve your results, a brand must find the proper clients.
                By knowing your consumers, you can launch your advertising
                campaigns more efficiently while also minimizing wasted
                spending. Start with individuals, self-employed people, and
                business owners. Different targets will require a different
                approach to getting your message across, so start by identifying
                who you want to target and what their needs are.
              </p>
              <p className="font-semibold text-[#1B2639]">
                Consider these questions before developing your marketing
                strategy:
              </p>
            </div>

            <BulletList items={audienceQuestions} />
          </section>

          {/* 2. Create A Free Google Business Profile (H2) */}
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
              2. Create A Free Google Business Profile
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-8 text-gray-700 text-justify">
              <p>
                A{" "}
                <Link
                  href="https://www.google.com/business/"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className={inlineLinkClass}
                >
                  Google Business Profile
                </Link>{" "}
                can provide your business with online exposure at no cost to
                you. When users look for you and your services on Google Search
                and Maps, you may have a chance to appear in local search
                results. A properly optimized profile can generate beneficial
                leads without investing in paid advertising.
              </p>
              <p className="font-semibold text-[#1B2639]">
                Start by creating or claiming your business profile. Then
                complete the essential information:
              </p>
            </div>

            <BulletList items={gbpChecklist} />
          </section>

          {/* 3. Improve Your Website With Local SEO (H2) */}
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
              3. Improve Your Website With Local SEO
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-8 text-gray-700 text-justify">
              <p>
                Your website will let future customers know about your services
                and how to contact you. But your customers will need to find
                your website in the first place. And local SEO will get you
                noticed. What keywords do your customers use? Build in the
                neighborhood name and keyword searches for local services.
              </p>
              <p className="font-semibold text-[#1B2639]">For example:</p>
            </div>

            <BulletList items={localSeoExamples} />
          </section>

          {/* 4. Use Social Media To Build Trust (H2) */}
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
              4. Use Social Media To Build Trust
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-8 text-gray-700 text-justify">
              <p>
                For sales, use social media. This is where customers can find
                you. Select a network that aligns with your sales intentions,
                such as Facebook. You can offer helpful information about taxes,
                file frequently asked questions, and let customers know about
                major tax filing deadlines. Offer helpful tax prep tips to earn
                trust.
              </p>
              <p className="font-semibold text-[#1B2639]">
                Consider publishing these content types:
              </p>
            </div>

            <BulletList items={socialMediaContentTypes} />
          </section>

          {/* 5. Generate Referrals From Existing Customers (H2) */}
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
              5. Generate Referrals From Existing Customers
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-8 text-gray-700 text-justify">
              <p>
                Referral is inexpensive, and it is not expensive to get new
                consumers. Many consumers recommend services to friends, family,
                and co-workers when they are pleased with the outcome. You need
                an effective method to create mouth advertising. Simple tax
                preparation tips. Complete the work on time. Client
                confidentiality. Give encouragement to pleased consumers to
                recommend you to other people. Provide an argument for referrals
                and long-run partnerships by giving small discounts.
              </p>
            </div>

            {/* MID-CONTENT CTA BOX */}
            <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#1B2639] to-[#131B2A] p-6 md:p-8 text-white text-center shadow-lg">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#F26422]">
                GROW YOUR TAX PRACTICE
              </p>
              <h2 className="mt-2 text-xl md:text-3xl font-bold">
                Ready to Scale Your Tax Business Marketing?
              </h2>
              <p className="mt-3 text-white/80 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
                Get expert guidance and high-converting marketing solutions
                tailored specifically for local service professionals.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex rounded-xl bg-[#F26422] px-6 sm:px-8 py-3 font-bold text-white transition hover:bg-white hover:text-[#F26422]"
              >
                CONTACT TSG ProAdvisor TODAY
              </Link>
            </div>
          </section>

          {/* 6. Build Partnerships With Other Local Businesses (H2) */}
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
              6. Build Partnerships With Other Local Businesses
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-8 text-gray-700 text-justify">
              <p>
                Strategic partnerships reach new customers. Businesses find
                similar audiences. Companies avoid direct competition.
                Collaborations expand market reach.
              </p>
              <p className="font-semibold text-[#1B2639]">
                Potential partners include:
              </p>
            </div>

            <BulletList items={potentialPartners} />
          </section>

          {/* 7. Use Email Marketing To Bring Back Previous Clients (H2) */}
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
              7. Use Email Marketing To Bring Back Previous Clients
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-8 text-gray-700 text-justify">
              <p>
                It costs less to keep a client than to find a new one. Email
                marketing is an easy approach to keep in touch with former
                consumers. Build an email list with authorization and urge
                website visitors to subscribe for tax updates. Fill their
                inboxes with relevant tips, crucial deadlines and practical
                guidance, not advertising communications.
              </p>
              <p className="font-semibold text-[#1B2639]">
                For example, your email campaigns could include:
              </p>
            </div>

            <BulletList items={emailCampaignIdeas} />
          </section>

          {/* 8. Create Helpful Content To Attract Organic Traffic (H2) */}
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
              8. Create Helpful Content To Attract Organic Traffic
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-8 text-gray-700 text-justify">
              <p>
                Content marketing demonstrates professional knowledge. Articles
                attract search visitors. Businesses publish useful topics.
                Owners address customer concerns.
              </p>
              <p className="font-semibold text-[#1B2639]">
                Consider writing about:
              </p>
            </div>

            <BulletList items={contentTopics} />
          </section>

          {/* 9. Use Community Marketing And Local Events (H2) */}
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
              9. Use Community Marketing And Local Events
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-8 text-gray-700 text-justify">
              <p>
                Marketing is a way of growing firms by opening the door to new
                clients. Network among community business associations, attend
                business-related conventions, and organize events or information
                sessions. Invite speakers or specialists to discuss tax needs,
                but do not provide personal tax advice. Create professional
                fliers for your service center, including contact details and
                assistance for community-based events.
              </p>
            </div>
          </section>

          {/* 10. Use Affordable Paid Advertising Strategically (H2) */}
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
              10. Use Affordable Paid Advertising Strategically
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-8 text-gray-700 text-justify">
              <p>
                Paid marketing can support lead generation when organic
                marketing needs a shot in the arm. With small budgets, you can
                experiment with{" "}
                <Link
                  href="https://ads.google.com/"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className={inlineLinkClass}
                >
                  Google Ads
                </Link>{" "}
                and{" "}
                <Link
                  href="https://www.facebook.com/business/ads"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className={inlineLinkClass}
                >
                  Facebook Ads
                </Link>
                . Use service-specific, location-oriented search terms to target
                local searches.
              </p>
              <p>
                Google Ads can reach people actively looking for tax services,
                while Facebook Ads help you share educational content and build
                awareness. Create separate campaigns for each platform and track
                actual phone calls and appointment requests instead of focusing
                only on impressions.
              </p>
              <p>
                Mind your leads quality. Audit campaigns with bad targeting, fix
                weak ad copies and cut your ads budget on ads that don&apos;t
                bring in paying clients.
              </p>
            </div>
          </section>

          {/* 11. Track Your Marketing Results And Adjust Your Budget (H2) */}
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
              11. Track Your Marketing Results And Adjust Your Budget
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-8 text-gray-700 text-justify">
              <p>
                Limited budgets demand care. You track business results. You use
                simple spreadsheets. You record marketing expenses. You monitor
                customer inquiries. You compare channel performance.
              </p>
            </div>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="min-w-full divide-y divide-gray-200 text-left">
                <thead className="bg-[#131B2A] text-white">
                  <tr>
                    <th className="px-5 py-4 text-left text-sm font-bold uppercase tracking-wider">
                      Marketing Channel
                    </th>
                    <th className="px-5 py-4 text-left text-sm font-bold uppercase tracking-wider">
                      What To Track
                    </th>
                    <th className="px-5 py-4 text-left text-sm font-bold uppercase tracking-wider">
                      Cost Level
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {marketingTrackingRows.map((row, index) => (
                    <tr
                      key={row.channel}
                      className={index % 2 === 0 ? "bg-[#F4F7FC]" : "bg-white"}
                    >
                      <td className="px-5 py-4 text-sm font-bold text-[#1B2639]">
                        {row.channel}
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-700">
                        {row.track}
                      </td>
                      <td className="px-5 py-4 text-sm font-semibold text-[#F26422]">
                        {row.cost}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 space-y-4 text-[17px] leading-8 text-gray-700 text-justify">
              <p>
                You calculate customer acquisition costs. You divide marketing
                expenses. You acquire new customers.
              </p>
              <p>
                You compare acquisition costs. You evaluate average revenue. You
                track marketing results. You review strategies regularly.
              </p>
            </div>
          </section>

          {/* How Much Should You Spend Marketing Your Tax Preparation Business? (H2) */}
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
              How Much Should You Spend Marketing Your Tax Preparation Business?
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-8 text-gray-700 text-justify">
              <p>
                The marketing budget depends on the size, ambitions, and
                resources of your organization. As a fledgling firm, begin
                investing in free marketing choices like social media marketing,
                referrals and local SEO. Once your business starts to flourish,
                you may dedicate more funding into paid advertising or other
                marketing methods.
              </p>
              <p className="font-semibold text-[#1B2639]">
                Consider this illustrative monthly budget:
              </p>
            </div>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="min-w-full divide-y divide-gray-200 text-left">
                <thead className="bg-[#131B2A] text-white">
                  <tr>
                    <th className="px-5 py-4 text-left text-sm font-bold uppercase tracking-wider">
                      Marketing Activity
                    </th>
                    <th className="px-5 py-4 text-left text-sm font-bold uppercase tracking-wider">
                      Suggested Monthly Budget
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {monthlyBudgetRows.map((row, index) => (
                    <tr
                      key={row.activity}
                      className={
                        row.isTotal
                          ? "bg-[#FFF4ED]"
                          : index % 2 === 0
                            ? "bg-[#F4F7FC]"
                            : "bg-white"
                      }
                    >
                      <td
                        className={`px-5 py-4 text-sm font-bold ${
                          row.isTotal ? "text-[#131B2A]" : "text-[#1B2639]"
                        }`}
                      >
                        {row.activity}
                      </td>
                      <td
                        className={`px-5 py-4 text-sm font-semibold ${
                          row.isTotal
                            ? "text-[#F26422] font-bold"
                            : "text-[#F26422]"
                        }`}
                      >
                        {row.budget}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 space-y-4 text-[17px] leading-8 text-gray-700 text-justify">
              <p>
                These figures represent planning estimates. Actual expenses
                vary. Locations affect costs. Tools influence prices.
                Competition shifts spending.
              </p>
              <p>
                You start small. You measure results. You increase spending.
                Channels demonstrate returns.
              </p>
            </div>

            {/* Marketing Budget Allocation Summary Callout */}
            <div className="mt-6 rounded-2xl border border-[#F26422]/25 bg-[#FFF4ED] p-5 md:p-7">
              <h3 className="text-lg md:text-xl font-bold text-[#1B2639] text-left">
                Marketing Budget Allocation Summary
              </h3>
              <ul className="mt-4 space-y-3 text-[16px] leading-7 text-gray-700 text-justify">
                {budgetAllocationSummary.map((item, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#F26422]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Conclusion (H2) */}
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
              Conclusion
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-8 text-gray-700 text-justify">
              <p>
                Marketing works best when you do it consistently even with a
                tiny budget. Consider marketing efforts that will bring in new
                customers, e.g., increase local search, use referrals, develop
                content, and nurture your customers. Keep your Google Business
                Profile up to date, your website looking sharp, and your social
                media active. Be active in the groups in your local community.
                Send helpful messages. See what&apos;s working by looking at
                your marketing performance. Learn from these observations and
                improve with time.
              </p>
              <p>
                <Link href="/services" className={inlineLinkClass}>
                  TSG ProAdvisor
                </Link>{" "}
                can help you market your business and build a stronger brand.
                Our team provides solutions that allow professionals to reach
                their goals by marketing their firm, increasing exposure,
                connecting with prospects, and creating new business.
              </p>
            </div>

            {/* BOTTOM CTA BOX */}
            <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#1B2639] to-[#131B2A] p-6 md:p-8 text-white text-center shadow-lg">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#F26422]">
                GROW WITH TSG PROADVISOR
              </p>
              <h2 className="mt-2 text-xl md:text-3xl font-bold">
                Transform Your Business Growth Today
              </h2>
              <p className="mt-3 text-white/80 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
                Reach out to TSG ProAdvisor to develop high-impact,
                budget-friendly marketing campaigns for your tax business.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex rounded-xl bg-[#F26422] px-6 sm:px-8 py-3 font-bold text-white transition hover:bg-white hover:text-[#F26422]"
              >
                CONTACT TSG ProAdvisor
              </Link>
            </div>
          </section>

          {/* FAQs Section (H2) */}
          <section className="mt-12">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B2639] mb-6 text-left">
              FAQs
            </h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 shadow-sm"
                >
                  <h3 className="text-lg md:text-xl font-bold text-[#1B2639] text-left">
                    {faq.question}
                  </h3>
                  <p className="mt-3 text-[17px] leading-8 text-gray-700 text-justify">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Disclaimer (H2) */}
          <section className="mt-12 rounded-2xl border border-gray-200 bg-gray-50 p-6">
            <h2 className="text-xl font-bold text-[#1B2639] mb-2 text-left">
              Disclaimer
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed text-justify">
              This blog is for informational purposes only. If you want to know
              anything in details, please contact{" "}
              <Link href="/contact" className={inlineLinkClass}>
                TSG ProAdvisor
              </Link>
              .
            </p>
          </section>
        </article>

        {/* Sidebar / Recent Posts */}
        <aside className="lg:col-span-1">
          <div className="sticky top-8 space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow">
              <h3 className="text-xl font-bold text-[#1B2639] pb-4 border-b border-gray-200">
                Recent Posts
              </h3>
              <div className="mt-6 space-y-5">
                {sidebarPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blogs/${post.slug}`}
                    className="group flex gap-4 items-center"
                  >
                    {post.featuredImage?.image?.url && (
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                        <Image
                          src={post.featuredImage.image.url}
                          alt={post.featuredImage.altText || post.title}
                          fill
                          className="object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <h4 className="text-sm font-semibold text-[#1B2639] group-hover:text-[#F26422] transition line-clamp-2">
                      {post.title}
                    </h4>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
