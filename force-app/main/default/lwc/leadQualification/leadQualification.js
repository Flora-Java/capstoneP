import { LightningElement } from 'lwc';
import qualifyLead from '@salesforce/apex/LeadQualificationController.qualifyLead'
export default class LeadQualification extends LightningElement {
    question1 = "1. How would you describe your current Salesforce setup?";
    question2 = "2. What is the challenge you are trying to solve?";
    question3 = "3. Do you have a budget for this project?";
    question4 = "4. What is the size of your company?";
    question5 = "5. What is the budget for Salesforce Development at your company?";
    showMessage = false;
    
    leadName = '';
    answerQ1 = "";
    answerQ2 = "";
    answerQ3 = "";
    answerQ4 = "";
    answerQ5 = "";
// answers for the questions 1 - 5
    get optionsQ1() {
        return [
            { label: 'a) We have a complex custom-coded org.', value: 'a' },
            { label: 'b) We have a lot of automation, but it\’s messy.', value: 'b'},
            { label: 'c) We mostly use out-of-the-box features.', value: 'c' },
            { label: 'd) Not sure.', value: 'd' }
        ]
    };

    get optionsQ2() {
        return [
            { label: 'a) I\'m searching for help to build more flows.', value: 'a' },
            { label: 'b) I have some simple triggers to code.', value: 'b'},
            { label: 'c) I have complex coding requirements to solve.', value: 'c' },
            { label: 'd) I\'m a solo developer and searching for help.', value: 'd' }
        ]
    };

    get optionsQ3() {
        return [
            { label: 'a) Yes, $5k/month or more.', value: 'a' },
            { label: 'b) Yes, but under $5k/month.', value: 'b'},
            { label: 'c) No budget defined yet.', value: 'c' },
            { label: 'd) Just exploring.', value: 'd' }
        ]
    };

    get optionsQ4() {
        return [
            { label: 'a) 10-20', value: 'a' },
            { label: 'b) 20-100', value: 'b'},
            { label: 'c) 100-1000', value: 'c' },
            { label: 'd) 1000+', value: 'd' }
        ]
    };

    get optionsQ5() {
        return [
            { label: 'a) There is no defined budget.', value: 'a' },
            { label: 'b) <$10k / year', value: 'b'},
            { label: 'c) <$100k / year', value: 'c' },
            { label: 'd) over $100k / year', value: 'd' }
        ]
    };
// flag to disable button in case one of the required fields has no information
    get isQualifyDisabled() {
        return !this.answerQ1 || !this.answerQ2 || !this.answerQ3 || !this.answerQ4 || !this.answerQ5 || !this.leadName;
    }

    get isApproved() {
        return `slds-text-heading_large ${this.message==='Congratulations you case qualify.'?
            'slds-text-color_success':'slds-text-color_error'}`
    }
// Asses the questions and create a Lead if it fits the criteria, and send a message accordingly
      
    handleClick() {
        this.showMessage = true;
        qualifyLead({
            name : this.leadName,
            q1 : this.answerQ1,
            q2 : this.answerQ2,
            q3 : this.answerQ3,
            q4 : this.answerQ4,
            q5 : this.answerQ5
        })
        .then((result)=>{
            this.message = result;
            this.leadName = '';
            this.answerQ1 = '';
            this.answerQ2 = '';
            this.answerQ3 = '';
            this.answerQ4 = '';
            this.answerQ5 = '';
        });
    }

    handleAccept() {
        this.showMessage = false;
    }

    handleInputChangeName(event) {
        this.leadName = event.target.value;
    }

    handleInputQ1(event) {
        this.answerQ1 = event.target.value;
    }

    handleInputQ2(event) {
        this.answerQ2 = event.target.value;
    }

    handleInputQ3(event) {
        this.answerQ3 = event.target.value;
    }

    handleInputQ4(event) {
        this.answerQ4 = event.target.value;
    }

    handleInputQ5(event) {
        this.answerQ5 = event.target.value;
    }
}