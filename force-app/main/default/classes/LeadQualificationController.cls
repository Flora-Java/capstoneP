public with sharing class LeadQualificationController {
// Check answers to questions and create a lead accordingly   
    @AuraEnabled
    public static string qualifyLead(String name, String q1, String q2, String q3, String q4, String q5){
        String message = '';
        System.debug('Inside qulify lead');
        if(q1 != 'd' && q2 == 'c'&& q3 == 'a'&& q4 != 'a'&& q5 == 'd') {
            System.debug('Inside IF qulified');
            message = 'Congratulations your case qualify!';
            Map<String, String> q1Answers = new Map<String, String>{
                'a' => 'We have a complex custom-coded org.',
                'b' => 'We have a lot of automation, but it\'s messy.',
                'c' => 'We mostly use out-of-the-box features.',
                'd' => 'Not sure.'
            };
            Map<String, String> q2Answers = new Map<String, String>{
                'a' => 'I\'m searching for help to build more flows.',
                'b' => 'I have some simple triggers to code.',
                'c' => 'I have complex coding requirements to solve.',
                'd' => 'I\'m a solo developer and searching for help.'
            };
            Map<String, String> q3Answers = new Map<String, String>{
                'a' => 'Yes, $5k/month or more.',
                'b' => 'Yes, but under $5k/month.',
                'c' => 'No budget defined yet.',
                'd' => 'Just exploring.'
            };
            Map<String, String> q4Answers = new Map<String, String>{
                'a' => '10-20',
                'b' => '20-100',
                'c' => '100-1000',
                'd' => '1000+'
            };
            Map<String, String> q5Answers = new Map<String, String>{
                'a' => 'There is no defined budget.',
                'b' => '<$10k / year',
                'c' => '<$100k / year',
                'd' => 'over $100k / year'
            };

            Lead_Qualification__c  newLead = new Lead_Qualification__c(
                Name = name,
                Question_1__c = q1,
                Question_2__c = q2,
                Question_3__c = q3,
                Question_4__c = q4,
                Question_5__c = q5,
                Question_1_text__c = q1Answers.get(q1),
                Question_2_text__c = q2Answers.get(q2),
                Question_3_text__c = q3Answers.get(q3),
                Question_4_text__c = q4Answers.get(q4),
                Question_5_text__c = q5Answers.get(q5),
                Status__c = 'Pending Review'
            );
            insert newLead;
            
            System.debug('New lead created ' + newLead);
        } else {
            System.debug('NOT qulified');
            message = 'Your case doesn\'t qualify to work with us';
        }
        return message;
    }
   
}