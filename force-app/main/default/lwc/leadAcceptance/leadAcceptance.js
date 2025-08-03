import { LightningElement } from 'lwc';
import getQualifiedLeads from '@salesforce/apex/LeadAcceptanceController.getQualifiedLeads';
import Toast from 'lightning/toast'

import updateLeadStatus from '@salesforce/apex/LeadAcceptanceController.updateLeadStatus';

export default class LeadAcceptance extends LightningElement {
// define actions for the lead in each row
    actions = [
        { label: 'Approve', name: 'approve', iconName: 'utility:success'},
        { label: 'Decline', name: 'reject', iconName: 'utility:error'}
    ];
    columns = [
        { label: 'Company Name', fieldName: 'Name' },
        { label: 'Question 1', fieldName: 'Question_1_text__c', type: 'text', wrapText: true},
        { label: 'Question 2', fieldName: 'Question_2_text__c', type: 'text', wrapText: true},
        { label: 'Question 3', fieldName: 'Question_3_text__c', type: 'text', wrapText: true},
        { label: 'Question 4', fieldName: 'Question_4_text__c', type: 'text', wrapText: true},
        { label: 'Question 5', fieldName: 'Question_5_text__c', type: 'text', wrapText: true},
        { label: 'Status', fieldName: 'Status__c' },
        { 
            type: 'action',
            typeAttributes: { rowActions: this.actions}
        }
    ];
   
    leads = [];

    connectedCallback() {
        this.loadLeads(); 
    }
// Function that update lead after being Approved or Decline, refresh and send toast message
   handleRowAction(event) {
        const actionName = event.detail.action.name;
        const recordId = event.detail.row.Id;
        const actionStatus = actionName === 'approve' ? 'Approved' : 'Declined';
        updateLeadStatus({
                newStatus: actionStatus, 
                leadId: recordId})
        .then(()=> {
            this.loadLeads();
            Toast.show({
                label: 'Success message',
                title: 'Success',
                message: `Lead has been ${actionStatus.toLowerCase()} successfully`,
                variant: 'success' 
            });
        })
        .catch(error => {
            const errorMessage = error?.body?.message || error?.message || 'Unknown error';
            
            Toast.show({
                label: 'Error message',
                title: 'Error',
                message: `This is the error: ${errorMessage} `,
                variant: 'error' 
            });
        }) 
    }
// update staus of lead
    loadLeads() {
        getQualifiedLeads()
            .then(result => {
                console.log('result from the get qualified result ', result)
                this.leads = result;
            })
            .catch(error => {
                console.error('Error loading leads', error);
            });
    }
}