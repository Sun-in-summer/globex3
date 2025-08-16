import { FetchUsersAPI, mapUserDtoToUser, User, UserDTO } from '../model/types';

export const createUserApi = (baseUrl: string): FetchUsersAPI => {
  return async (searchTerm?: string): Promise<User[]> => {
    const url = searchTerm
      ? `${baseUrl}?term=${encodeURIComponent(searchTerm)}`
      : baseUrl;

    const response = await fetch(url);
    const json = await response.json();
   const usersData: UserDTO[] = json.data;
   
    if (!Array.isArray(usersData)) {
      throw new Error("API did not return an array");
    }
    return usersData.map(mapUserDtoToUser);
  };
};
