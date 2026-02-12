const XLSX = require('xlsx')
 class utility{
constructor(){
    this.filePath = filePath
    this.userDetails = []
}

async loadUserDetailsFromExcel(filePath,sheetName) {
    const workbook = new XLSX.Workbook();
    await workbook.xlsx.readFile(filePath);
    const sheet = workbook.getWorksheet(sheetName); //give sheetName
    const row = sheet.getRow(2); // get row 2 (first data row, skip header)
    
    // Extract cells as array
    this.userDetails = row.values.slice(1); // skip index 0
    console.log('Loaded userDetails:', this.userDetails);
    return this.userDetails;
  }

}


