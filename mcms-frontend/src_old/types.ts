export type User = { id:string; email:string };
export type LoginResponse = { token:string; role:"admin"|"judge"|"court_manager"; user:User; fixtureId?:string };
export type RubricItem = { label:string; max:number; order:number };

export type Competition = {
  id:string; competitionName:string; collegeName:string;
  startDate:number; endDate:number; roomsCount:number;
  rounds:string[]; scoringRubric: RubricItem[];
};
export type Round = { id:string; competitionId:string; label:string; };
export type Fixture = {
  id:string; competitionId:string; roundId:string; roundLabel:string;
  courtroomNumber:number; petitionerTeamCode:string; respondentTeamCode:string;
  judges:{ title:string; name:string }[]; managerName:string; courtPassword:string;
};
