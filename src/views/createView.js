import { html } from "../../lib.js"
import { page } from "../../lib.js";
import { render } from "../utils/render.js"
import {createSubmitHandler} from "../utils/createSubmitHandler.js"
import { dataService } from "../service/dataService.js";


const temp = (handler) => html`
        <section id="create">
          <div class="form">
            <img class="border" src="./images/border.png" alt="" />
            <h2>Add Solution</h2>
            <form class="create-form" @submit=${handler}>
              <input
                type="text"
                name="type"
                id="type"
                placeholder="Solution Type"
              />
              <input
                type="text"
                name="image-url"
                id="image-url"
                placeholder="Image URL"
              />
              <textarea
                id="description"
                name="description"
                placeholder="Description"
                rows="2"
                cols="10"
              ></textarea>
              <textarea
                id="more-info"
                name="more-info"
                placeholder="more Info"
                rows="2"
                cols="10"
              ></textarea>
              <button type="submit">Add Solution</button>
            </form>
          </div>
        </section>
`

export function showCreateView(){
    render(temp(createSubmitHandler(onSubmit)));
}

async function onSubmit({type, 'image-url': imageUrl, description, 'more-info': learnMore}) { 
  
  if(!type || !imageUrl || !learnMore || !description){
    return
  }
  debugger
  await dataService.createItems({type, imageUrl, description, learnMore})
  page.redirect("/dashboard");
}