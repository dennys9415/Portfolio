// Removes the background from a portrait with Apple Vision (on-device, offline).
// Usage: swift scripts/cutout.swift <in.png> <out.png>
import Foundation
import Vision
import CoreImage
import CoreImage.CIFilterBuiltins
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count == 3 else { fputs("usage: cutout <in> <out>\n", stderr); exit(2) }
let input = URL(fileURLWithPath: args[1]), output = URL(fileURLWithPath: args[2])

guard let src = CGImageSourceCreateWithURL(input as CFURL, nil),
      let cg = CGImageSourceCreateImageAtIndex(src, 0, nil) else { fputs("cannot read input\n", stderr); exit(1) }

let request = VNGenerateForegroundInstanceMaskRequest()
let handler = VNImageRequestHandler(cgImage: cg)
try handler.perform([request])
guard let result = request.results?.first else { fputs("no foreground found\n", stderr); exit(1) }
let mask = try result.generateScaledMaskForImage(forInstances: result.allInstances, from: handler)

let image = CIImage(cgImage: cg)
let blend = CIFilter.blendWithMask()
blend.inputImage = image
blend.backgroundImage = CIImage.empty()
// Shrink the mask slightly so no white fringe from the studio background stays on the hair.
let erode = CIFilter.morphologyMinimum()
erode.inputImage = CIImage(cvPixelBuffer: mask)
erode.radius = 2
blend.maskImage = erode.outputImage
let ctx = CIContext()
guard let out = blend.outputImage,
      let png = ctx.createCGImage(out, from: image.extent, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)) else { exit(1) }
guard let dest = CGImageDestinationCreateWithURL(output as CFURL, UTType.png.identifier as CFString, 1, nil) else { exit(1) }
CGImageDestinationAddImage(dest, png, nil)
CGImageDestinationFinalize(dest)
print("wrote \(output.path)")
