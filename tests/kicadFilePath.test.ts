import { expect, test } from "bun:test"
import { decodeKicadHash } from "../src/decodeKicadHash"
import { parseKicadFilePath } from "../src/parseKicadFilePath"

test("decodeKicadHash decodes percent-encoded footprint paths and tolerates malformed sequences", () => {
  expect(decodeKicadHash("#Module.pretty/Onion_Omega2%2B.kicad_mod")).toBe(
    "Module.pretty/Onion_Omega2+.kicad_mod",
  )
  expect(
    decodeKicadHash(
      "#Connector_Hirose_DF40.pretty/Hirose_DF40B%282.0%29-12DS.kicad_mod",
    ),
  ).toBe("Connector_Hirose_DF40.pretty/Hirose_DF40B(2.0)-12DS.kicad_mod")
  expect(decodeKicadHash("#broken%E0%A4%A.kicad_mod")).toBe(
    "broken%E0%A4%A.kicad_mod",
  )
})

test("parseKicadFilePath preserves nested subdirectories and handles root-level filenames", () => {
  expect(
    parseKicadFilePath("Package_SO.pretty/sub/SOIC-8.kicad_mod"),
  ).toEqual({
    directory: "Package_SO.pretty",
    fileName: "sub/SOIC-8.kicad_mod",
  })
  expect(parseKicadFilePath("Pin1Test.kicad_mod")).toEqual({
    directory: "",
    fileName: "Pin1Test.kicad_mod",
  })
})
