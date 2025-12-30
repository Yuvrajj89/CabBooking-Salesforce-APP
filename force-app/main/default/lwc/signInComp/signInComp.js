import { LightningElement } from 'lwc';
import validateCredentials from '@salesforce/apex/CabCustomerController.validateCredentials';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { NavigationMixin } from 'lightning/navigation';

export default class SignInComp extends NavigationMixin(LightningElement) {
    usernameValue='';
    passwordValue='';

    handleUserName(event)
    {
        this.usernameValue=event.target.value;
    }
    handlepassword(event)
    {
        this.passwordValue=event.target.value;
    }
    handleLogin()
    {
        validateCredentials({username:this.usernameValue,password:this.passwordValue})
        .then(result=>{
            if(result)
            {
                let cmpDef={componentDef:"c:cabWizard"};
                let encodedDef=btoa(JSON.stringify(cmpDef));

                this[NavigationMixin.Navigate]({
                    type: 'standard__webPage',
                    attributes: {
                        url:"/one/one.app#"+encodedDef
                    }
                });
                const showToastEvt = new ShowToastEvent({
                    title: 'Success',
                    message: 'Sign In successfully!! Welcome to Cab Services',
                    variant : 'success',
                });
                this.dispatchEvent(showToastEvt);
                console.log(result);
            }
            else
            {
                console.log(result);
                const showToastEvt = new ShowToastEvent({
                    title: 'Error',
                    message: 'Invalid username or password',
                    variant : 'error',
                });
                this.dispatchEvent(showToastEvt);
            }
        })
    }
}