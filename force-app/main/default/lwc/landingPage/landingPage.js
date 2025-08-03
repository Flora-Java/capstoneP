import { LightningElement } from 'lwc';
import heroImage from '@salesforce/resourceUrl/heroImage'; 
import { NavigationMixin } from 'lightning/navigation';
export default class SalesforceHero extends NavigationMixin(LightningElement) {
        handleApplyNowClick() {
            this[NavigationMixin.Navigate]({
                type: 'standard__webPage',
                attributes: {
                    url: '/lead-qualification' // <-- your target Experience Cloud page
                }
            });
        }
    imageUrl = heroImage;
     
}