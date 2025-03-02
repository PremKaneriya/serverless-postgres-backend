export type User = {
  id: string | undefined | null;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
  is_deleted: boolean;
}

export type AddUser = Pick<User,
'name' | 'email'>;