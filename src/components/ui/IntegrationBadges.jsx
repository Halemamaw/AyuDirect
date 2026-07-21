const integrations = ['eVerify', 'FaceLiveness', 'COMPASS', 'eGovChain']

export default function IntegrationBadges({ className = '' }) {
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`} aria-label="eGovernment API integrations">
      {integrations.map((integration) => (
        <span key={integration} className="rounded-full border border-blue-200 bg-blue-50 px-2 py-1 text-[10px] font-bold tracking-wide text-civic-700">
          {integration}
        </span>
      ))}
    </div>
  )
}
