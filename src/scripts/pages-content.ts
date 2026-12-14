/**
 * The text of the static pages: About, Disclaimer, Privacy, Terms, Contact.
 *
 * Used by seed-pages.ts (a fresh database) and update-pages.ts (rewrites the
 * live pages). Edit here, then run `npm run pages:update`, or edit in the
 * admin panel — but the admin panel copy is then the one that counts.
 *
 * The Privacy page describes what the code actually does. If you add a
 * tracker, a cookie or a new service provider, update it here too.
 */

const SITE = 'Smart Money Express'
const DOMAIN = 'smartmoneyexpress.com'
const EMAIL = 'connect@smartmoneyexpress.com'

type Block = { h?: string; p?: string[]; ul?: string[] }

const text = (t: string) => ({
  type: 'text',
  text: t,
  format: 0,
  style: '',
  mode: 'normal',
  detail: 0,
  version: 1,
})

const base = { format: '', indent: 0, version: 1, direction: 'ltr' }

export const rich = (blocks: Block[]) => ({
  root: {
    type: 'root',
    ...base,
    direction: 'ltr' as const,
    children: blocks.flatMap((b) => {
      const nodes: any[] = []
      if (b.h) nodes.push({ type: 'heading', tag: 'h2', ...base, children: [text(b.h)] })
      for (const t of b.p ?? []) {
        nodes.push({ type: 'paragraph', ...base, textFormat: 0, children: [text(t)] })
      }
      if (b.ul?.length) {
        nodes.push({
          type: 'list',
          listType: 'bullet',
          start: 1,
          tag: 'ul',
          ...base,
          children: b.ul.map((t, i) => ({
            type: 'listitem',
            value: i + 1,
            ...base,
            children: [text(t)],
          })),
        })
      }
      return nodes
    }),
  },
})

