import { html, page } from "../../lib.js"
import { dataService } from "../service/dataService.js"
import { render } from "../utils/render.js"
import { createSubmitHandler } from "../utils/createSubmitHandler.js"

const temp = (handler, data) => html`
<section id="edit">
          <div class="form" @submit=${handler}>
            <img class="border" src=${data.imageUrl} alt="" />
            <h2>Edit Solution</h2>
            <form class="edit-form">
              <input
                type="text"
                name="type"
                id="type"
                placeholder="Solution Type"
                .value=${data.type}
              />
              <input
                type="text"
                name="image-url"
                id="image-url"
                placeholder="Image URL"
                .value=${data.imageUrl}
              />
              <textarea
                id="description"
                name="description"
                placeholder="Description"
                rows="2"
                cols="10"
                .value=${data.description}
              ></textarea>
              <textarea
                id="more-info"
                name="more-info"
                placeholder="more Info"
                rows="2"
                cols="10"
                .value=${data.learnMore}
              ></textarea>
              <button type="submit">Edit</button>
            </form>
          </div>
        </section>
`


let id = undefined
export async function showEditView(ctx){
    id = ctx.params.id;
    const data = await dataService.getItemById(id);
    debugger
    render(temp(createSubmitHandler(onSubmit), data));
}

async function onSubmit({type, 'image-url': imageUrl, description, 'more-info': learnMore}) {
if(!type || !imageUrl || !learnMore || !description){
  return
}
  await dataService.updateItem(id, {type, imageUrl,description, learnMore})
  page.redirect(`/details/${id}`);
}