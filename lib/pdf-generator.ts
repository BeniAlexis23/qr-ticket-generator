import jsPDF from "jspdf"
import html2canvas from "html2canvas"
import type { Ticket } from "./storage"

export async function generateTicketPDF(ticket: Ticket, elementId: string) {
  try {
    const element = document.getElementById(elementId)
    if (!element) {
      console.error("Element not found for PDF generation")
      return
    }

    const canvas = await html2canvas(element, {
      backgroundColor: ticket.sold ? "#f0fdf4" : "#ffffff",
      scale: 2,
      useCORS: true,
      allowTaint: true,
    })

    const imgWidth = 210 // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    const pdf = new jsPDF("p", "mm", "a4")

    pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, imgWidth, imgHeight)
    pdf.save(`${ticket.code}.pdf`)
  } catch (error) {
    console.error("Error generating PDF:", error)
  }
}

export async function generateTicketPDFAsBase64(ticket: Ticket, elementId: string): Promise<string> {
  try {
    const element = document.getElementById(elementId)
    if (!element) {
      console.error("Element not found for PDF generation")
      return ""
    }

    const canvas = await html2canvas(element, {
      backgroundColor: ticket.sold ? "#f0fdf4" : "#ffffff",
      scale: 2,
      useCORS: true,
      allowTaint: true,
    })

    const imgWidth = 210 // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    const pdf = new jsPDF("p", "mm", "a4")

    pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, imgWidth, imgHeight)
    return pdf.output("dataurlstring")
  } catch (error) {
    console.error("Error generating PDF:", error)
    return ""
  }
}
