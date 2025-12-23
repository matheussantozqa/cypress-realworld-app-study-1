import userData from '../fixtures/user-data.json';

class TransactionInteractionPage {
    selectorsList() {
        const selectors = {
            usernameField: "[name='username']",
            passwordField: "[type='password']",
            entryButton: "[data-test='signin-submit']",
            checkHomePage: ".css-r6xdvf-MuiListSubheader-root", 
            transactionLikeCountHome: "[data-test='transaction-like-count']",
            transactionLikeCountIn: "[data-test='transaction-like-count-naC0cj694hqn']",
            contactChoose: "[data-test='transaction-sender-naC0cj694hqn']",
            comentField: "[type='text']", 
            comentListItem: "[data-test^='comment-list-item']",
            likeButton: "[data-testid='ThumbUpAltOutlinedIcon']"
  } 
        
        return selectors;
};

    enterPage() {
        cy.visit('');
        cy.get(this.selectorsList().usernameField).type(userData.validUsername);
        cy.get(this.selectorsList().passwordField).type(userData.validPassword);
        cy.get(this.selectorsList().entryButton).click();
        cy.contains(this.selectorsList().checkHomePage, 'Public')
        .should('be.visible');    
    }

    contactSelect() {
        cy.get(this.selectorsList().transactionLikeCountHome).eq(0).should('be.visible')
        cy.get(this.selectorsList().contactChoose).click()
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.get(this.selectorsList().transactionLikeCountIn).should('be.visible')
    }

    likeInteraction() {
        cy.get(this.selectorsList().likeButton).click({ force: true }) 
        cy.get(this.selectorsList().transactionLikeCountIn).contains('1')
    }
    

    commentInteraction() {
        cy.get(this.selectorsList().comentField).type('Thank You!{enter}', { force: true })
        cy.contains(this.selectorsList().comentListItem, 'Thank You!').should('be.visible')
    }
}
export default TransactionInteractionPage;
