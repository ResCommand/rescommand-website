import { PRICING_COMPARISON } from '@/lib/content'

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === 'boolean') {
    return value ? (
      <span aria-label="Included" className="inline-block h-[9px] w-[9px] rounded-full bg-signal" />
    ) : (
      <span aria-label="Not included" className="inline-block h-[1.5px] w-[9px] bg-grey align-middle" />
    )
  }
  return <span>{value}</span>
}

/** Feature comparison table in a bordered card: Core vs. Operator, Operator column tinted. */
export function PricingComparison() {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-paper">
    <table className="w-full min-w-[520px] border-collapse text-left text-[16px]">
      <caption className="sr-only">Feature comparison between Core and Operator plans</caption>
      <thead>
        <tr>
          <th scope="col" className="w-1/2 px-5 pb-3 pt-4 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-grey sm:px-6">
            Feature
          </th>
          <th scope="col" className="px-5 pb-3 pt-4 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-grey sm:px-6">
            Core
          </th>
          <th scope="col" className="bg-tint px-5 pb-3 pt-4 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-eyebrow sm:px-6">
            Operator
          </th>
        </tr>
      </thead>
      <tbody>
        {PRICING_COMPARISON.map((row) => (
          <tr key={row.label} className="border-t border-line">
            <th scope="row" className="px-5 py-3.5 font-semibold sm:px-6">
              {row.label}
            </th>
            <td className="px-5 py-3.5 text-grey sm:px-6">
              <Cell value={row.starter} />
            </td>
            <td className="bg-tint px-5 py-3.5 sm:px-6">
              <Cell value={row.pro} />
            </td>
          </tr>
        ))}
        <tr className="border-t border-line">
          <th scope="row" className="px-5 py-3.5 font-semibold sm:px-6">
            Price
          </th>
          <td className="px-5 py-3.5 font-semibold sm:px-6">$99/mo</td>
          <td className="bg-tint px-5 py-3.5 font-semibold sm:px-6">$199/mo</td>
        </tr>
      </tbody>
    </table>
    </div>
  )
}
