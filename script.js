function savealert() {alert("Saved successfully!");}
function displayDate() {
    today= new Date()
    document.getElementById('date'),innerHTML = today.toLocaleDateString();
    document.getElementById('date'), innerHTML = today.toLocaleDateString();
    setTimeout(displayDate,1000)
  }
  
 
 