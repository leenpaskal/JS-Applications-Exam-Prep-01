import { html } from "../../lib.js"
import { render } from "../utils/render.js"

const temp = () => html`
        <section id="home">
          <h1>Unleash the spirit of speed with <span>Samurider</span> - where samurai soul meets Japanese engineering.</h1>

          <img
            src="./images/logo.webp"
            alt="home"
          />

        </section>
`

export function showHomeView(){
    render(temp());
}