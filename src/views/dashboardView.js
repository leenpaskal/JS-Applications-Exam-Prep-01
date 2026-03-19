import { html } from "../../lib.js"
import { dataService } from "../service/dataService.js";
import { render } from "../utils/render.js"

const motorTemp = (motor)=> html`
            <div class="motorcycle">
            <img src=${motor.imageUrl} alt="example1" />
            <h3 class="model">${motor.model}</h3>
            <p class="year">Year: ${motor.year}</p>
            <p class="mileage">Mileage: ${motor.mileage} km.</p>
            <p class="contact">Contact Number: ${motor.contact}</p>
            <a class="details-btn" href="/details/${motor._id}">More Info</a>
            </div>`


const temp = (data) => html`
        <h2>Available Motorcycles</h2>
        <section id="dashboard">
        ${data.length ? data.map((motor) => motorTemp(motor))
          : 
          html`<h2 class="no-avaliable">No avaliable motorcycles yet.</h2>`}
        </section>
        
`

export async function showDashboardView(){
    const data = await dataService.getAllMotors()
    render(temp(data));
}