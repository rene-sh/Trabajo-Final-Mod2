export interface UserResponse {
    users: User[];
}

export interface User {
    id: string;
    firstname: string;
    lastname: string;
    username: string;
    password: string;
    role: Role;
    type: Type;
}

export enum Role {
    ADMIN = 'ADMIN',
    USER = 'USER'
}

export enum Type {
    INTERNAL = 'INTERNAL',
    EXTERNAL = 'EXTERNAL'
}