export interface AttendeeData {
  firstName: string
  lastName: string
  group: string
}

export const usePrint = () => {
  const printSticker = (attendee: AttendeeData) => {
    const nameLine = `${attendee.firstName.toUpperCase()} ${attendee.lastName.toUpperCase()}`

    const stickerHTML = `
      <div class="sticker">
        <img class="sticker-bg" src="/etiqueta-deeper-divergente.png" />
        <div class="overlay">
          <p class="teen-name">${nameLine}</p>
          <p class="grupo-label">GRUPO</p>
          <p class="grupo-number">${attendee.group.toUpperCase()}</p>
        </div>
      </div>
    `

    const stickerCSS = `
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body { font-family: Arial, sans-serif; background: white; }
      .sticker {
        width: 101.6mm;
        height: 50.8mm;
        position: relative;
        background: #fff;
        overflow: hidden;
        break-inside: avoid;
      }
      .sticker-bg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
      .overlay {
        position: absolute;
        left: 50%;
        right: 25%;
        top: 20%;
        bottom: 20%;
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
    `

    const printContainer = document.createElement('div')
    printContainer.id = 'sticker-print-container'
    printContainer.innerHTML = stickerHTML

    const printStyle = document.createElement('style')
    printStyle.id = 'sticker-print-styles'
    printStyle.textContent = `
      @page { size: 101.6mm 152.4mm; margin: 0; }
      #sticker-print-container { display: none; }
      @media print {
        body > *:not(#sticker-print-container) { display: none !important; }
        #sticker-print-container { display: block !important; }
        ${stickerCSS}
      }
    `

    document.head.appendChild(printStyle)
    document.body.appendChild(printContainer)

    const cleanup = () => {
      document.head.removeChild(printStyle)
      document.body.removeChild(printContainer)
    }

    window.addEventListener('afterprint', cleanup, { once: true })
    setTimeout(() => window.print(), 100)
  }

  return { printSticker }
}
