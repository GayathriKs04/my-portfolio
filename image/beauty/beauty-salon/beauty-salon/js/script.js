/* ---------- Data ---------- */
const services = [
  {id:1,name:"Haircut & Styling",cat:"Hair",price:40,time:"45 min",icon:"bi-scissors",desc:"Consultation, wash, precision cut and blow-dry."},
  {id:2,name:"Hair Colour",cat:"Hair",price:95,time:"2 hrs",icon:"bi-palette",desc:"Full colour, highlights or balayage with a gloss finish."},
  {id:3,name:"Keratin Treatment",cat:"Hair",price:130,time:"2.5 hrs",icon:"bi-droplet",desc:"Smoothing treatment that tames frizz for up to 3 months."},
  {id:4,name:"Classic Facial",cat:"Skin",price:60,time:"60 min",icon:"bi-flower1",desc:"Deep cleanse, exfoliation, massage and hydrating mask."},
  {id:5,name:"Glow Peel",cat:"Skin",price:85,time:"45 min",icon:"bi-stars",desc:"Gentle chemical peel to brighten and even skin tone."},
  {id:6,name:"Gel Manicure",cat:"Nails",price:35,time:"45 min",icon:"bi-hand-index-thumb",desc:"Shape, cuticle care and long-lasting gel colour."},
  {id:7,name:"Spa Pedicure",cat:"Nails",price:45,time:"60 min",icon:"bi-heart",desc:"Soak, scrub, massage and polish for tired feet."},
  {id:8,name:"Bridal Makeup",cat:"Makeup",price:150,time:"90 min",icon:"bi-brush",desc:"Trial-tested look that lasts from ceremony to last dance."},
  {id:9,name:"Beard Trim & Shave",cat:"Grooming",price:25,time:"30 min",icon:"bi-person",desc:"Hot towel, shape-up and a clean razor finish."}
];
const team = [
  {name:"Amelia Hart",role:"Creative Director · Hair",bio:"12 years of colour and cutting experience."},
  {name:"Sofia Reyes",role:"Skin Therapist",bio:"Specialist in facials and sensitive skin."},
  {name:"Naomi Clarke",role:"Nail Artist",bio:"Known for detailed, durable nail art."},
  {name:"Daniel Cho",role:"Barber & Groomer",bio:"Classic cuts and modern fades."}
];
const times = ["09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00"];

/* ---------- Shared layout (navbar + footer) ---------- */
const links = [["index.html","Home"],["services.html","Services"],["team.html","Team"],["about.html","About"],["contact.html","Contact"],["admin.html","Admin"]];
function renderLayout(){
  const here = location.pathname.split("/").pop() || "index.html";
  const items = links.map(([h,t]) => `<li class="nav-item"><a class="nav-link ${h===here?"active":""}" href="${h}">${t}</a></li>`).join("");
  const nav = document.getElementById("nav");
  if(nav) nav.innerHTML = `<nav class="navbar navbar-expand-lg sticky-top"><div class="container">
    <a class="brand" href="index.html">Glow &amp; <span>Grace</span></a>
    <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Toggle menu"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" id="menu"><ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">${items}
    <li class="nav-item ms-lg-2"><a class="btn btn-rose" href="booking.html">Book now</a></li></ul></div></div></nav>`;
  const f = document.getElementById("footer");
  if(f) f.innerHTML = `<footer><div class="container"><div class="row g-4">
    <div class="col-md-5"><h5>Glow &amp; Grace</h5><p>Hair, skin, nails and makeup for women and men.</p></div>
    <div class="col-6 col-md-3"><h5>Pages</h5>${links.slice(0,5).map(([h,t])=>`<div><a href="${h}">${t}</a></div>`).join("")}</div>
    <div class="col-6 col-md-4"><h5>Visit us</h5><div>24 Rose Lane, Your City</div><div>Tue–Sun, 9am–6pm</div><div>+1 555 010 2030</div></div></div>
    <hr class="mt-4"><small>© ${new Date().getFullYear()} Glow &amp; Grace. All rights reserved.</small></div></footer>`;
}

/* ---------- Services ---------- */
function serviceCard(s){
  return `<div class="col-md-6 col-lg-4"><div class="svc d-flex flex-column">
    <i class="bi ${s.icon}"></i><h3 class="h4 mt-2">${s.name}</h3><p class="text-muted flex-grow-1">${s.desc}</p>
    <div class="d-flex justify-content-between align-items-center"><div><span class="price">$${s.price}</span> <small class="text-muted">${s.time}</small></div>
    <a class="btn btn-line btn-sm" href="booking.html?service=${s.id}">Book</a></div></div></div>`;
}
function renderServices(list, target){ document.getElementById(target).innerHTML = list.map(serviceCard).join(""); }
function setupFilters(){
  const bar = document.getElementById("filters"); if(!bar) return;
  const cats = ["All", ...new Set(services.map(s => s.cat))];
  bar.innerHTML = cats.map((c,i) => `<button class="btn btn-outline-dark btn-sm filter-btn ${i===0?"active":""}" data-cat="${c}">${c}</button>`).join("");
  bar.addEventListener("click", e => {
    const b = e.target.closest("button"); if(!b) return;
    bar.querySelectorAll("button").forEach(x => x.classList.remove("active")); b.classList.add("active");
    renderServices(b.dataset.cat==="All" ? services : services.filter(s => s.cat===b.dataset.cat), "serviceList");
  });
}

