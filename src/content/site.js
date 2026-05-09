/**
 * UniGreek — single source for facts, CTAs, and process copy.
 * Edit here first; pages import from this file so messaging stays consistent.
 *
 * Site map (what each page is for):
 * - Home: positioning, key numbers once in the hero, categories teaser, same 4-step process (short).
 * - About: mission, audiences, the same 4 steps (long), values, quote CTA.
 * - Categories: grouped catalog; every “get started” path ends at Contact with one button label.
 * - FAQs: definitions (especially lead time); Contact is the action.
 * - Contact: inquiry form + short checklist + email/hours.
 */

export const brand = {
  name: 'UniGreek',
  shortDescription:
    'B2B Greek apparel for chapters, wholesalers, and campus retailers—clear specs, sampling before bulk, timelines you can share internally.',
}

/** Same labels everywhere = less confusion */
export const labels = {
  requestQuote: 'Request a quote',
  browseCategories: 'Browse categories',
  faqs: 'FAQs',
  goToForm: 'Go to inquiry form',
  contactUs: 'Contact us',
  aboutUs: 'About us',
  readFaqs: 'Read FAQs',
}

/** Facts — never duplicate numbers outside this list */
export const trustMetrics = [
  { label: 'Minimum order', value: 'From 5 pieces' },
  { label: 'Bulk lead time', value: '7 business days' },
  { label: 'Monthly capacity', value: '2,500 pieces' },
]

/** One definition of “7 business days” sitewide */
export const leadTimeNote =
  'Bulk lead time counts after final artwork approval and any required pre-production sample sign-off. Sampling and materials can add time before that window starts.'

export const pageContainer = 'mx-auto w-[92%] max-w-6xl'

/** Home hero — right column (uses trustMetrics for dynamic lines) */
export function getProgramSnapshotRows() {
  const m = trustMetrics
  return [
    { label: 'Bulk production clock', value: `${m[1].value}, after approvals` },
    { label: 'Monthly capacity', value: m[2].value },
    { label: 'Decoration', value: 'Embroidery · Screen print · DTG · Puff & specialty' },
    { label: 'Fulfillment', value: 'B2B dispatch · packing to your SOP' },
  ]
}

/** Home — three proof points */
export const valuePillars = [
  {
    title: 'Written specs',
    body: 'Construction, colors, and decoration captured in one place for reorders and approvals.',
  },
  {
    title: 'Sampling first',
    body: 'Sign off mockups or samples before bulk when the program needs it.',
  },
  {
    title: 'Clear milestones',
    body: 'Production and delivery steps you can share with finance or advisors.',
  },
]

/** Home — category teaser cards (deep link to /categories) */
export const homeCategoryTeasers = [
  {
    title: 'Chapter & campus essentials',
    body: 'Hoodies, crews, tees, and polos for recruitment, meetings, and everyday wear—decoration that holds up on campus.',
  },
  {
    title: 'Events, galas & philanthropy',
    body: 'Elevated fabrics and trims for founders day, homecoming, formals, and high-visibility philanthropy runs.',
  },
  {
    title: 'Wholesale & private label',
    body: 'Locked specs, labeling, and pack-out for accounts that cannot afford a mismatch on reorder.',
  },
]

/**
 * Four production stages — same order and titles on Home + About.
 * `summary` = short (Home cards). `detail` = full (About).
 */
export const productionSteps = [
  {
    id: '01',
    title: 'Brief & quote',
    summary: 'Share styles, quantities, dates, decoration, and in-hands targets.',
    detail:
      'You share styles, quantities, dates, and decoration goals. We respond with a clear scope, assumptions, and schedule.',
  },
  {
    id: '02',
    title: 'Sampling & approvals',
    summary: 'Mockups and samples align to approvals before bulk is scheduled.',
    detail:
      'Mockups and pre-production samples are approved before bulk—so committee and finance do not get surprised later.',
  },
  {
    id: '03',
    title: 'Production',
    summary: 'Bulk runs follow QC checkpoints against the signed scope.',
    detail: 'Bulk moves through defined quality checks, aligned to what we agreed in writing.',
  },
  {
    id: '04',
    title: 'Delivery',
    summary: 'Packing, labeling, and docs to your instructions.',
    detail: 'Packing and labeling follow your instructions, with updates you can forward internally.',
  },
]

/** Contact — what to include in the first message */
export const inquiryChecklist = [
  'Company / chapter & work email',
  'In-hands date (if fixed)',
  'Approx. quantities',
  'Decoration (embroidery, print, etc.)',
]

/** Contact — sidebar note (keep short) */
export const inquirySidebarNote =
  'We reply on business days. For a dated event, put the deadline in the first line of project details.'

/** Categories — how to use the page (3 steps) */
export const categoryPageHowTo = [
  { num: '1', title: 'Pick a group', text: 'Wearables, events & kits, or wholesale—match the section to your program.' },
  { num: '2', title: 'Add styles & quantities', text: 'Rough numbers and decoration intent help us confirm MOQ and timing.' },
  { num: '3', title: labels.requestQuote, text: 'Use the form on Contact—we respond with scope, sampling, and next steps.' },
]
