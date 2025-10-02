import type { Competition, Round, Fixture, RubricItem, LoginResponse } from "../types";

const delay = (ms=400) => new Promise(r=>setTimeout(r,ms));

let MOCK_JWT = "mock.jwt.token";
let mockComps: Competition[] = [{
  id:"c1",
  competitionName:"Blackstone Invitational",
  collegeName:"Soundarya Law College",
  startDate: Date.now(),
  endDate: Date.now()+86400000,
  roomsCount: 4,
  rounds:["Prelims 1","Prelims 2","Octas","Quarters","Semis","Finals"],
  scoringRubric: [{label:"Knowledge of Law",max:10,order:1},{label:"Application",max:10,order:2}],
}];

let mockRounds: Round[] = [
  { id:"r1", competitionId:"c1", label:"Prelims 1"},
  { id:"r2", competitionId:"c1", label:"Prelims 2"},
];

let mockFixtures: Fixture[] = [
  { id:"f1", competitionId:"c1", roundId:"r1", roundLabel:"Prelims 1", courtroomNumber:1,
    petitionerTeamCode:"SCLMCC1", respondentTeamCode:"SCLMCC2",
    judges:[{title:"Mr", name:"Arun Rao"}, {title:"Ms", name:"Divya Patil"}],
    managerName:"CM-1", courtPassword:"1"
  }
];

let mockCourtAssignments:any[] = [];
let mockTeamDetails: any[] = [
  { id:"SCLMCC1", competitionId:"c1", code:"SCLMCC1", collegeName:"College A",
    speakers:[{name:"Alice",gender:"female",role:"speaker1"},{name:"Bob",gender:"male",role:"speaker2"}],
    researcherName:"Charlie", memorialMarks:8, researchMarks:7 },
  { id:"SCLMCC2", competitionId:"c1", code:"SCLMCC2", collegeName:"College B",
    speakers:[{name:"David",gender:"male",role:"speaker1"},{name:"Eve",gender:"female",role:"speaker2"}],
    researcherName:"Frank", memorialMarks:6, researchMarks:9 }
];


export const mockApi = {
  async loginAdmin(email:string, password:string): Promise<LoginResponse> {
    await delay(); return { token: MOCK_JWT, role:"admin", user:{ id:"u1", email } };
  },
  async loginJudge(payload: { competitionId:string; roundId:string; courtroomNumber:number; judgeName:string; password:string }) {
    await delay();
    const fx = mockFixtures.find(f => f.competitionId===payload.competitionId && f.roundId===payload.roundId && f.courtroomNumber===payload.courtroomNumber);
    if (!fx) throw new Error("Fixture not found");
    if (payload.password !== fx.courtPassword) throw new Error("Invalid password");
    if (!fx.judges.some(j => j.name===payload.judgeName)) throw new Error("Judge not assigned");
    return { fixtureId: fx.id, token: MOCK_JWT, role:"judge", user:{ id:"j1", email:`${payload.judgeName}@judge.mock`} };
  },
  async loginManager(payload: { competitionId:string; roundId:string; courtroomNumber:number; password:string }) {
    await delay();
    const fx = mockFixtures.find(f => f.competitionId===payload.competitionId && f.roundId===payload.roundId && f.courtroomNumber===payload.courtroomNumber);
    if (!fx) throw new Error("Fixture not found");
    if (payload.password !== fx.courtPassword) throw new Error("Invalid password");
    return { fixtureId: fx.id, token: MOCK_JWT, role:"court_manager", user:{ id:"m1", email:`manager${payload.courtroomNumber}@mock`} };
  },
  async listCompetitions() { await delay(); return mockComps; },
  async listRounds() { await delay(); return mockRounds; },
  async listFixtures() { await delay(); return mockFixtures; },
  async getRubricByCompetition(competitionId: string): Promise<RubricItem[]> {
    await delay(); return mockComps.find(c=>c.id===competitionId)?.scoringRubric || [];
  },
  async submitBallot(_: { fixtureId:string; judgeName:string; scores: any }) { await delay(); return { ok:true }; },
  async submitTimekeeping(_: { fixtureId:string; times:any }) { await delay(); return { ok:true }; },

  async assignCourt(data:any) { await delay(); mockCourtAssignments.push(data); return { ok:true }; },
  async listCourts(competitionId:string) { await delay(); return mockCourtAssignments.filter(c=>c.competitionId===competitionId); },
  async deleteCourt(id:string) { await delay(); mockCourtAssignments = mockCourtAssignments.filter(c=>c.id!==id); return { ok:true }; },

  // Teams
  async listTeams(competitionId:string) { await delay(); return mockTeamDetails.filter(t=>t.competitionId===competitionId); },
  async updateTeam(teamId:string, data:any) { await delay(); const idx=mockTeamDetails.findIndex(t=>t.id===teamId); if(idx>=0) mockTeamDetails[idx]={...mockTeamDetails[idx],...data}; return { ok:true }; },

  // Tie breaker
  async updateTieBreaker(competitionId:string, teamId:string, marks:{ memorialMarks:number; researchMarks:number }) {
    await delay();
    const t = mockTeamDetails.find(t=>t.competitionId===competitionId && t.id===teamId);
    if(t){ t.memorialMarks=marks.memorialMarks; t.researchMarks=marks.researchMarks; }
    return { ok:true };
  },

  // Live Court
  async getLiveCourtData(competitionId:string){
    await delay();
    return mockCourtAssignments.map(c=>({
      ...c,
      judgeStatus: c.judges.map((j:any)=>({ name:j.name, submitted: Math.random()>0.5 })),
      managerStatus: Math.random()>0.5,
    }));
  }
};
