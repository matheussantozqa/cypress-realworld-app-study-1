import userData from '../fixtures/user-data.json';
import TransactionInteractionPage from '../pages/transactionInteractionPage';

const transactionInteractionPage = new TransactionInteractionPage();

describe('Transaction Interaction', () => {

  it.only('TC_001 - Liking a Transaction', () => {
    transactionInteractionPage.enterPage();
    transactionInteractionPage.contactSelect();
    transactionInteractionPage.likeInteraction();
  });

  it('TC_002 - Commenting on a Transaction', () => {
    transactionInteractionPage.enterPage();
    transactionInteractionPage.contactSelect();
    transactionInteractionPage.commentInteraction();  

    });

});
