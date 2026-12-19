export type Customer = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  image: string;
  address: {
    address: string;
    city: string;
  };
  role: "admin" | "moderator" | "user";
};
