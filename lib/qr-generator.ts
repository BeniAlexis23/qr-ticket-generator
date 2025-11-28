import QRCode from "qrcode"

export const generateQRCode = async (data: string): Promise<string> => {
  try {
    const qrCode = await QRCode.toDataURL(data, {
      width: 300,
      margin: 2,
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
    })
    return qrCode
  } catch (error) {
    console.error("Error generating QR code:", error)
    throw error
  }
}

export const generateQRCodeAsImage = async (data: string): Promise<Blob> => {
  try {
    return QRCode.toCanvas(data, {
      width: 300,
      margin: 2,
    }).then((canvas) => {
      return new Promise<Blob>((resolve) => {
        canvas.toBlob((blob) => {
          if (blob) resolve(blob)
        })
      })
    })
  } catch (error) {
    console.error("Error generating QR code image:", error)
    throw error
  }
}
