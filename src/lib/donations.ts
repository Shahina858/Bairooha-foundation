
// NOTE: This is a simplified example using localStorage.
// In a real application, you would fetch this from a secure backend.
export interface Donation {
  id: string;
  amount: number;
  frequency: 'one-time' | 'monthly';
  projectId: string;
  projectName: string;
  date: string;
  expiryDate?: string;
}

export const getMockDonations = (): Donation[] => {
    const now = new Date();
    const MOCK_DONATIONS: Donation[] = [
        // Expired Subscriptions for demonstration
        { id: 'expired-1', amount: 20, frequency: 'monthly', projectId: 'kozhikode-medical-aid', projectName: 'Kozhikode Medical Aid Fund', date: new Date(now.getFullYear() - 1, now.getMonth(), 15).toISOString(), expiryDate: '12/23' },
        { id: 'expired-2', amount: 15, frequency: 'monthly', projectId: 'kannur-housing-project', projectName: 'Kannur Community Housing Project', date: new Date(now.getFullYear(), now.getMonth() - 2, 20).toISOString(), expiryDate: '01/24' },

        // 6 months ago
        { id: 'monthly-6', amount: 50, frequency: 'monthly', projectId: 'thrissur-education-scholarship', projectName: "Thrissur Girls' Education Scholarship", date: new Date(now.getFullYear(), now.getMonth() - 6, 5).toISOString(), expiryDate: '12/26' },
        { id: 'monthly-7', amount: 25, frequency: 'monthly', projectId: 'malabar-orphan-care', projectName: 'Malabar Orphan & Education Trust', date: new Date(now.getFullYear(), now.getMonth() - 6, 1).toISOString(), expiryDate: '12/26' },

        // 5 months ago
        { id: 'monthly-1', amount: 50, frequency: 'monthly', projectId: 'thrissur-education-scholarship', projectName: "Thrissur Girls' Education Scholarship", date: new Date(now.getFullYear(), now.getMonth() - 5, 5).toISOString(), expiryDate: '12/26' },
        { id: 'monthly-2', amount: 25, frequency: 'monthly', projectId: 'malabar-orphan-care', projectName: 'Malabar Orphan & Education Trust', date: new Date(now.getFullYear(), now.getMonth() - 5, 1).toISOString(), expiryDate: '12/26' },
        
        // 4 months ago
        { id: 'monthly-3', amount: 50, frequency: 'monthly', projectId: 'thrissur-education-scholarship', projectName: "Thrissur Girls' Education Scholarship", date: new Date(now.getFullYear(), now.getMonth() - 4, 5).toISOString(), expiryDate: '12/26' },
        { id: 'monthly-4', amount: 25, frequency: 'monthly', projectId: 'malabar-orphan-care', projectName: 'Malabar Orphan & Education Trust', date: new Date(now.getFullYear(), now.getMonth() - 4, 1).toISOString(), expiryDate: '12/26' },
        
        // 3 months ago
        { id: 'monthly-5', amount: 50, frequency: 'monthly', projectId: 'thrissur-education-scholarship', projectName: "Thrissur Girls' Education Scholarship", date: new Date(now.getFullYear(), now.getMonth() - 3, 5).toISOString(), expiryDate: '12/26' },
        { id: 'mock-0', amount: 150, frequency: 'one-time', projectId: 'kannur-housing-project', projectName: 'Kannur Community Housing Project', date: new Date(now.getFullYear(), now.getMonth() - 3, 15).toISOString(), expiryDate: '12/26' },
        
        // 2 months ago
        { id: 'mock-1', amount: 50, frequency: 'monthly', projectId: 'thrissur-education-scholarship', projectName: "Thrissur Girls' Education Scholarship", date: new Date(now.getFullYear(), now.getMonth() - 2, 5).toISOString(), expiryDate: '12/26' },
        { id: 'mock-2', amount: 75, frequency: 'one-time', projectId: 'kannur-housing-project', projectName: 'Kannur Community Housing Project', date: new Date(now.getFullYear(), now.getMonth() - 2, 22).toISOString(), expiryDate: '12/26' },
        { id: 'mock-8', amount: 25, frequency: 'monthly', projectId: 'malabar-orphan-care', projectName: 'Malabar Orphan & Education Trust', date: new Date(now.getFullYear(), now.getMonth() - 2, 1).toISOString(), expiryDate: '12/26' },
        { id: 'monthly-reforest-past-1', amount: 30, frequency: 'monthly', projectId: 'kannur-housing-project', projectName: 'Kannur Community Housing Project', date: new Date(now.getFullYear(), now.getMonth() - 2, 12).toISOString(), expiryDate: '11/25' },
        { id: 'monthly-senior-past-1', amount: 10, frequency: 'monthly', projectId: 'ernakulam-food-program', projectName: "Ernakulam Food Distribution Program", date: new Date(now.getFullYear(), now.getMonth() - 2, 4).toISOString(), expiryDate: '10/24' },


        // Last month
        { id: 'mock-3', amount: 50, frequency: 'monthly', projectId: 'thrissur-education-scholarship', projectName: "Thrissur Girls' Education Scholarship", date: new Date(now.getFullYear(), now.getMonth() - 1, 5).toISOString(), expiryDate: '12/26' },
        { id: 'mock-4', amount: 25, frequency: 'one-time', projectId: 'malabar-orphan-care', projectName: 'Malabar Orphan & Education Trust', date: new Date(now.getFullYear(), now.getMonth() - 1, 18).toISOString(), expiryDate: '12/26' },
        { id: 'mock-9', amount: 25, frequency: 'monthly', projectId: 'malabar-orphan-care', projectName: 'Malabar Orphan & Education Trust', date: new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString(), expiryDate: '12/26' },
        { id: 'monthly-reforest-past-2', amount: 30, frequency: 'monthly', projectId: 'kannur-housing-project', projectName: 'Kannur Community Housing Project', date: new Date(now.getFullYear(), now.getMonth() - 1, 12).toISOString(), expiryDate: '11/25' },
        { id: 'monthly-senior-past-2', amount: 10, frequency: 'monthly', projectId: 'ernakulam-food-program', projectName: "Ernakulam Food Distribution Program", date: new Date(now.getFullYear(), now.getMonth() - 1, 4).toISOString(), expiryDate: '10/24' },

        // Current month donations
        { id: 'mock-5', amount: 50, frequency: 'monthly', projectId: 'thrissur-education-scholarship', projectName: "Thrissur Girls' Education Scholarship", date: new Date(now.getFullYear(), now.getMonth(), 3).toISOString(), expiryDate: '12/26' },
        { id: 'mock-6', amount: 100, frequency: 'one-time', projectId: 'kozhikode-medical-aid', projectName: 'Kozhikode Medical Aid Fund', date: new Date(now.getFullYear(), now.getMonth(), 10).toISOString(), expiryDate: '12/26' },
        { id: 'mock-10', amount: 25, frequency: 'monthly', projectId: 'malabar-orphan-care', projectName: 'Malabar Orphan & Education Trust', date: new Date(now.getFullYear(), now.getMonth(), 1).toISOString(), expiryDate: '12/26' },
        { id: 'mock-11', amount: 40, frequency: 'one-time', projectId: 'ernakulam-food-program', projectName: "Ernakulam Food Distribution Program", date: new Date(now.getFullYear(), now.getMonth(), 8).toISOString(), expiryDate: '12/26' },
        { id: 'monthly-reforest-current', amount: 30, frequency: 'monthly', projectId: 'kannur-housing-project', projectName: 'Kannur Community Housing Project', date: new Date(now.getFullYear(), now.getMonth(), 12).toISOString(), expiryDate: '11/25' },
        { id: 'monthly-senior-current', amount: 10, frequency: 'monthly', projectId: 'ernakulam-food-program', projectName: "Ernakulam Food Distribution Program", date: new Date(now.getFullYear(), now.getMonth(), 4).toISOString(), expiryDate: '10/24' },
    ];
    
    // Make sure graph progresses to today
    if (now.getDate() > 12) {
       MOCK_DONATIONS.push({
           id: 'mock-7',
           amount: 20,
           frequency: 'one-time',
           projectId: 'wayanad-flood-relief',
           projectName: 'Wayanad Flood Relief Initiative',
           date: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1).toISOString(),
           expiryDate: '12/26'
       });
    }

    return MOCK_DONATIONS;
}
