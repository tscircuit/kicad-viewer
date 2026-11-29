export const decodeKicadHash = (rawHash: string): string => {
  const withoutHash = rawHash.startsWith("#") ? rawHash.slice(1) : rawHash
  let decoded = withoutHash
  try {
    decoded = decodeURIComponent(withoutHash)
  } catch {
    decoded = withoutHash
  }
  return decoded.replace(/^\/+/, "")
}