export const PAGES = [
  {
    slug: 'about',
    title: `About ${SITE}`,
    standfirst:
      'We track where large investors put their money, and explain why in plain English.',
    body: rich([
      {
        p: [
          `${SITE} is a financial publication for people who follow Indian markets closely but do not have an afternoon to spend on filings. Every week, foreign institutions, domestic funds, mutual funds and company promoters leave a documentary trail of what they bought and sold. We read that trail, check it against primary sources, and write up what changed.`,
        ],
      },
      {
        h: 'What we do not do',
        p: [
          'We do not give investment advice. We publish no stock tips, no buy or sell calls, no target prices and no portfolio recommendations. Nothing on this site should be read as a suggestion that you take any particular action with your money.',
          'This is a deliberate editorial position rather than a technicality. Describing what large investors did is a different activity from telling you what to do, and we think the first is more useful anyway.',
        ],
      },
      {
        h: 'Who reads us',
        p: [
          'Our readers are largely High Net-worth Individuals and Non-Resident Indians — people who track Indian markets from Dubai, Singapore, London and New York, and who want a fast, sourced read rather than a feed of headlines.',
        ],
      },
      {
        h: 'Get in touch',
        p: [
          `Corrections, questions about our method and media enquiries are welcome through the contact page, or by email at ${EMAIL}.`,
        ],
      },
    ]),
  },
  {
    slug: 'disclaimer',
    title: 'Disclaimer',
    standfirst: `${SITE} publishes financial journalism. It is not investment advice.`,
    body: rich([
      {
        h: 'Not investment advice',
        p: [
          'The content on this site and in our newsletter is published for general information only. It does not constitute investment advice, a research recommendation, an offer, or a solicitation to buy or sell any security or financial instrument. It takes no account of your financial situation, objectives or risk tolerance.',
          'You should not act on anything published here without seeking independent advice from a suitably qualified and, where applicable, registered adviser.',
        ],
      },
      {
        h: 'No adviser relationship',
        p: [
          `${SITE} is a publication. We do not provide personalised investment advice, research reports, portfolio management or any other service regulated by the Securities and Exchange Board of India (SEBI). Reading this site, subscribing to our newsletter or contacting us does not create an adviser–client relationship.`,
          'If you need advice about your own investments, consult an investment adviser registered with SEBI, or with the equivalent regulator in the country where you live.',
        ],
      },
      {
        h: 'Flow indicators are not ratings',
        p: [
          'Flow indicators describe observed institutional and promoter activity over a stated historical period. They are descriptive, not predictive. A positive figure does not mean a security is attractive, and a negative figure does not mean it is unattractive.',
        ],
      },
      {
        h: 'Past activity and risk',
        p: [
          'Past buying or selling by any investor is not a reliable indicator of future returns. Investments in securities are subject to market risk, and you may lose some or all of the money you invest.',
        ],
      },
      {
        h: 'Accuracy',
        p: [
          'We take reasonable care to source figures from primary disclosures, but we do not warrant that the information here is accurate, complete or current. Filings are revised, data providers make errors, and markets move. Verify anything you intend to rely on.',
        ],
      },
      {
        h: 'Third-party sources and links',
        p: [
          'We cite and link to exchange filings, regulators, data providers and other websites for reference. We do not control those sources and are not responsible for their content, accuracy or availability.',
        ],
      },
      {
        h: 'No liability',
        p: [
          `To the fullest extent permitted by law, ${SITE} and its contributors accept no liability for any loss arising from the use of, or reliance on, anything published on this site or in our newsletter.`,
        ],
      },
    ]),
  },
  {
    slug: 'privacy',
    title: 'Privacy',
    standfirst: 'What we collect, why, who handles it, and how to get it deleted.',
    body: rich([
      {
        h: 'Who we are',
        p: [
          `${SITE} runs ${DOMAIN} and its newsletter, and is responsible for the personal data described on this page. For any privacy question or request, email ${EMAIL} or use the contact page.`,
        ],
      },
      {
        h: 'What we collect',
        ul: [
          'Newsletter: your email address, the date you signed up, where on the site you signed up, and that you accepted our disclaimer.',
          'Contact form: your name, email address, the subject and content of your message, and your IP address and browser user agent, which we keep to prevent abuse.',
          'Comments: your name, email address and comment, with your IP address and browser user agent for moderation. Your email address is never published.',
          'Reading statistics: a random visitor ID, and the pages you view and the page that referred you. We use these to count unique readers and how many people read each article. The ID is generated by us and is not linked to your name or email address.',
          'Analytics: if you accept analytics cookies, Google Analytics records how the site is used, such as pages viewed, approximate location and device type. IP addresses are anonymised, and advertising features are switched off.',
          'Site search: questions you type into the site search are sent to Google’s Gemini service to produce an answer. Please do not type personal information into it.',
        ],
      },
      {
        p: [
          'If you accept analytics cookies, we may also use Fingerprint, a device-recognition service, to recognise a returning device that has lost its visitor ID, so it is not counted as a new reader. It is used only for counting, and only with your consent.',
          'We do not collect payment details, and we do not ask for or knowingly collect sensitive personal data.',
        ],
      },
      {
        h: 'Why we use it',
        ul: [
          'To send the newsletter you asked for, based on your consent. You can withdraw it at any time by unsubscribing.',
          'To reply to messages you send us, and to publish and moderate comments you submit.',
          'To understand which articles are read and how the site performs, so we can improve it.',
          'To protect the site against spam, abuse and security threats, and to meet legal obligations.',
        ],
      },
      {
        p: [
          'We do not sell personal data, we do not use advertising cookies, and we do not build marketing profiles of readers.',
        ],
      },
      {
        h: 'Who we share it with',
        p: [
          'We use a small number of service providers to run the site. They process data on our behalf and only for the purposes above:',
        ],
        ul: [
          'Vercel — hosts the website.',
          'Neon — hosts our database, where subscriber, contact, comment and reading-statistics records are stored.',
          'Cloudflare — stores and serves images.',
          'Google — sends our email (Gmail), provides analytics (Google Analytics, with your consent) and powers site search (Gemini).',
          'Fingerprint — device recognition for reader counts, only with your consent.',
        ],
      },
      {
        p: [
          'We may also disclose information where the law requires it, or to protect our rights or the safety of others. Our providers may process data outside the country where you live, including in the United States. Where that happens, we rely on their contractual and legal safeguards for international transfers.',
        ],
      },
      {
        h: 'Cookies and browser storage',
        p: ['The site stores the following on your device:'],
        ul: [
          'smx_vid — a cookie and a browser-storage entry holding your random visitor ID, used to count unique readers. Expires after two years.',
          'cc-disclaimer-accepted — remembers that you accepted the disclaimer, so it is not shown on every visit.',
          'cc-consent — remembers whether you accepted or declined analytics cookies.',
          'cc-install-dismissed — remembers that you dismissed the prompt to install the site as an app.',
          'cc-preloaded and cc-exit-shown — last only for your browsing session and stop the loading screen and newsletter prompt from repeating.',
          '_ga and _ga_* — Google Analytics cookies, set only if you accept analytics. They expire after up to two years.',
        ],
      },
      {
        p: [
          'You can change your analytics choice at any time by clearing this site’s data in your browser, which brings the consent banner back. Blocking cookies entirely will not stop you reading the site.',
        ],
      },
      {
        h: 'How long we keep it',
        ul: [
          'Newsletter: until you unsubscribe. After that we keep only your address and the date you unsubscribed, so that we never email you again by mistake.',
          'Messages and comments: for as long as needed to deal with them, and published comments for as long as the article is online, unless you ask us to remove them.',
          'Reading statistics: kept so we can report readership over time. They identify a random ID, not a person.',
        ],
      },
      {
        h: 'Your rights',
        p: [
          'Depending on where you live, including under India’s Digital Personal Data Protection Act, 2023, the EU and UK General Data Protection Regulation, and similar laws, you can ask to access the personal data we hold about you, correct it, delete it, or withdraw consent you have given. You can also object to how we use it.',
          `To make a request, email ${EMAIL}. We will respond within one month. You can unsubscribe from the newsletter at any time using the link at the foot of every email. If you are unhappy with our response, you may complain to the data protection authority where you live.`,
        ],
      },
      {
        h: 'Security',
        p: [
          'Data is sent to and from the site over encrypted connections, and access to our systems is limited to the people who run the publication. No system is perfectly secure, but we take reasonable steps to protect what we hold.',
        ],
      },
      {
        h: 'Children',
        p: [
          'This site is intended for adults. We do not knowingly collect personal data from anyone under 18. If you believe a child has given us their details, contact us and we will delete them.',
        ],
      },
      {
        h: 'Changes to this policy',
        p: [
          'If we change how we handle personal data, we will update this page and the date at its foot. Significant changes will also be announced in the newsletter.',
        ],
      },
    ]),
  },
  {
    slug: 'terms',
    title: 'Terms of use',
    standfirst: 'The rules for using this site and its newsletter.',
    body: rich([
      {
        h: 'About these terms',
        p: [
          `These terms govern your use of ${DOMAIN} and its newsletter (together, "the site"), published by ${SITE} ("we", "us"). By using the site you agree to them. If you do not agree, please do not use the site.`,
          'Our Disclaimer and Privacy policy form part of these terms.',
        ],
      },
      {
        h: 'Not investment advice',
        p: [
          'Everything on the site is general information and financial journalism. It is not investment advice or a recommendation to buy, sell or hold any security. You are solely responsible for your own investment decisions. See our Disclaimer for details.',
        ],
      },
      {
        h: 'Copyright',
        p: [
          `All content on the site, including articles, charts, data compilations and design, is owned by ${SITE} or its licensors unless stated otherwise. You may read it, share links to it, and quote short extracts with attribution and a link to the original article.`,
          'You may not republish articles in full, resell or redistribute our content, scrape the site systematically, or use its content to train machine-learning models, without our written permission.',
        ],
      },
      {
        h: 'Newsletter',
        p: [
          'The newsletter is free. You can unsubscribe at any time using the link in any email. We may change how often it is sent, or stop sending it.',
        ],
      },
      {
        h: 'Comments and messages',
        p: [
          'You are responsible for anything you post or send to us. Do not submit anything that is unlawful, defamatory, abusive or misleading, that infringes someone else’s rights, that contains another person’s personal data, or that promotes a security, a service or a website.',
          'Comments are moderated. We may decline, edit or remove any comment, at our discretion. By posting a comment you allow us to publish it on the site, with the name you give.',
        ],
      },
      {
        h: 'Acceptable use',
        p: [
          'Do not attempt to gain unauthorised access to the site or its systems, interfere with its operation, introduce malicious code, or use it for any unlawful purpose. Automated access is allowed only for ordinary search-engine indexing.',
        ],
      },
      {
        h: 'Links to other sites',
        p: [
          'The site links to filings, data providers and other websites. We do not control them and are not responsible for their content, accuracy or availability.',
        ],
      },
      {
        h: 'Availability',
        p: [
          'The site is provided "as is". We may change, suspend or withdraw any part of it at any time, and we do not guarantee that it will always be available or free of errors.',
        ],
      },
      {
        h: 'Limitation of liability',
        p: [
          `To the fullest extent permitted by law, ${SITE} and its contributors are not liable for any loss or damage arising from your use of, or reliance on, the site, including any investment loss. Nothing in these terms excludes liability that cannot be excluded by law.`,
        ],
      },
      {
        h: 'Changes to these terms',
        p: [
          'We may update these terms from time to time. The date at the foot of this page shows when they were last reviewed. Continuing to use the site after a change means you accept the updated terms.',
        ],
      },
      {
        h: 'Governing law',
        p: [
          'These terms are governed by the laws of India. Any dispute arising from them, or from your use of the site, is subject to the exclusive jurisdiction of the courts of India.',
        ],
      },
      {
        h: 'Contact',
        p: [`Questions about these terms can be sent to ${EMAIL} or through the contact page.`],
      },
    ]),
  },
  {
    slug: 'contact',
    title: 'Contact',
    standfirst:
      'Corrections, questions about our method, media enquiries. We read everything.',
    body: rich([
      {
        p: [
          'We reply to most messages within two working days. We cannot answer questions about what to buy or sell, and we do not respond to unsolicited PR pitches about individual companies.',
        ],
      },
    ]),
  },
]
