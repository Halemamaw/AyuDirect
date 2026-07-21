const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

export async function verifyIdentityDemo() {
  await delay(500)
  return { verified: true, provider: 'eVerify demo adapter', isSimulated: true }
}

export async function verifyLivenessDemo({ captureComplete }) {
  await delay(500)
  return {
    verified: Boolean(captureComplete),
    provider: 'AyuDirect demo adapter',
    isSimulated: true,
  }
}
