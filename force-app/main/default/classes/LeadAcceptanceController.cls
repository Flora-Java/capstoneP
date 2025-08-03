public with sharing class LeadAcceptanceController {
// method to get all lead in Pendin Review status, used to refresh after update   
    @AuraEnabled
    public static List<Lead_Qualification__c> getQualifiedLeads(){
        List<Lead_Qualification__c> leads = [SELECT Name, Question_1_text__c, Question_2_text__c, Question_3_text__c, Question_4_text__c, Question_5_text__c, Status__c 
        FROM Lead_Qualification__c WHERE Status__c  = 'Pending Review'];
       return leads;
    }
//update lead status
    @AuraEnabled
    public static void updateLeadStatus(String newStatus, String leadId) {
        try {
            System.debug('updating lead start ');
            Lead_Qualification__c leadToUpdate = 
            [SELECT Id, Name, 
             Status__c from Lead_Qualification__c Where Id = :leadId Limit 1];
            
            leadToUpdate.Status__c = newStatus;
            System.debug('updating lead: ' + leadToUpdate);
            update leadToUpdate;
        } catch (Exception e) {
            System.debug('Error: ' + e.getMessage() + ' at ' + e.getLineNumber());
            throw new AuraHandledException('Error updating lead: ' + e.getMessage());
        }
    }
}