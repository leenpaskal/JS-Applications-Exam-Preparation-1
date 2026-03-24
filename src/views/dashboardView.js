import { html } from "../../lib.js"
import { dataService } from "../service/dataService.js";
import { render } from "../utils/render.js"

const smallTemp = (item)=> html`
<div class="solution">
            <img src=${item.imageUrl} alt="example1" />
            <div class="solution-info">
              <h3 class="type">${item.type}</h3>
              <p class="description">
                ${item.description}
              </p>
              <a class="details-btn" href="/details/${item._id}">Learn More</a>
            </div>
          </div>`


const temp = (data) => html`
      <h2>Solutions</h2>
        <section id="solutions">
            ${data.length ? data.map((item) => smallTemp(item)):
          html`<h2 id="no-solution">No Solutions Added.</h2>`}
        </section> 
` 


export async function showDashboardView(){
    const data = await dataService.getAllItems()
    render(temp(data));
}