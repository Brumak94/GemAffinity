export type StoneType = 'guardian' | 'destiny' | 'totem';

export interface Stone {
    id: string;
    name: string;
    category: string;
    type: StoneType;
    description: string;
    properties: string;
    imageUrl: string;
    color: string;
}

export interface UserResults {
    birthDate: string;
    stones: {
        guardian: Stone;
        destiny: Stone;
        totem: Stone;
    };
}
