
import userData from '../fixtures/user-data.json';
import SendMoneyPage from '../pages/sendMoneyPage';

const sendMoneyPage = new SendMoneyPage();

describe('Send Money', () => {

  it('TC_001 - Successfully make a payment to a contact', () => {
    sendMoneyPage.enterPage();
    sendMoneyPage.moneyButtonClick();
    sendMoneyPage.fillPaymentDetails();
  });

});
