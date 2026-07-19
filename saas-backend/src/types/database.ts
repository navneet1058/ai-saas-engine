// Generic interface for all items living in the table
export interface ISingleTableItem {
    PK: string; // Partition Key (e.g., "ORG#123")
    SK: string; // Sort Key (e.g., "USER#456")
    EntityType: 'ORGANISATION' | 'USER' | 'CONTENT'; // Entity type (e.g., "ORG", "USER")
}

// Define the Organisation entity extends the ISingleTableItem interface
export interface IOrganisation extends ISingleTableItem {
    orgName: string; // Name of the organisation
    SubscriptionTier: 'Free' | 'Pro' | 'Enterprise'; // Subscription tier of the organisation
    createdAt: string;
}

export interface IUser extends ISingleTableItem {
    name: string;
    email: string;
    role: 'ADMIN' | 'MEMBER';
}

export interface IAIContent extends ISingleTableItem {
    prompt: string;
    generatedText: string;
    status: 'DRAFT' | 'PUBLISHED';
}
