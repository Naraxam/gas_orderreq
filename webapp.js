function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Order Request')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
