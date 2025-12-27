const { jsPDF } = require("jspdf");

function createPDF(content, filename) {
  const doc = new jsPDF();
  doc.text(content, 10, 10);
  doc.save(filename + ".pdf");
}

module.exports = createPDF;
