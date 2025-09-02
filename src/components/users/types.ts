// export interface UserType {
//     id: number;
//     username: string;
//     status: 'active' | 'inactive';
//     createdAt: string;
//     updatedAt: string;
// }
//
// export type UserFilterStatusType = 'all' | 'active' | 'inactive';
//
// export interface UserActionState {
//     success: boolean;
//     message: string;
//     errors?: Partial<Record<string, string>>;
//     formData?: any;
// }

export interface UserType {
    id: number;
    username: string;
    status: 'active' | 'inactive';
    createdAt: string;
    updatedAt: string;
}

export type UserFilterStatusType = 'all' | 'active' | 'inactive';

import type { ActionState } from '../../interfaces';
export type UserActionState = ActionState<any>;