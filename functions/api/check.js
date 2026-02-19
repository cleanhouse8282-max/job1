
export async function onRequestPost(context){
const {DB}=context.env;
const body=await context.request.json();
const {results}=await DB.prepare("SELECT * FROM reservations WHERE name=? AND phone=? AND password=?")
.bind(body.name,body.phone,body.password).all();
if(results.length===0) return Response.json({message:"예약정보 없음"});
return Response.json({message:"예약일: "+results[0].date+" / 상태: "+results[0].status});
}
