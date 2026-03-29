const firebaseConfig = {
    apiKey: "AIzaSyCYuoBIwsR89wgrxuqHBFu8TC_P4ljfmLc",
    authDomain: "checklist-641a5.firebaseapp.com",
    databaseURL: "https://checklist-641a5-default-rtdb.firebaseio.com",
    projectId: "checklist-641a5",
    storageBucket: "checklist-641a5.firebasestorage.app",
    messagingSenderId: "160096839698",
    appId: "1:160096839698:web:2ce497bf1511f63fe890cb"
  };
  
  firebase.initializeApp(firebaseConfig);
function checklist(){
    itm=document.getElementById("inpt").value
    firebase.database().ref("/").child(itm).update({
        purpose:"adding item"
    });
    gdff()
    document.getElementById("inpt").value=""
}
function gdff(){
    firebase.database().ref("/").on('value', function(snapshot) { document.getElementById("output").innerHTML = ""; snapshot.forEach(function(childSnapshot) { childKey  = childSnapshot.key;
        item = childKey;
    console.log("Item - " + item);
   row = "<div>#"+ item +"</div><hr>";
document.getElementById("output").innerHTML += row;
    });
});
}
function dlt(){
    groi=document.getElementById("inpt").value
    firebase.database().ref("/").child(groi).remove();
    document.getElementById("inpt").value=""
}
  