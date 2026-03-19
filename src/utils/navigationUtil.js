import {html, render} from "../../lib.js"
import {userUtils} from "../utils/userUtils.js"
const nav = document.querySelector("nav");

const navTemp = (hasUser) => html`
        <div>
            <a href="/dashboard">Motorcycles</a>
            <a href="/search">Search</a>
        </div>          
        ${hasUser ? html`
            <div class="user">
            <a href="/create">Add Motorcycle</a>
            <a href="/logout">Logout</a>
            </div>
            `: html`
            <div class="guest">
            <a href="/login">Login</a>
            <a href="/register">Register</a>
            </div>
            `
        }
`

export function updateNav(){
    render(navTemp(userUtils.hasUser()), nav);
}