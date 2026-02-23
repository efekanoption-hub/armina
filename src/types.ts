export interface Transaction {
    id: string;
    amount: number;
    type: 'income' | 'expense';
    category: string;
    description: string;
    date: string;
}

export interface Invoice {
    id: string;
    customer_name: string;
    invoice_id?: string;
    date: string;
    items: InvoiceItem[];
    total_amount: number;
    status: 'paid' | 'unpaid';
}

export interface InvoiceItem {
    id: string;
    description: string;
    quantity: number;
    price: number;
}
