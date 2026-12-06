export type Actor = { id:number; role:string };
const leaders = ["director","co_director","manager"];
const roles = [...leaders,"agm","staff","faculty"];
export const canAddEnquiry = (a:Actor) => roles.includes(a.role);
export const canConfirmAdmission = (a:Actor) => leaders.includes(a.role);
export function enquiryScope(a:Actor): {sql:string;params:number[]} {
  if (leaders.includes(a.role)) return {sql:"1=1",params:[]};
  if (a.role==="agm") return {sql:"(assigned_to=? OR recorded_by=? OR assigned_to IN (SELECT id FROM admin_users WHERE reports_to=? AND is_active=1) OR recorded_by IN (SELECT id FROM admin_users WHERE reports_to=? AND is_active=1))",params:[a.id,a.id,a.id,a.id]};
  if (roles.includes(a.role)) return {sql:"(assigned_to=? OR recorded_by=?)",params:[a.id,a.id]};
  return {sql:"1=0",params:[]};
}
