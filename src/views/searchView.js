import { html, nothing } from "../../lib.js"
import { render } from "../utils/render.js"
import { createSubmitHandler } from "../utils/createSubmitHandler.js"
import { dataService } from "../service/dataService.js"

const noResultTemp = () => html`
<h4 id="result-heading">Results:</h4>
<div class="search-result">
  <h2 class="no-avaliable">No result.</h2>
</div>
`
const motoTemp = (motor) => html`
<div class="motorcycle">
  <img src=${motor.imageUrl} alt="example1" />
  <h3 class="model">${motor.model}</h3>
  <a class="details-btn" href="/details/${motor._id}">More Info</a>
</div>
`
const resultTemp = (result) => html`
<h4 id="result-heading">Results:</h4>
<div class="search-result">
${result.map(x=>motoTemp(x))}
</div>
`


const temp = (handler, isInitial, data) => html`
<section id="search">
  <div class="form">
    <h4>Search</h4>
    <form class="search-form" @submit=${handler}>
      <input
        type="text"
        name="search"
        id="search-input"
      />
      <button class="button-list">Search</button>
    </form>
  </div>
  ${
    isInitial ? nothing : data && data.length > 0 ? resultTemp(data) : noResultTemp()
  }
</section>
`

export function showSearchView(){
  const isInitial = true;
    render(temp(createSubmitHandler(onSubmit), isInitial));
}

async function onSubmit({search}){
  if(!search){
    return alert("error");
  }
  const data = await dataService.searchMotor(search)
  render(temp(createSubmitHandler(onSubmit),false, data))
}