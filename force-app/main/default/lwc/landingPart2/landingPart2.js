import { LightningElement } from 'lwc';

export default class LandingPart2 extends LightningElement {
    services = [
        {title: 'Custom Apex',icon:  'action:apex',description: 'Design Custom automation.'},
        {title: 'LWC Frameworks',icon: 'standard:lightning_component',description: 'Advance Lightning Web Components.'},
        {title: 'Integrations',icon: 'standard:data_integration_hub',description: ' Integrate with Salesforce.'},
        {title: 'Legacy Cleanup', icon: 'standard:recycle_bin', description: ' Clean up and upgrade old data as required.'}
    ];
}