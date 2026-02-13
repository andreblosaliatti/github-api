import axios from "axios";

const BASE_URL = "https://api.github.com/users";

export type GithubUser = {
  avatar_url: string;
  followers: number;
  location: string | null;
  name: string | null;
  html_url: string;
  login: string;
};

export function findUser(username: string) {
  return axios.get<GithubUser>(`${BASE_URL}/${username}`);
}