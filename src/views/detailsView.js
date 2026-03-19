import { html, nothing, page } from "../../lib.js"
import { dataService } from "../service/dataService.js";
import { render } from "../utils/render.js"
import { userUtils } from "../utils/userUtils.js";

const temp = (data, isOwner) => html`
        <section id="details">
          <div id="details-wrapper">
            <img id="details-img" src=${data.imageUrl} alt="example1" />
            <p id="details-title">${data.model}</p>
            <div id="info-wrapper">
              <div id="details-description">
                <p class="year">Year: ${data.year}</p>
                <p class="mileage">Mileage: ${data.mileage} km.</p>
                <p class="contact">Contact Number: ${data.contact}</p>
                  <p id = "motorcycle-description">
                    ${data.about}
                  </p>
              </div>
               
          <div id="action-buttons">
          ${isOwner? html `
            <a href="/edit/${data._id}" id="edit-btn">Edit</a>
            <a @click=${onDelete} data-id=${data._id} href="" id="delete-btn">Delete</a>`
            :nothing}
          </div>
            </div>
        </div>
        </section>
`

export async function showDetailsView(ctx){
  const id = ctx.params.id;
  const data = await dataService.getMotorById(id);
  const isOwner = userUtils.isOwner(data._ownerId);

    render(temp(data, isOwner));
}

async function onDelete(e){
  e.preventDefault();
  const id = e.target.dataset.id;
  const responce = confirm("delete?");
  if(!responce){
    return
  }
 await dataService.deleteMotor(id);
 page.redirect("/dashboard")
}

