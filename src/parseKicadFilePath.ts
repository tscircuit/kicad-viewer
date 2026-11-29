export const parseKicadFilePath = (
  filePath: string,
): { directory: string; fileName: string } => {
  const slashIndex = filePath.indexOf("/")
  if (slashIndex === -1) {
    return { directory: "", fileName: filePath }
  }
  return {
    directory: filePath.slice(0, slashIndex),
    fileName: filePath.slice(slashIndex + 1),
  }
}
