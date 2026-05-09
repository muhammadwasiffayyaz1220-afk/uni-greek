import { trustMetrics, leadTimeNote, pageContainer } from '../content/site'

/**
 * Shared facts row — use on inner pages so Home is not overloaded with the same numbers twice.
 */
export function TrustRibbon({ showNote = true }) {
  return (
    <div className="border-b border-[#722F37]/10 bg-[#F9F5F6]">
      <div className={`grid divide-y divide-[#722F37]/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0 ${pageContainer}`}>
        {trustMetrics.map((m) => (
          <dl key={m.label} className="px-6 py-5 text-center sm:px-8 sm:py-6">
            <dt className="text-xs font-medium uppercase tracking-wider text-[#2B2B2B]/55">{m.label}</dt>
            <dd className="mt-2 font-display text-lg font-semibold text-[#2B2B2B]">{m.value}</dd>
          </dl>
        ))}
      </div>
      {showNote ? (
        <p className={`pb-4 text-center text-[11px] leading-relaxed text-[#2B2B2B]/50 ${pageContainer}`}>
          {leadTimeNote}
        </p>
      ) : null}
    </div>
  )
}
