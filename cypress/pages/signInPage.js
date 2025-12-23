class SignInPage {
    selectorsList() {
        const selectors = {
            usernameField: "[name='username']",
            passwordField: "[type='password']",
            rememberMeCheckbox: "[type='checkbox']",
            entryButton: "[data-test='signin-submit']",
            checkHomePage: ".css-r6xdvf-MuiListSubheader-root",
            alertMessageLoginPassword: ".MuiAlert-message",
            alertUsernameRequired: ".MuiFormHelperText-contained", 
        };
        return selectors;
    }
    accessSignInPage() {
        cy.visit('');
    }

    loginFill(username, password) {
        cy.get(this.selectorsList().usernameField).type(username);
        cy.get(this.selectorsList().passwordField).type(password);

    }

    loginWithInvalidLogin(username, password) {
    cy.get(this.selectorsList().usernameField).type(username);
    cy.get(this.selectorsList().passwordField).type(password);

    }

    loginButtonClick() {
        cy.get(this.selectorsList().entryButton).click();
    }
    rememberMeCheck() {
        cy.get(this.selectorsList().rememberMeCheckbox).check();
    }

    checkHomePageVisible() {
        cy.contains(this.selectorsList().checkHomePage, 'Public')
            .should('be.visible');
    }
    errorMessageGeneral() {
        cy.get(this.selectorsList().alertMessageLoginPassword).contains('Username or password is invalid')
    }
    errorMessageUsernameRequired() {
        cy.get(this.selectorsList().alertUsernameRequired).contains('Username is required')

    }
                
}
export default SignInPage;
