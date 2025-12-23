import userData from '../fixtures/user-data.json';

class SendMoneyPage {
    selectorsList() {
        const selectors = {
            usernameField: "[name='username']",
            passwordField: "[type='password']",
            rememberMeCheckbox: "[type='checkbox']",
            entryButton: "[data-test='signin-submit']",
            checkHomePage: ".css-r6xdvf-MuiListSubheader-root",
            alertMessageLoginPassword: ".MuiAlert-message",
            alertUsernameRequired: ".MuiFormHelperText-contained", 
            moneyButton: ".NavBar-newTransactionButton", 
            firstContact: '[data-test="user-list-item-uBmeaz5pX"] > .MuiListItemText-root > .MuiTypography-body1', 
            amountField: "[name='amount']",
            noteField: "[placeholder='Add a note']",
            submitPaymentButton: "[data-test='transaction-create-submit-payment']",
            transactionSubmittedAlert: ".MuiAlert-message",
            returnToTransactionsButton: "[data-test='new-transaction-return-to-transactions']"  
        };
        return selectors;
    }

    enterPage() {
        cy.visit('');
        cy.get(this.selectorsList().usernameField).type(userData.validUsername);
        cy.get(this.selectorsList().passwordField).type(userData.validPassword);
        cy.get(this.selectorsList().entryButton).click();
        cy.contains(this.selectorsList().checkHomePage, 'Public')
        .should('be.visible');    
    }

    moneyButtonClick() {
        cy.get(this.selectorsList().moneyButton).click();
        cy.contains('Select Contact').should('be.visible')
    }

    fillPaymentDetails() {
        cy.get(this.selectorsList().firstContact).click()
        cy.get(this.selectorsList().amountField).type('50.00')
        cy.get(this.selectorsList().noteField).type('Payment for dinner')
        cy.get(this.selectorsList().submitPaymentButton).click()
        cy.get(this.selectorsList().transactionSubmittedAlert).contains('Transaction Submitted!')
        cy.get(this.selectorsList().returnToTransactionsButton).click()
    }
}
export default SendMoneyPage;
