// Dummy users data
export const users = [
  {
    id: 1,
    username: 'john_sales',
    email: 'john@pharma.com',
    password: 'password123',
    role: 'sales_rep',
    name: 'John Smith',
    territory: 'North Region'
  },
  {
    id: 2,
    username: 'sarah_sales',
    email: 'sarah@pharma.com',
    password: 'password123',
    role: 'sales_rep',
    name: 'Sarah Johnson',
    territory: 'South Region'
  },
  {
    id: 3,
    username: 'mike_manager',
    email: 'mike@pharma.com',
    password: 'password123',
    role: 'manager',
    name: 'Mike Wilson',
    territory: 'All Regions'
  },
  {
    id: 4,
    username: 'lisa_manager',
    email: 'lisa@pharma.com',
    password: 'password123',
    role: 'manager',
    name: 'Lisa Brown',
    territory: 'All Regions'
  }
];

// Dummy sales transactions data
export const salesTransactions = [
  {
    id: 1,
    salesRepId: 1,
    salesRepName: 'John Smith',
    productName: 'Aspirin 100mg',
    quantity: 500,
    unitPrice: 0.25,
    totalAmount: 125.00,
    customerName: 'City Pharmacy',
    customerContact: 'contact@citypharmacy.com',
    dateOfSale: '2024-01-15',
    territory: 'North Region',
    status: 'completed'
  },
  {
    id: 2,
    salesRepId: 1,
    salesRepName: 'John Smith',
    productName: 'Ibuprofen 200mg',
    quantity: 300,
    unitPrice: 0.45,
    totalAmount: 135.00,
    customerName: 'Health Plus Pharmacy',
    customerContact: 'orders@healthplus.com',
    dateOfSale: '2024-01-18',
    territory: 'North Region',
    status: 'completed'
  },
  {
    id: 3,
    salesRepId: 2,
    salesRepName: 'Sarah Johnson',
    productName: 'Paracetamol 500mg',
    quantity: 750,
    unitPrice: 0.15,
    totalAmount: 112.50,
    customerName: 'MediCare Center',
    customerContact: 'procurement@medicare.com',
    dateOfSale: '2024-01-20',
    territory: 'South Region',
    status: 'completed'
  },
  {
    id: 4,
    salesRepId: 2,
    salesRepName: 'Sarah Johnson',
    productName: 'Vitamin D3 1000IU',
    quantity: 200,
    unitPrice: 1.20,
    totalAmount: 240.00,
    customerName: 'Wellness Pharmacy',
    customerContact: 'info@wellness.com',
    dateOfSale: '2024-01-22',
    territory: 'South Region',
    status: 'completed'
  },
  {
    id: 5,
    salesRepId: 1,
    salesRepName: 'John Smith',
    productName: 'Calcium Carbonate 500mg',
    quantity: 400,
    unitPrice: 0.35,
    totalAmount: 140.00,
    customerName: 'Family Health Store',
    customerContact: 'orders@familyhealth.com',
    dateOfSale: '2024-01-25',
    territory: 'North Region',
    status: 'pending'
  }
];

// Product catalog
export const products = [
  { id: 1, name: 'Aspirin 100mg', category: 'Pain Relief', unitPrice: 0.25 },
  { id: 2, name: 'Ibuprofen 200mg', category: 'Pain Relief', unitPrice: 0.45 },
  { id: 3, name: 'Paracetamol 500mg', category: 'Pain Relief', unitPrice: 0.15 },
  { id: 4, name: 'Vitamin D3 1000IU', category: 'Vitamins', unitPrice: 1.20 },
  { id: 5, name: 'Calcium Carbonate 500mg', category: 'Supplements', unitPrice: 0.35 },
  { id: 6, name: 'Omega-3 Fish Oil', category: 'Supplements', unitPrice: 2.50 },
  { id: 7, name: 'Multivitamin Complex', category: 'Vitamins', unitPrice: 1.80 },
  { id: 8, name: 'Antihistamine 10mg', category: 'Allergy', unitPrice: 0.65 }
];
