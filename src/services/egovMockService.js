const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

export async function signIn() {
  await delay(400)
  return { authenticated: true, provider: 'eGovPH sign-in adapter', isSimulated: true }
}

export async function sendNotification({ beneficiaryId, type }) {
  await delay(400)
  return { beneficiaryId, type, delivered: true, isSimulated: true }
}
