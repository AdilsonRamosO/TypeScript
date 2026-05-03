import { Publication, User } from "./models";

export const adilson: User = {
  firstName: "adilson",
  lastName: "ramos",
  email: "adilson@mail.com",
  age: 28,
};

export const mateus: User = {
  firstName: "Mateus",
  lastName: "Silva",
  email: "mateus_silva@gmail.com",
  age: 23,
};

export const users: User[] = [adilson, mateus];

export const publication1: Publication = {
  imageURL: "fake-url-1",
  description: "description 1",
  author: adilson,
};

export const publications: Publication[] = [
  {
    imageURL: "fake-url-2",
    description: "description 2",
    author: mateus,
  },
  {
    imageURL: "fake-url-3",
    description: "description 3",
    author: adilson,
  },
];
