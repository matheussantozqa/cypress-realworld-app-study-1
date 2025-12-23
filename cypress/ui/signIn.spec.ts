import userData from '../fixtures/user-data.json';
import SignInPage from '../pages/signInPage';

const signInPage = new SignInPage();

describe('Sign In Tests', () => {

  it('TC001 - Verify valid login and password', () => {
    signInPage.accessSignInPage();
    signInPage.loginFill(userData.validUsername, userData.validPassword);
    signInPage.loginButtonClick();
    signInPage.checkHomePageVisible();
  });

  it('TC_002 - Verify if login and password is saved "Remember me" button', () => {
    signInPage.accessSignInPage();
    signInPage.loginFill(userData.validUsername, userData.validPassword);
    signInPage.rememberMeCheck();    
    signInPage.loginButtonClick();
    signInPage.checkHomePageVisible();
    cy.reload()
    signInPage.checkHomePageVisible();
  })

  it('TC_003 - Verify Login wrong and pasword right', () =>  {   
    signInPage.accessSignInPage();
    signInPage.loginFill(userData.invalidUsername, userData.validPassword);
    signInPage.loginButtonClick();
    signInPage.errorMessageGeneral();
  })
  it('TC_004 - Verify Login right and password wrong', () =>  {   
    signInPage.accessSignInPage();
    signInPage.loginFill(userData.validUsername, userData.invalidPassword);
    signInPage.rememberMeCheck();    
    signInPage.loginButtonClick();
    signInPage.errorMessageGeneral();
  })
    it('TC_005 - Verify empty Login and Password and enter button', () =>  {   
    signInPage.accessSignInPage();
    signInPage.loginButtonClick();
    signInPage.errorMessageUsernameRequired();
  })

});
