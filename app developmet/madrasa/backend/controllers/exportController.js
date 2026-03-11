const Student = require('../models/Student');
const ExcelJS = require('exceljs');
const { Document, Packer, Paragraph, Table, TableRow, TableCell, TextRun, HeadingLevel, AlignmentType, WidthType, BorderStyle } = require('docx');

const getFilteredStudents = async (query) => {
  const { department, className } = query;
  const filter = {};
  if (department && department !== 'সকল') filter.department = department;
  if (className && className !== 'সকল') filter.className = className;
  return await Student.find(filter).sort({ createdAt: -1 });
};

const formatDate = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' });
};

// Excel export
exports.exportExcel = async (req, res) => {
  try {
    const students = await getFilteredStudents(req.query);
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('ছাত্র তালিকা');

    sheet.mergeCells('A1:F1');
    sheet.getCell('A1').value = 'জামিয়া হাসানিয়া কওমিয়া ও এতিমখানা';
    sheet.getCell('A1').font = { bold: true, size: 16 };
    sheet.getCell('A1').alignment = { horizontal: 'center' };

    sheet.mergeCells('A2:F2');
    sheet.getCell('A2').value = 'রঘুনাথপুর, শিঙ্গাশোলপুর, কালিয়া, নড়াইল';
    sheet.getCell('A2').alignment = { horizontal: 'center' };

    sheet.mergeCells('A3:F3');
    sheet.getCell('A3').value = 'ছাত্র ভর্তি তালিকা';
    sheet.getCell('A3').font = { bold: true, size: 14 };
    sheet.getCell('A3').alignment = { horizontal: 'center' };

    sheet.addRow([]);

    const headerRow = sheet.addRow(['ক্রম', 'ছাত্রের নাম', 'পিতার নাম', 'বিভাগ', 'শ্রেণী', 'মোবাইল', 'ভর্তির তারিখ']);
    headerRow.font = { bold: true };
    headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '1B5E20' } };
    headerRow.font = { bold: true, color: { argb: 'FFFFFF' } };

    sheet.columns = [
      { width: 6 }, { width: 22 }, { width: 22 }, { width: 18 }, { width: 20 }, { width: 16 }, { width: 18 }
    ];

    students.forEach((s, i) => {
      const row = sheet.addRow([
        i + 1,
        s.studentName,
        s.fatherName,
        s.department,
        s.className,
        s.mobile,
        formatDate(s.admissionDate)
      ]);
      if (i % 2 === 0) {
        row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'E8F5E9' } };
      }
      row.alignment = { horizontal: 'center' };
    });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=student-list.xlsx');
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Word export
exports.exportWord = async (req, res) => {
  try {
    const students = await getFilteredStudents(req.query);

    const tableRows = [
      new TableRow({
        children: [
          new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'ক্রম', bold: true })] })], shading: { fill: '1B5E20' } }),
          new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'ছাত্রের নাম', bold: true })] })], shading: { fill: '1B5E20' } }),
          new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'পিতার নাম', bold: true })] })], shading: { fill: '1B5E20' } }),
          new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'বিভাগ', bold: true })] })], shading: { fill: '1B5E20' } }),
          new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'শ্রেণী', bold: true })] })], shading: { fill: '1B5E20' } }),
          new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'মোবাইল', bold: true })] })], shading: { fill: '1B5E20' } }),
          new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'ভর্তির তারিখ', bold: true })] })], shading: { fill: '1B5E20' } }),
        ]
      }),
      ...students.map((s, i) => new TableRow({
        children: [
          new TableCell({ children: [new Paragraph(String(i + 1))] }),
          new TableCell({ children: [new Paragraph(s.studentName)] }),
          new TableCell({ children: [new Paragraph(s.fatherName)] }),
          new TableCell({ children: [new Paragraph(s.department)] }),
          new TableCell({ children: [new Paragraph(s.className)] }),
          new TableCell({ children: [new Paragraph(s.mobile)] }),
          new TableCell({ children: [new Paragraph(formatDate(s.admissionDate))] }),
        ]
      }))
    ];

    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({
            children: [new TextRun({ text: 'জামিয়া হাসানিয়া কওমিয়া ও এতিমখানা', bold: true, size: 32 })],
            alignment: AlignmentType.CENTER,
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            children: [new TextRun({ text: 'রঘুনাথপুর, শিঙ্গাশোলপুর, কালিয়া, নড়াইল', size: 24 })],
            alignment: AlignmentType.CENTER,
          }),
          new Paragraph({
            children: [new TextRun({ text: 'ছাত্র ভর্তি তালিকা', bold: true, size: 28 })],
            alignment: AlignmentType.CENTER,
          }),
          new Paragraph(''),
          new Table({ rows: tableRows, width: { size: 100, type: WidthType.PERCENTAGE } }),
        ]
      }]
    });

    const buffer = await Packer.toBuffer(doc);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    res.setHeader('Content-Disposition', 'attachment; filename=student-list.docx');
    res.send(buffer);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
