 interface User {
  readonly id: number;
  readonly name: string;
  readonly email: string;
  readonly phone: string;
}


 interface UserDTO {
  readonly id: number;
  readonly name: string;
  readonly email: string;
  readonly phone: string;
}


 type FetchUsersAPI = (searchTerm?: string) => Promise<User[]>;


export const mapUserDtoToUser = (dto: UserDTO): User => ({
  id: dto.id,
  name: dto.name,
  email: dto.email || "",
  phone: dto.phone || "",
});

export type { User, UserDTO, FetchUsersAPI };