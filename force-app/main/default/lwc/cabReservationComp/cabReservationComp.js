import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import Cab_Reservation__c from '@salesforce/schema/Cab_Reservation__c';
import NAME from '@salesforce/schema/Cab_Reservation__c.Name';
import TRAVEL_DATE from '@salesforce/schema/Cab_Reservation__c.Travel_Date_Time__c';
import TRAVEL_FROM from '@salesforce/schema/Cab_Reservation__c.Travel_From__c';
import TRAVEL_TO from '@salesforce/schema/Cab_Reservation__c.Travel_To__c';

export default class CabReservationComp extends LightningElement {
    objectApiName=Cab_Reservation__c;
    openModalPopup=false;
    recordId;
    fields=[NAME,TRAVEL_DATE,TRAVEL_FROM,TRAVEL_TO];

    handleSubmit()
    {
        const showToastEvt = new ShowToastEvent({
            title: "Success",
            message: "Cab Booked!!!",
            variant : "success",
        });
        this.dispatchEvent(showToastEvt);
    }

    handleSuccess(event)
    {
        this.recordId=event.detail.id;
        console.log('ID: '+this.recordId);
        this.openModalPopup=true;
    }

    CloseModal()
    {
        this.openModalPopup=false;
    }

}