
export interface Transaction {
    id: string;
    date: string;
    project: string;
    details: string;
    mode: 'Wallet' | 'Online' | 'Manual' | 'Refund' | null;
    credit: number | null;
    debit: number | null;
    type: 'credit' | 'debit';
    reason?: string;
}

export const transactions: Transaction[] = [
    { id: '1', date: 'September 11, 2025', project: 'Samastha Vidyabhyasa Board', details: 'Ravi Kumar', mode: 'Wallet', credit: 5000, debit: null, type: 'credit', reason: 'Annual Zakat' },
    { id: '2', date: 'September 11, 2025', project: 'JDT Islam Orphanage & School', details: 'Suresh Gopi', mode: 'Online', credit: 3000, debit: null, type: 'credit', reason: 'In memory of my father' },
    { id: '3', date: 'September 11, 2025', project: 'Markazu Ssaqafathi Ssunniyya', details: 'Arun Prasad', mode: 'Manual', credit: 100, debit: null, type: 'credit' },
    { id: '4', date: 'September 11, 2025', project: 'kerala jama-ath council charitable trust', details: 'Vinod Sharma', mode: 'Online', credit: 2500, debit: null, type: 'credit' },
    { id: '5', date: 'September 11, 2025', project: 'Mukkam Muslim Orphanage', details: 'Sandeep Kumar', mode: 'Online', credit: 1, debit: null, type: 'credit' },
    { id: '6', date: 'September 11, 2025', project: 'Mukkam Muslim Orphanage', details: 'Sandeep Kumar', mode: 'Online', credit: 1, debit: null, type: 'credit' },
    { id: '7', date: 'September 11, 2025', project: 'Mukkam Muslim Orphanage', details: 'Sandeep Kumar', mode: 'Online', credit: 1, debit: null, type: 'credit' },
    { id: '8', date: 'September 11, 2025', project: 'Mukkam Muslim Orphanage', details: 'Sandeep Kumar', mode: 'Refund', credit: null, debit: 500, type: 'debit', reason: 'Accidental duplicate donation' },
    { id: '9', date: 'July 22, 2024', project: 'Mukkam Muslim Orphanage', details: 'Aisha Rahman', mode: 'Online', credit: 500, debit: null, type: 'credit' },
    { id: '10', date: 'July 21, 2024', project: 'JDT Islam Orphanage & School', details: 'Biju Varghese', mode: 'Wallet', credit: 250, debit: null, type: 'credit' },
    { id: '11', date: 'July 20, 2024', project: 'kerala jama-ath council charitable trust', details: 'Chandran Pillai', mode: 'Manual', credit: 1000, debit: null, type: 'credit', reason: 'For the new medical van' },
    { id: '12', date: 'July 20, 2024', project: 'Mukkam Muslim Orphanage', details: 'Purchase of water filters', mode: null, credit: null, debit: 5000, type: 'debit', reason: 'Operational expense' },
    { id: '13', date: 'July 19, 2024', project: 'Markazu Ssaqafathi Ssunniyya', details: 'Divya Menon', mode: 'Online', credit: 150, debit: null, type: 'credit', reason: 'In support of animal welfare.' },
    { id: '14', date: 'July 18, 2024', project: 'Samastha Vidyabhyasa Board', details: 'Elias K. Joseph', mode: 'Refund', credit: null, debit: 750, type: 'debit', reason: 'Incorrect amount' },
    { id: '15', date: 'July 18, 2024', project: 'JDT Islam Orphanage & School', details: 'Printing and distributing textbooks', mode: null, credit: null, debit: 12000, type: 'debit', reason: 'Educational materials budget' },
    { id: '16', date: 'July 17, 2024', project: 'Mukkam Muslim Orphanage', details: 'Fathima Basheer', mode: 'Wallet', credit: 300, debit: null, type: 'credit' },
    { id: '17', date: 'July 16, 2024', project: 'JDT Islam Orphanage & School', details: 'Gopalakrishnan Nair', mode: 'Online', credit: 50, debit: null, type: 'credit' },
    { id: '18', date: 'July 15, 2024', project: 'kerala jama-ath council charitable trust', details: 'Hafsa Ibrahim', mode: 'Manual', credit: 2000, debit: null, type: 'credit', reason: 'Sadaqah Jariyah' },
    { id: '19', date: 'July 15, 2024', project: 'kerala jama-ath council charitable trust', details: 'Medical supplies for mobile clinic', mode: null, credit: null, debit: 25000, type: 'debit', reason: 'Q3 operational budget' },
];
