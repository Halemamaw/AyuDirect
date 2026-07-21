import { makeDemoReference } from '../utils/demoReference'

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

export async function prepareAuditReceiptDemo({ applicationId, action }) {
  await delay(450)
  return {
    reference: makeDemoReference(applicationId, action),
    isSimulated: true,
    disclosure: 'Prepared for eGovChain anchoring — simulated',
  }
}