/* ---------- Team ---------- */
function renderTeam(){
  const el = document.getElementById("teamList"); if(!el) return;
  el.innerHTML = team.map(m => `<div class="col-sm-6 col-lg-3"><div class="member"><div class="avatar">${m.name[0]}</div>
    <h3 class="h4">${m.name}</h3><p class="text-muted mb-1">${m.role}</p><small>${m.bio}</small></div></div>`).join("");
}

/* ---------- Bookings (saved in localStorage) ---------- */
const getBookings = () => JSON.parse(localStorage.getItem("bookings") || "[]");
const saveBookings = b => localStorage.setItem("bookings", JSON.stringify(b));

function setupBooking(){
  const form = document.getElementById("bookingForm"); if(!form) return;
  const sel = document.getElementById("service");
  sel.innerHTML = `<option value="">Choose a service</option>` + services.map(s => `<option value="${s.id}">${s.name} ($${s.price})</option>`).join("");
  const pre = new URLSearchParams(location.search).get("service"); if(pre) sel.value = pre;
  document.getElementById("stylist").innerHTML = `<option value="">Any available</option>` + team.map(m => `<option>${m.name}</option>`).join("");
  document.getElementById("time").innerHTML = `<option value="">Choose a time</option>` + times.map(t => `<option>${t}</option>`).join("");
  const date = document.getElementById("date"); date.min = new Date().toISOString().split("T")[0];
  form.addEventListener("submit", e => {
    e.preventDefault();
    if(!form.checkValidity()){ form.classList.add("was-validated"); return; }
    const svc = services.find(s => s.id == sel.value);
    const booking = {id:Date.now(), name:form.name.value.trim(), phone:form.phone.value.trim(), email:form.email.value.trim(),
      service:svc.name, price:svc.price, stylist:form.stylist.value || "Any available", date:date.value, time:form.time.value, status:"Pending"};
    const all = getBookings();
    if(all.some(b => b.date===booking.date && b.time===booking.time && b.stylist===booking.stylist && booking.stylist!=="Any available")){
      document.getElementById("msg").innerHTML = `<div class="alert alert-danger">That stylist is already booked at this time. Please pick another time.</div>`; return;
    }
    all.push(booking); saveBookings(all); form.reset(); form.classList.remove("was-validated");
    document.getElementById("msg").innerHTML = `<div class="alert alert-success">Thank you, ${booking.name}! Your ${booking.service} is requested for ${booking.date} at ${booking.time}. We will confirm shortly.</div>`;
  });
}

/* ---------- Contact ---------- */
function setupContact(){
  const form = document.getElementById("contactForm"); if(!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    if(!form.checkValidity()){ form.classList.add("was-validated"); return; }
    form.reset(); form.classList.remove("was-validated");
    document.getElementById("msg").innerHTML = `<div class="alert alert-success">Message sent. We will reply within one working day.</div>`;
  });
}

/* ---------- Admin ---------- */
function renderAdmin(){
  const body = document.getElementById("rows"); if(!body) return;
  const all = getBookings();
  document.getElementById("total").textContent = all.length;
  document.getElementById("pending").textContent = all.filter(b => b.status==="Pending").length;
  document.getElementById("revenue").textContent = "$" + all.filter(b => b.status==="Confirmed").reduce((n,b) => n + b.price, 0);
  body.innerHTML = all.length ? all.map(b => `<tr><td>${b.name}<br><small class="text-muted">${b.phone}</small></td><td>${b.service}</td><td>${b.stylist}</td>
    <td>${b.date}<br><small>${b.time}</small></td><td><span class="badge badge-${b.status.toLowerCase()}">${b.status}</span></td>
    <td class="text-nowrap"><button class="btn btn-sm btn-success" onclick="setStatus(${b.id})" aria-label="Confirm"><i class="bi bi-check-lg"></i></button>
    <button class="btn btn-sm btn-outline-danger" onclick="removeBooking(${b.id})" aria-label="Delete"><i class="bi bi-trash"></i></button></td></tr>`).join("")
    : `<tr><td colspan="6" class="text-center text-muted py-4">No bookings yet. New bookings from the booking page appear here.</td></tr>`;
}
function setStatus(id){ saveBookings(getBookings().map(b => b.id===id ? {...b,status:"Confirmed"} : b)); renderAdmin(); }
function removeBooking(id){ if(confirm("Delete this booking?")){ saveBookings(getBookings().filter(b => b.id!==id)); renderAdmin(); } }

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderLayout(); setupFilters(); renderTeam(); setupBooking(); setupContact(); renderAdmin();
  if(document.getElementById("serviceList")) renderServices(services, "serviceList");
  if(document.getElementById("popular")) renderServices(services.slice(0,3), "popular");
});
