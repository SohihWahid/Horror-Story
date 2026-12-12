const read_btn = document.getElementById('read_btn')
const body_div = document.getElementById('body-div')


read_btn.addEventListener('click', ()=>{
    body_div.innerHTML = `
    <div id="new_body_div">
        <h3 id="new_title">FROM THE OTHER SIDE</h3>
        <h2 id="new_title2">SIGHTINGS</h2>
        <div>

        </div>
    </div>
    `
})