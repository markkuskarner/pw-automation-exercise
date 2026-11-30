import { faker } from '@faker-js/faker';

export type User = {
  name: string;
  email: string;
  password: string;
  title: string;
  birth_date: string;
  birth_month: string;
  birth_year: string;
  firstname: string;
  lastname: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  zipcode: string;
  state: string;
  city: string;
  mobile_number: string;
};

export function createUserData(): User {
  return {
    name: faker.person.firstName(),
    email: faker.internet.email(),
    password: faker.internet.password(),
    title: faker.helpers.arrayElement(['Mr','Mrs']),
    birth_date: String(faker.number.int({min: 1, max: 28})),
    birth_month: String(faker.number.int({min: 1, max: 12})),
    birth_year: String(faker.number.int({min: 1900, max: 2020})),
    firstname: faker.person.firstName(),
    lastname: faker.person.lastName(),
    company: faker.company.name(), 
    address1: faker.location.streetAddress(),
    address2: faker.location.secondaryAddress(),
    country: faker.helpers.arrayElement(['India', 'United States', 'Canada', 'Australia', 'Israel', 'New Zealand', 'Singapore']),
    zipcode: faker.location.zipCode(),
    state: faker.location.state(),
    city: faker.location.city(),
    mobile_number: faker.phone.number(),
  };
}
