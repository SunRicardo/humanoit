// Keep a presence connection while the editor page is open, including in a background tab.
let connection
function connect(){
  if(connection&&connection.readyState!==EventSource.CLOSED)return
  connection=new EventSource('/__humanoit/heartbeat')
}

connect()
window.addEventListener('pagehide',()=>connection?.close(),{once:true})
window.addEventListener('pageshow',connect)
