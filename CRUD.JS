let fetchdata = async () => {
    let url = 'http://localhost:3000/movieticket';
    let res = await fetch(url, { method: 'GET' });
    let data = await res.json();

    const tbody = document.querySelector('#hii tbody');
    tbody.innerHTML = ''; // Clear previous rows

    data.forEach((e) => {
        tbody.innerHTML += `
            <tr>
                <td>${e.name}</td>
                <td>${e.movie}</td>
                 <td>${e.date}</td>
                  <td>${e.time}</td>
                  <td>${e.ticket}</td>
                   <td>${e.Price * e.ticket}</td>
                
                <td onclick="deletalert('${e.id}')">Delete</td>
                <td onclick ="formopen('${e.id}')">edit </td>
            </tr>
        `;
    });
};


let deletalert = (id) => swal({
  title: "Are you sure?",
  text: "Once deleted, you will not be able to recover this  detail",
  icon: "warning",
  buttons: true,
  dangerMode: true,
})
.then((willDelete) => {
  if (willDelete) {

    delet(id)
    swal("Poof! Your data has been deleted!", {
      icon: "success",
    });
  } else {
    swal("Your data is safe!");
  }
});


let delet = async (id) => {
    let url = `http://localhost:3000/movieticket/${id}`;
    let res = await fetch(url, { method: 'DELETE' });
}



// POST - creat
let book = () => {
    let Name = document.querySelector("#name").value.trim();
    let Movie = document.querySelector("#movie").value.trim();
    let Date= document.querySelector("#date").value.trim();
    let Time = document.querySelector("#time").value.trim();
    let Ticket = document.querySelector("#tickets").value.trim();
    
    let url =  'http://localhost:3000/movieticket';

   fetch(url, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: Name,
            movie: Movie,
            date: Date,
            time: Time,
            ticket: Ticket,
            Price : "100",
            
        })
    })
    
    location.href='table.html'
    return false
}


// put 
// EDIT pe form open
let formopen = async (id) => {
    let url = `http://localhost:3000/movieticket/${id}`;
    let res = await fetch(url, { method: 'GET' });
    let data = await res.json(); // yaha data ek single object hoga

    document.querySelector('#formshow').innerHTML = `
    <div class="form-container">
        <h2>🎬 Update Movie Ticket</h2>
        <form>
            <label for="name">Full Name</label>
            <input type="text" id="upname" placeholder="Enter your name" value="${data.name}">

            <label for="movie">Select Movie</label>
            <select id="upmovie" required>
                <option value="">-- Select --</option>
                <option value="avengers" ${data.movie === "avengers" ? "selected" : ""}>Avengers</option>
                <option value="barbie" ${data.movie === "barbie" ? "selected" : ""}>Barbie</option>
                <option value="oppenheimer" ${data.movie === "oppenheimer" ? "selected" : ""}>Oppenheimer</option>
            </select>

            <label for="date">Date</label>
            <input type="date" id="update" value="${data.date}" required>

            <label for="time">Time</label>
            <select id="uptime" required>
                <option value="">-- Select --</option>
                <option value="10:00 AM" ${data.time === "10:00 AM" ? "selected" : ""}>10:00 AM</option>
                <option value="1:00 PM" ${data.time === "1:00 PM" ? "selected" : ""}>1:00 PM</option>
                <option value="4:00 PM" ${data.time === "4:00 PM" ? "selected" : ""}>4:00 PM</option>
                <option value="7:00 PM" ${data.time === "7:00 PM" ? "selected" : ""}>7:00 PM</option>
            </select>

            <label for="tickets">Number of Tickets</label>
            <input type="number" id="uptickets" min="1" max="10" value="${data.ticket}">

            <button type="submit" onclick="return finalup('${data.id}')">Update</button>
        </form>
    </div>`;
};

// UPDATE function
let finalup = async (id) => {
    let upName = document.querySelector("#upname").value.trim();
    let upMovie = document.querySelector("#upmovie").value.trim();
    let upDate = document.querySelector("#update").value.trim();
    let upTime = document.querySelector("#uptime").value.trim();
    let upTicket = document.querySelector("#uptickets").value.trim();

    let url = `http://localhost:3000/movieticket/${id}`;
    await fetch(url, {
        method: 'PUT',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: upName,
            movie: upMovie,
            date: upDate,
            time: upTime,
            ticket: upTicket,
            Price: "100"
        })
    });

     // Table refresh
    return false;
};





// pop up................................................

  // popup logic
  const seatBtn = document.getElementById('seatBtn');
  const popup = document.getElementById('seatPopup');
  const popupSeats = document.getElementById('popupSeats');

  const rows = 7;
  const cols = 8;
  const reservedSeats = [[0,2],[1,3],[2,4],[3,5]];

  function generateSeats() {
    popupSeats.innerHTML = "";
    for(let i=0;i<rows;i++){
      for(let j=0;j<cols;j++){
        const seat = document.createElement('div');
        seat.classList.add('seat');
        if(reservedSeats.some(s=>s[0]===i && s[1]===j)){
          seat.classList.add('reserved');
        }
        seat.addEventListener('click',()=>{
          if(!seat.classList.contains('reserved')){
            seat.classList.toggle('selected');
          }
        });
        popupSeats.appendChild(seat);
      }
    }
  }

  seatBtn.addEventListener('click', ()=>{
    generateSeats();
    popup.style.display = "flex";
  });

  function closePopup(){
    popup.style.display = "none";
  }

  function confirmSeats(){
    const selected = document.querySelectorAll('#popupSeats .seat.selected');
    alert(`✅ You selected ${selected.length} seat(s)!`);
    closePopup();
  }