const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

export async function prepareWalletCreditDemo({ applicationId, amount }) {
  await delay(500)
  return { applicationId, amount, status: 'completed', isSimulated: true }
}
