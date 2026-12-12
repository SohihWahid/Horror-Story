const read_btn = document.getElementById('read_btn')
const body_div = document.getElementById('body-div')
const upload_btn = document.getElementById('upload_btn')
const home_btn = document.getElementById('home_btn')
const icon = document.getElementById('icon')
const default_body_div = body_div.innerHTML

icon.addEventListener('click',()=>{
    body_div.innerHTML = default_body_div
})

home_btn.addEventListener('click', () => {
    body_div.innerHTML = default_body_div
})


read_btn.addEventListener('click', () => {
    body_div.innerHTML = `
    <div id="new_body_div">
        <h3 class="new_title">FROM THE OTHER SIDE</h3>
        <h2 class="new_title2">SIGHTINGS</h2>
        <div>

        </div>
    </div>
    `
})

upload_btn.addEventListener('click', () => {
    body_div.innerHTML = `
    <div id="upload_body_div">
        <h3 class="new_title">FROM THE OTHER SIDE</h3>
        <h2 class="new_title2">ADD SIGHTING</h2>
        
        <label for="sighting_title">Title:</label>
        <input class="sighting" id="sighting_title" name="title" type="text" placeholder="A ghostly encounter">
        
        <label for="sighting_date">Time/Date:</label>
        <input class="sighting" id="sighting_date" name="date" type="datetime-local" placeholder="dd/mm/yy">
        
        <label for="sighting_location">Location:</label>
        <input class="sighting" id="sighting_location" name="location" type="text" placeholder="London, UK">
        
        <label for="sighting_details">Details:</label>
        <textarea class="sighting" id="sighting_details" name="details" placeholder="I was trying to get to sleep when..."></textarea>

        <button id="submit">SUBMIT</button>
    </div>
    `
})