    const API_URL = "http://localhost:3000";

    const ul = document.querySelector('.slots');

    async function showAllSlotsForBooking(){
        
        try{

            const showAllSlots = await  axios.get(`${API_URL}/slots/showAvailableSlots`)
        

            const slots = showAllSlots.data

            ul.innerHTML = "";
            slots.forEach(slot => {
            
                const li = document.createElement('li')
                li.innerHTML = 
                `<STRONG> Time </STRONG> : ${slot.time} |
                <STRONG> Available Slots</STRONG> : ${slot.availableSlots}`
                


            if (slot.availableSlots === 0) {
                li.style.color = "gray";
                li.style.cursor = "not-allowed";
            } else {
                li.style.cursor = "pointer";
                
                li.addEventListener("click", () => bookSlot(slot.id));
            }
                ul.appendChild(li)
            
            });
            


        }catch(err){
            console.log(err.message)
        }
        

    }
    showAllSlotsForBooking()

    const form = document.getElementById("user-form")
    function bookSlot(id){

    
        form.innerHTML = `
        <h1>BOOK SLOT !!</h1>
        <input type="text" placeholder="Your Name" id="name" required>
        <input type="email" id="email" placeholder="Your Email" required>
        <button type="submit">Book Now</button>`

        form.onsubmit = async(e)=>{
            e.preventDefault();
            const slotId = id;
            const name=document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim()
        if (!name || !email)
            {
                return alert("Both fields are required!");
            }
            try{

                await axios.post(`${API_URL}/bookings/addBooking`,{
                    name,
                    email,
                    slotId
                })
            form.innerHTML="";
                showAllSlotsForBooking();
                showBookedSlots();
            }catch(err)
            {
                alert(err.response?.data?.message || err.message);
            }
        }
    }

    const bookedList = document.querySelector(".booked_slots")
        async function showBookedSlots(){

            try{
                const res = await axios.get(`${API_URL}/bookings/showAllBookings`)
                bookings = res.data;
            
                bookedList.innerHTML = "";
                bookings.forEach(booking=>{
                
                    
                    const div = document.createElement("li")

                    div.innerHTML = `<h1> Hi ${booking.name},</h1> 
                    Please join the meeting via this 
                    <a target="_blank" href="#"> https://meet.google.com/syj-gsmp-rco</a> at ${booking.slot.time}
                    <button class="delBtn" style="color:red"> Cancel</button>
                    `
                    const deleteMeet = div.querySelector(".delBtn")
                    deleteMeet.onclick=()=>cancelMeet(booking.id)
                    bookedList.appendChild(div)
                    
                    
                })


            }catch(err){
                console.log(err.message)
            }
    }
    showBookedSlots();

    
    async function cancelMeet(id){
        await axios.delete(`${API_URL}/bookings/cancelBooking/${id}`)
        showBookedSlots();
        showAllSlotsForBooking();
        
    }
    

