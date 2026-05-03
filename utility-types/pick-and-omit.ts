import { User } from "./utility-models";

// Pick<Type, Keys> and Omit<Type, Keys>
// Pegar<Tipo, Chaves> e Omitir<Tipo, Chaves>

// type UserPreviewKeys = "firstName" | "lastName" | "profileImageUrl";
type UserPreview = Pick<User, "firstName" | "lastName" | "profileImageUrl">;

const user: UserPreview = {
  firstName: "John",
  lastName: "Doe",
  profileImageUrl: "https://example.com/johndoe.jpg",
};

// Omit<Type, Keys>
type UserForm = Omit<User, "id" | "isOnline">;

const userForm: UserForm = {
  email: "adilson@mail.com",
  firstName: "adilson",
  lastName: "ramos",
  phoneNumber: "123456789",
  profileImageUrl: "https://example.com/adilson.jpg",
};
