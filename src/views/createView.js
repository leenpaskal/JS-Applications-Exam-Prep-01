import { html } from "../../lib.js"
import { page } from "../../lib.js";
import { render } from "../utils/render.js"
import {createSubmitHandler} from "../utils/createSubmitHandler.js"
import { dataService } from "../service/dataService.js";

const temp = (handler) => html`
        <section id="create">
          <h2>Add Motorcycle</h2>
          <div class="form">
            <h2>Add Motorcycle</h2>
            <form class="create-form" @submit=${handler}>
              <input
                type="text"
                name="model"
                id="model"
                placeholder="Model"
              />
              <input
                type="text"
                name="imageUrl"
                id="moto-image"
                placeholder="Moto Image"
              />
              <input
              type="number"
              name="year"
              id="year"
              placeholder="Year"
            />
            <input
            type="number"
            name="mileage"
            id="mileage"
            placeholder="mileage"
          />
          <input
            type="text"
            name="contact"
            id="contact"
            placeholder="contact"
          />
            <textarea
              id="about"
              name="about"
              placeholder="about"
              rows="10"
              cols="50"
            ></textarea>
              <button type="submit">Add Motorcycle</button>
            </form>
          </div>
        </section>
`

export function showCreateView(){
    render(temp(createSubmitHandler(onSubmit)));
}

async function onSubmit({model, imageUrl, year, mileage, contact, about}) {
  
  if(!model || !imageUrl || !year || !mileage || !contact || !about){
    return
  }

  await dataService.createMotor({model, imageUrl, year, mileage, contact, about})
  page.redirect("/dashboard");
}