import { html, page } from "../../lib.js"
import { dataService } from "../service/dataService.js"
import { render } from "../utils/render.js"
import { createSubmitHandler } from "../utils/createSubmitHandler.js"

const temp = (handler, data) => html`
        <section id="edit">
            <h2>Edit Motorcycle</h2>
            <div class="form">
              <h2>Edit Motorcycle</h2>
              <form class="edit-form" @submit=${handler}>
                <input
                  type="text"
                  name="model"
                  id="model"
                  placeholder="Model"
                  .value=${data.model}
                />
                <input
                  type="text"
                  name="imageUrl"
                  id="moto-image"
                  placeholder="Moto Image"
                  .value=${data.imageUrl}
                />
                <input
                type="number"
                name="year"
                id="year"
                placeholder="Year"
                .value=${data.year}
              />
              <input
              type="number"
              name="mileage"
              id="mileage"
              placeholder="mileage"
              .value=${data.mileage}
            />
            <input
              type="number"
              name="contact"
              id="contact"
              placeholder="contact"
              .value=${data.contact}
            />
              <textarea
                id="about"
                name="about"
                placeholder="about"
                rows="10"
                cols="50"
                .value=${data.about}
              ></textarea>
                <button type="submit">Edit Motorcycle</button>
              </form>
          </div>
        </section>
`
let id = undefined
export async function showEditView(ctx){
    id = ctx.params.id;
    const data = await dataService.getMotorById(id);
    render(temp(createSubmitHandler(onSubmit), data));
}

async function onSubmit({model, imageUrl, year, mileage, contact, about}) {
  if(!model || !imageUrl || !year || !mileage || !contact || !about){
    return
  }
  await dataService.updateMotor(id, {model, imageUrl, year, mileage, contact, about})
  page.redirect(`/details/${id}`);
}