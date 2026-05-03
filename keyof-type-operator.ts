// "keyof" Type Operator - Produz um novo tipo a partir da união das chaves de um objeto

import { adilson, publication1 } from "./data";
import { User } from "./models";

// const email = adilson["email"];
// console.log(email);

// type UserKey = "firstName" | "lastName" | "email";
function getProperty<T, Key extends keyof T>(value: T, key: Key): T[Key] {
  return value[key];
}

const value = getProperty(publication1, "author");
