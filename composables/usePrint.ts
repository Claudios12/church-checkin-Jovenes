export interface AttendeeData {
  firstName: string
  lastName: string
  group: string
}

export const usePrint = () => {
  const printSticker = (attendee: AttendeeData) => {
    const nameLine = `${attendee.firstName.toUpperCase()} ${attendee.lastName.toUpperCase()}`
    const imgSrc = `${window.location.origin}/etiqueta-deeper-divergente.png`

    const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { background: white; font-family: Arial, sans-serif; }
@page { size: 101.6mm 152.4mm; margin: 0; }
.sticker {
  width: 101.6mm;
  height: 50.8mm;
  position: relative;
  overflow: hidden;
}
.sticker-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 101.6mm;
  height: 50.8mm;
  display: block;
  object-fit: fill;
}
.overlay {
  position: absolute;
  left: 53%;
  right: 15%;
  top: 20%;
  bottom: 25%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  text-align: center;
  overflow: hidden;
  transform: rotate(-90deg);
}
.teen-name {
  font-size: 10pt;
  font-weight: bold;
  color: #111;
  text-transform: uppercase;
  line-height: 1.1;
  word-break: break-word;
  overflow-wrap: break-word;
  max-width: 100%;
}
.grupo-label {
  font-size: 7pt;
  font-weight: bold;
  color: #444;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-top: auto;
}
.grupo-number {
  font-size: 20pt;
  font-weight: bold;
  color: #111;
  line-height: 1;
}
</style>
</head>
<body>
<div class="sticker">
  <img class="sticker-bg" id="bgImg" src="${imgSrc}" />
  <div class="overlay">
    <p class="teen-name">${nameLine}</p>
    <p class="grupo-label">GRUPO</p>
    <p class="grupo-number">${attendee.group.toUpperCase()}</p>
  </div>
</div>
</body>
</html>`

    const iframe = document.createElement('iframe')
    iframe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;border:none;visibility:hidden;'
    document.body.appendChild(iframe)

    const iframeDoc = iframe.contentDocument!
    iframeDoc.open()
    iframeDoc.write(html)
    iframeDoc.close()

    const img = iframeDoc.getElementById('bgImg') as HTMLImageElement
    const doPrint = () => {
      iframe.contentWindow!.focus()
      iframe.contentWindow!.print()
      setTimeout(() => document.body.removeChild(iframe), 1000)
    }

    if (img.complete && img.naturalWidth > 0) {
      setTimeout(doPrint, 300)
    } else {
      img.addEventListener('load', () => setTimeout(doPrint, 300))
      img.addEventListener('error', () => setTimeout(doPrint, 300))
    }
  }

  return { printSticker }
}
