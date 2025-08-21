import { axiosWithAuth } from "@/api/interceptors";
import { IUser, TypeUserForm } from "@/types/auth.types";

export interface IPofikeResponse {
    user: IUser,
    statistics: {
        label: string,
        value: number
    }[]
}

class UserService {
    private BASE_URL = "/user/profile"

    async getProfile() {
        const response = await axiosWithAuth.get<IPofikeResponse>(this.BASE_URL)
        return response.data
    }

    async update(data: TypeUserForm) {
        const response = await axiosWithAuth.put<IUser>(this.BASE_URL, data)
        return response.data
    }
}

export const userService = new UserService()