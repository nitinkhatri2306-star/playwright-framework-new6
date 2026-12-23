const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.description = page.getByText(
      'This domain is for use in documentation examples',
      { exact: false }
    );
    this.moreInformationLink = page.getByRole('link', { name: 'Learn more' });
  }

  async open() {
    await this.navigate('/');
  }

  async descriptionText() {
    return this.description.textContent();
  }

  async openMoreInformation() {
    await this.moreInformationLink.click();
  }
}

module.exports = { HomePage };
