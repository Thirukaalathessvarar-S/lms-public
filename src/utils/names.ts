import type {User} from '../interfaces/types.ts'

export function fullName(user:User | null){
    return user ? `${user.firstName} ${user.lastName}` : '';
}
