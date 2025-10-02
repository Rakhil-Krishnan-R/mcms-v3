import { http } from "../lib/http";
export const httpApi = {
  listCourts: () => { },
  assignCourt: () => { },
  deleteCourt: () => { },
  loginAdmin: (email: string, password: string) => http.post("/auth/admin/login", { email, password }).then(r => r.data),
  loginJudge: (p: any) => http.post("/auth/judge/login", p).then(r => r.data),
  loginManager: (p: any) => http.post("/auth/manager/login", p).then(r => r.data),
  listCompetitions: () => http.get("/competitions").then(r => r.data),
  listRounds: () => http.get("/rounds").then(r => r.data),
  listFixtures: () => http.get("/fixtures").then(r => r.data),
  getRubricByCompetition: (id: string) => http.get(`/competitions/${id}/rubric`).then(r => r.data),
  submitBallot: (p: any) => http.post("/ballots", p).then(r => r.data),
  submitTimekeeping: (p: any) => http.post("/timekeeping", p).then(r => r.data),
};
