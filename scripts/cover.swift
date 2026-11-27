import AppKit
import CoreText

// Genera una portada 800×450 para un proyecto: captura de fondo oscurecida + textos
// con la misma tipografía (Oswald) que la imagen del portafolio.
// Uso (macOS): swift scripts/cover.swift <fondo> <dir-fuentes-oswald> <salida.jpg> <antetítulo> <título> <subtítulo>
//              [zoom focoX focoY destinoX destinoY]  (encuadre: lleva el punto foco de la captura al destino de la portada, en fracciones 0–1)
let args = CommandLine.arguments
let bgPath = args[1], fontDir = args[2], outPath = args[3]
let kicker = args[4], title = args[5], subtitle = args[6]
let num = { (i: Int, d: CGFloat) -> CGFloat in args.count > i ? CGFloat(Double(args[i]) ?? Double(d)) : d }
let zoom = num(7, 1), focusX = num(8, 0.5), focusY = num(9, 0.5), targetX = num(10, 0.5), targetY = num(11, 0.5)
let W: CGFloat = 800, H: CGFloat = 450

for w in ["500", "600", "700"] {
    let url = URL(fileURLWithPath: "\(fontDir)/oswald-latin-\(w)-normal.woff")
    if let data = try? Data(contentsOf: url),
       let descs = CTFontManagerCreateFontDescriptorsFromData(data as CFData) as? [CTFontDescriptor] {
        for d in descs {
            let f = CTFontCreateWithFontDescriptor(d, 12, nil)
            if let g = CTFontCopyGraphicsFont(f, nil) as CGFont? { CTFontManagerRegisterGraphicsFont(g, nil) }
        }
    }
}

func font(_ size: CGFloat, _ weight: NSFont.Weight) -> NSFont {
    let names: [NSFont.Weight: String] = [.medium: "Oswald-Medium", .semibold: "Oswald-SemiBold", .bold: "Oswald-Bold"]
    if let n = names[weight], let f = NSFont(name: n, size: size) { return f }
    return NSFont.systemFont(ofSize: size, weight: weight == .bold ? .heavy : weight, width: .condensed)
}

let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(W), pixelsHigh: Int(H), bitsPerSample: 8,
                           samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
                           bytesPerRow: 0, bitsPerPixel: 0)!
let cg = NSGraphicsContext(bitmapImageRep: rep)!.cgContext
cg.translateBy(x: 0, y: H); cg.scaleBy(x: 1, y: -1)
NSGraphicsContext.current = NSGraphicsContext(cgContext: cg, flipped: true)

// Fondo: captura en modo cover con zoom; el punto foco se lleva a la posición destino
let bg = NSImage(contentsOfFile: bgPath)!
let s = max(W / bg.size.width, H / bg.size.height) * zoom
let dw = bg.size.width * s, dh = bg.size.height * s
let ox = min(0, max(W - dw, targetX * W - focusX * dw))
let oy = min(0, max(H - dh, targetY * H - focusY * dh))
bg.draw(in: NSRect(x: ox, y: oy, width: dw, height: dh), from: .zero,
        operation: .sourceOver, fraction: 1, respectFlipped: true, hints: nil)

// Tinte cálido y oscurecido para integrarla con la estética del portafolio
NSColor(srgbRed: 0.35, green: 0.05, blue: 0.02, alpha: 0.28).setFill()
NSRect(x: 0, y: 0, width: W, height: H).fill(using: .multiply)

func gradient(_ stops: [(CGFloat, CGFloat)], from a: CGPoint, to b: CGPoint) {
    let colors = stops.map { NSColor(white: 0, alpha: $0.1).cgColor } as CFArray
    let g = CGGradient(colorsSpace: CGColorSpaceCreateDeviceRGB(), colors: colors, locations: stops.map { $0.0 })!
    cg.drawLinearGradient(g, start: a, end: b, options: [])
}
gradient([(0, 0.88), (0.5, 0.6), (0.8, 0.15), (1, 0)], from: .zero, to: CGPoint(x: W, y: 0))
gradient([(0, 0.35), (0.6, 0), (1, 0.75)], from: .zero, to: CGPoint(x: 0, y: H))

func text(_ str: String, _ f: NSFont, _ color: NSColor, kern: CGFloat, x: CGFloat, baseline: CGFloat, shadow: Bool = false) {
    var attrs: [NSAttributedString.Key: Any] = [.font: f, .foregroundColor: color, .kern: kern]
    if shadow { let sh = NSShadow(); sh.shadowColor = NSColor(white: 0, alpha: 0.85); sh.shadowOffset = NSSize(width: 0, height: -3); sh.shadowBlurRadius = 2; attrs[.shadow] = sh }
    NSAttributedString(string: str, attributes: attrs).draw(at: NSPoint(x: x, y: baseline - f.ascender))
}
let red = NSColor(srgbRed: 1, green: 0x40/255, blue: 0x48/255, alpha: 1)
let bone = NSColor(srgbRed: 0xe9/255, green: 0xe3/255, blue: 0xd6/255, alpha: 1)

red.setFill()
let arrow = NSBezierPath(); arrow.move(to: NSPoint(x: 36, y: 152)); arrow.line(to: NSPoint(x: 47, y: 161))
arrow.line(to: NSPoint(x: 36, y: 170)); arrow.line(to: NSPoint(x: 36, y: 164)); arrow.line(to: NSPoint(x: 41, y: 161))
arrow.line(to: NSPoint(x: 36, y: 158)); arrow.close(); arrow.fill()

text(kicker.uppercased(), font(20, .semibold), red, kern: 6, x: 56, baseline: 172)
text(title.uppercased(), font(88, .bold), bone, kern: 3, x: 52, baseline: 270, shadow: true)
NSRect(x: 56, y: 300, width: 56, height: 3).fill()
text(subtitle.uppercased(), font(22, .medium), bone, kern: 5, x: 124, baseline: 311)

NSGraphicsContext.current = nil
let jpg = rep.representation(using: .jpeg, properties: [.compressionFactor: 0.82])!
try! jpg.write(to: URL(fileURLWithPath: outPath))
print("Oswald:", NSFont(name: "Oswald-Bold", size: 12) != nil ? "sí" : "no", "| bytes:", jpg.count)
