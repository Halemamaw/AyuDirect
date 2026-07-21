const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

export async function verifyIdentity() {
  await delay(500)
  return { verified: true, provider: 'eVerify integration adapter', isSimulated: true }
}

export async function verifyLiveness({ captureComplete }) {
  await delay(500)
  return {
    verified: Boolean(captureComplete),
    provider: 'FaceLiveness integration adapter',
    isSimulated: true,
  }
}
