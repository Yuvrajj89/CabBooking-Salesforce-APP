import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { NavigationMixin } from 'lightning/navigation';

export default class CustomerSignup extends NavigationMixin(LightningElement) {

    showForm=false;

    handleSuccess(event)
    {
        event.preventDefault();
        
        const showToastEvt = new ShowToastEvent({
            title: "Success",
            message: "Sign up successfully!! Welcome to Cab Services",
            variant : "success",
        });
        this.dispatchEvent(showToastEvt);
    }

    handleSignup()
    {
        this.showForm=true;
    }

    handleSubmit()
    {
        let cmpDef={componentDef:"c:signInComp"};
        let encodedDef=btoa(JSON.stringify(cmpDef));

        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url:"/one/one.app#"+encodedDef
            }
        });
    }

}