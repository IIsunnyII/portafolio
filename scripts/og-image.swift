import AppKit
import CoreText

// Genera public/og-image.jpg (1200×630) para vistas previas en redes.
// Uso (macOS): npm run og
let args = CommandLine.arguments
let bgPath = args[1], fontDir = args[2], outPath = args[3]
let W: CGFloat = 1200, H: CGFloat = 630

// Registrar Oswald (woff) si CoreText lo acepta; si no, fuente condensada del sistema.
for w in ["500", "600", "700"] {
    let url = URL(fileURLWithPath: "\(fontDir)/oswald-latin-\(w)-normal.woff")
    if let data = try? Data(contentsOf: url),
       let descs = CTFontManagerCreateFontDescriptorsFromData(data as CFData) as? [CTFontDescriptor] {
        for d in descs {
            if let f = CTFontCreateWithFontDescriptor(d, 12, nil) as CTFont?,
               let g = CTFontCopyGraphicsFont(f, nil) as CGFont? {
                CTFontManagerRegisterGraphicsFont(g, nil)
            }
        }
    }
}

func font(_ size: CGFloat, _ weight: NSFont.Weight) -> NSFont {
    let names: [NSFont.Weight: String] = [.medium: "Oswald-Medium", .semibold: "Oswald-SemiBold", .bold: "Oswald-Bold"]
    if let n = names[weight], let f = NSFont(name: n, size: size) { return f }
    if let f = NSFont(name: "Oswald", size: size) {
        return NSFontManager.shared.convert(f, toHaveTrait: weight == .bold ? .boldFontMask : [])
    }
    return NSFont.systemFont(ofSize: size, weight: weight == .bold ? .heavy : weight, width: .condensed)
}

let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(W), pixelsHigh: Int(H), bitsPerSample: 8,
                           samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
                           bytesPerRow: 0, bitsPerPixel: 0)!
let ctx = NSGraphicsContext(bitmapImageRep: rep)!
let cg = ctx.cgContext
cg.translateBy(x: 0, y: H); cg.scaleBy(x: 1, y: -1)       // origen arriba-izquierda, como canvas
NSGraphicsContext.current = NSGraphicsContext(cgContext: cg, flipped: true)

// Fondo (cover, desplazado a la derecha para que se vea el emblema)
let bg = NSImage(contentsOfFile: bgPath)!
let s = max(W / bg.size.width, H / bg.size.height)
let dw = bg.size.width * s, dh = bg.size.height * s
bg.draw(in: NSRect(x: (W - dw) * 0.75, y: (H - dh) / 2, width: dw, height: dh), from: .zero,
        operation: .sourceOver, fraction: 1, respectFlipped: true, hints: nil)

func gradient(_ stops: [(CGFloat, CGFloat)], from a: CGPoint, to b: CGPoint) {
    let colors = stops.map { NSColor(white: 0, alpha: $0.1).cgColor } as CFArray
    let g = CGGradient(colorsSpace: CGColorSpaceCreateDeviceRGB(), colors: colors, locations: stops.map { $0.0 })!
    cg.drawLinearGradient(g, start: a, end: b, options: [])
}
gradient([(0, 0.9), (0.45, 0.7), (0.75, 0.15), (1, 0)], from: .zero, to: CGPoint(x: W, y: 0))
gradient([(0, 0.35), (0.7, 0), (1, 0.7)], from: .zero, to: CGPoint(x: 0, y: H))

func text(_ str: String, _ f: NSFont, _ color: NSColor, kern: CGFloat, x: CGFloat, baseline: CGFloat, shadow: Bool = false) {
    var attrs: [NSAttributedString.Key: Any] = [.font: f, .foregroundColor: color, .kern: kern]
    if shadow { let sh = NSShadow(); sh.shadowColor = NSColor(white: 0, alpha: 0.8); sh.shadowOffset = NSSize(width: 0, height: -3); attrs[.shadow] = sh }
    NSAttributedString(string: str, attributes: attrs).draw(at: NSPoint(x: x, y: baseline - f.ascender))
}
let red = NSColor(srgbRed: 1, green: 0x40/255, blue: 0x48/255, alpha: 1)
let bone = NSColor(srgbRed: 0xe9/255, green: 0xe3/255, blue: 0xd6/255, alpha: 1)

// Flecha de selección
red.setFill()
let arrow = NSBezierPath(); arrow.move(to: NSPoint(x: 50, y: 145)); arrow.line(to: NSPoint(x: 64, y: 156))
arrow.line(to: NSPoint(x: 50, y: 167)); arrow.line(to: NSPoint(x: 50, y: 160)); arrow.line(to: NSPoint(x: 56, y: 156))
arrow.line(to: NSPoint(x: 50, y: 152)); arrow.close(); arrow.fill()

text("PORTAFOLIO", font(26, .semibold), red, kern: 8, x: 80, baseline: 180)
text("AHUIZOTL MORALES", font(112, .bold), bone, kern: 4, x: 76, baseline: 320, shadow: true)
NSRect(x: 80, y: 360, width: 70, height: 4).fill()
text("DESARROLLADOR FULLSTACK", font(38, .semibold), red, kern: 10, x: 170, baseline: 375)
text("SQL SERVER · MYSQL · PYTHON · NODE.JS · REACT", font(26, .medium), bone, kern: 5, x: 80, baseline: 440)

// Barra inferior
NSColor(white: 0, alpha: 0.6).setFill(); NSRect(x: 0, y: H - 70, width: W, height: 70).fill()
NSColor(srgbRed: 0.85, green: 0.82, blue: 0.77, alpha: 0.25).setFill(); NSRect(x: 0, y: H - 70, width: W, height: 1).fill()
text("CANCÚN, MÉXICO   ·   GITHUB.COM/IISUNNYII", font(22, .medium), bone, kern: 4, x: 80, baseline: H - 27)

NSGraphicsContext.current = nil
let jpg = rep.representation(using: .jpeg, properties: [.compressionFactor: 0.86])!
try! jpg.write(to: URL(fileURLWithPath: outPath))
print("Oswald:", NSFont(name: "Oswald-Bold", size: 12) != nil ? "sí" : "no (fuente del sistema)", "| bytes:", jpg.count)
