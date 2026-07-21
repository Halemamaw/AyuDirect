const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

export async function demoSignIn() {
  await delay(400)
  return { authenticated: true, provider: 'Demo eGovPH sign-in', isSimulated: true }
}

export async function sendNotificationDemo({ beneficiaryId, type }) {
  await delay(400)
  return { beneficiaryId, type, delivered: true, isSimulated: true }
}
