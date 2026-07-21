import { makeDemoReference } from '../utils/demoReference'

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

export async function prepareAuditReceipt({ applicationId, action }) {
  await delay(450)
  return {
    reference: makeDemoReference(applicationId, action),
    provider: 'eGovChain integration adapter',
    isSimulated: true,
    disclosure: 'Prepared for eGovChain anchoring — simulated',
  }
}
